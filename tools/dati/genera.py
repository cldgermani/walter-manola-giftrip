# Genera i blocchi di dati del sito dalla base dati trips/sibillini/trip.yaml.
# Uso:  python3 genera.py trip.yaml legacy.json   → confronta con i vecchi blocchi (prova di identità)
#       python3 genera.py trip.yaml --html in.html out.html  → scrive i blocchi nel sito
import json, re, sys, yaml
from collections import OrderedDict

WD = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato']

class Base:
    def __init__(self, doc):
        self.d = doc; self.S = doc['schede']; self.P = doc['posizioni']
        self.T = {}
        for t in doc['tratte']: self.T[(t['da'], t['a'])] = t
    def base_pos(self, c):
        while c in self.P and self.P[c].get('uguale_a'): c = self.P[c]['uguale_a']
        return c
    def tratta(self, a, da='pos-casa'):
        if '>' in a: da, a = a.split('>'); da = self.base_pos(da)
        if a in self.S: a = self.S[a]['posizioni'][0]
        k = (da, self.base_pos(a))
        if k not in self.T and a in self.P and self.P[a].get('scheda') in self.S: return self.tratta(self.P[a]['scheda'], da)
        return self.T[k]
    # ---- numeri: una sola casa, più modi di scriverli
    @staticmethod
    def f_km(x, dec):
        if dec == 0: return f"{round(x):d} km"
        return f"{x:.1f}".replace('.', ',') + ' km'
    @staticmethod
    def f_min(m, forma):
        if forma == 'min': return f"{m} min"
        if forma == 'minuti': return f"{m} minuti"
        if forma == 'h':  # 63 -> "1 h 03", 45 -> "45 min"
            return f"{m // 60} h {m % 60:02d}" if m >= 60 else f"{m} min"
        raise ValueError(forma)
    def risolvi(self, s):
        """{{km0:codice}} {{km1:codice}} {{min:codice}} {{minuti:codice}} {{h:codice}} {{chiuso:codice}} {{guida:giro-n}} {{kmgiro:giro-n}}"""
        if not isinstance(s, str) or '{{' not in s: return s
        def rep(m):
            f, c = m.group(1), m.group(2)
            if f in ('km0', 'km1'): return self.f_km(self.tratta(c)['km'], int(f[2]))
            if f in ('min', 'minuti', 'h'): return self.f_min(self.tratta(c)['minuti'], f)
            if f == 'chiuso': return self.chiuso(c)
            if f == 'ore': return self.S[c]['per_chi']['ore']
            if f == 'giro':
                n = self.t(self.S[c]['nome']); n = re.sub(r'^(Il|La|Lo|I|Le|Gli) ', lambda x: x.group(1).lower() + ' ', n)
                return f"giro n. {self.S[c]['parte_del_tipo']['numero']}, {n}"
            if f == 'kmgiro': return f"{self.S[c]['per_chi']['km']:g} km"
            if f == 'guida':
                m_ = self.S[c]['per_chi']['minuti_di_guida']; return f"{m_ // 60} h {m_ % 60:02d}"
            raise ValueError(f)
        return re.sub(r'\{\{(\w+):([\w\->]+)\}\}', rep, s)
    def chiuso(self, c):
        for f in self.d['fatti_nel_tempo']:
            if f['di'] == c and f['forma'] == 'ricorrenza_settimanale': return f['valore']['chiuso'][0]
        raise KeyError(c)
    def t(self, x):  # testo per lingua → italiano, con i segnaposto risolti
        if x is None: return None
        return self.risolvi(x['it'] if isinstance(x, dict) else x)

def gvoto(s):
    """il voto Google della scheda, scritto «4,6 (1.288)»: se è stato letto con voto e recensioni, si compone da lì"""
    fl = s.get('giudizio', {}).get('fonti_lette', [])
    v = [f for f in fl if f['sito'] == 'google' and 'voto' in f]
    if v: return f"{v[0]['voto']} ({v[0]['recensioni']})"
    v = [f for f in fl if f['sito'] == 'google' and 'valore_mostrato' in f]
    return v[0]['valore_mostrato'] if v else None

def pasti(doc, giornate):
    """i ristoranti dei pasti delle giornate, nell'ordine: la prima opzione di ogni tappa, oppure il ristorante del momento"""
    out = []
    for c in giornate:
        for m in doc['giornate'][c]['momenti']:
            if m.get('tappa'): ks = [sorted(m['tappa']['opzioni'], key=lambda x: x['ordine'])[0]['scheda']]
            else: ks = [x['scheda'] for x in m['cosa'] if isinstance(x, dict) and 'scheda' in x]
            for k in ks:
                if k.startswith('r-') and k not in out: out.append(k)
    return out

def legacy(doc):
    B = Base(doc); S = doc['schede']; P = doc['posizioni']; t = B.t; O = doc['presentazione']['ordine']
    out = OrderedDict()
    def rk(c): return c[2:]
    # ---- R
    R = OrderedDict()
    for k in O['R']:
        s = S['r-' + k]; full = OrderedDict()
        full['n'] = t(s['nome']); full['pid'] = P[s['posizioni'][0]].get('google_place_id'); full['tel'] = s['contatti'].get('telefono')
        if s['contatti'].get('prenota_online'): full['web'] = s['contatti']['prenota_online']
        if s.get('presentazione', {}).get('ancora_scheda'): full['a'] = s['presentazione']['ancora_scheda']
        if k not in O['R_PLUS'] and s.get('sintesi'): full['cu'] = t(s['sintesi'])
        if k not in O['R_PLUS']:
            g = gvoto(s)
            if g is not None: full['g'] = g
        full['x'] = t(s['dove_e_quando'])
        R[k] = OrderedDict((f, full[f]) for f in O['R_campi'][k])
    out['R'] = R
    RP = OrderedDict()
    for k in O['R_PLUS']:
        s = S['r-' + k]; full = OrderedDict()
        ta = [f for f in s['giudizio']['fonti_lette'] if f['sito'] == 'tripadvisor']
        full['ta'] = ta[0].get('link') if ta else None; full['cu'] = t(s.get('sintesi')); full['g'] = gvoto(s); full['t'] = ta[0]['valore_mostrato'] if ta else None
        full['site'] = s['contatti'].get('sito')
        RP[k] = OrderedDict((f, full[f]) for f in O['R_PLUS_campi'][k])
    out['R_PLUS'] = RP
    # ---- FD
    FD = []
    byfd = {s['presentazione']['ancora_fd']: (c, s) for c, s in S.items() if s.get('presentazione', {}).get('ancora_fd')}
    for g, ids in O['FD_gruppi']:
        items = []
        for i in ids:
            c, s = byfd[i]; tr = B.tratta(c); gg = [f for f in s['giudizio']['fonti_lette'] if f['sito'] == 'google' and 'voto' in f][0]
            full = OrderedDict([('n', t(s['nome'])), ('w', t(P[s['posizioni'][0]]['luogo'])), ('m', B.f_min(tr['minuti'], 'min')), ('r', gg['voto']), ('c', gg['recensioni']),
                                ('pid', P[s['posizioni'][0]]['google_place_id']), ('tel', s['contatti']['telefono_scritto']), ('o', t(s['racconto']['cosa_ordinare_breve'])),
                                ('y', t(s['racconto']['perche_piace'])), ('n2', t(s['racconto']['la_critica'])), ('h', t(s['orari_scritti'])),
                                ('u', 'https://www.google.com/maps/search/?api=1&query=' + quote(t(s['nome'])) + '&query_place_id=' + P[s['posizioni'][0]]['google_place_id']),
                                ('t', 'tel:' + s['contatti']['telefono']), ('km', B.f_km(tr['km'], 1)), ('id', i)])
            items.append(OrderedDict((f, full[f]) for f in O['FD_campi'][i]))
        FD.append([g, items])
    out['FD'] = FD
    # ---- TV / TV2
    for which in ('TV', 'TV2'):
        lst = sorted([(s['presentazione']['a_tavola_ordine'], c, s) for c, s in S.items() if s.get('presentazione', {}).get('a_tavola') == which])
        arr = []
        for i, c, s in lst:
            pt = s['parte_del_tipo']; rc = s['racconto']; pr = s['presentazione']
            rv = [[x['fonte'], t(x['testo'])] for x in rc['recensioni']]
            alt = [l for l in doc['legami'] if l['da'] == c and l.get('dove') == 'a_tavola']
            full = OrderedDict([('ty', pt['etichetta']), ('k', rk(c)), ('a', pr.get('ancora_tv')), ('img', pr.get('foto_a_tavola', {}).get('file')), ('cr', pr.get('foto_a_tavola', {}).get('credito')),
                                ('dist', t(s['distanza_scritta'])), ('rv', rv if rc['recensioni_forma'] == 'lista' else rv[0]), ('ord', pt.get('cosa_ordinare')),
                                ('alt', [rk(alt[0]['a']), t(alt[0]['perche'])] if alt else None), ('nb', t(pt.get('nota'))), ('hid', pr.get('a_tavola_nascosto'))])
            arr.append(OrderedDict((f, full[f]) for f in O[which + '_campi'][i]))
        out[which] = arr
    # ---- FOTO_R, DISH, I
    out['FOTO_R'] = OrderedDict()
    for k in O['FOTO_R']:
        f = S['r-' + k]['foto'][0]
        out['FOTO_R'][k] = [f['file'], 1 if f['cosa_ritrae'] == 'il_locale_o_un_suo_piatto' else 0, t(f['didascalia']), f['autore_licenza']]
    out['DISH'] = OrderedDict((k, [[t(x['nome']), x['foto']] for x in S['r-' + k]['parte_del_tipo']['piatti']]) for k in O['DISH'])
    out['I'] = OrderedDict((k, [v['file'], v['autore_licenza']] + ([v['del_locale']] if 'del_locale' in v else [])) for k, v in doc['presentazione']['foto_piatti'].items())
    # ---- CLOSE, ALTR, NMF, DINT, ZIM, RPL
    out['CLOSE'] = OrderedDict((k, WD.index(B.chiuso('r-' + k))) for k in O['CLOSE'])
    out['ALTR'] = OrderedDict((k, [rk(l['a']) for l in sorted([l for l in doc['legami'] if l['da'] == 'r-' + k and l.get('dove') == 'giornate'], key=lambda l: l['ordine'])]) for k in O['ALTR'])
    out['NMF'] = OrderedDict((k, S['r-' + k]['presentazione']['con_preposizione']) for k in O['NMF'])
    out['DINT'] = OrderedDict((k, [B.risolvi(x) for x in S['r-' + k]['presentazione']['cena_titolo_testo']]) for k in O['DINT'])
    out['ZIM'] = OrderedDict((k, S['r-' + k]['presentazione']['miniatura']) for k in O['ZIM'])
    out['RPL'] = OrderedDict((k, S['r-' + k]['vicino_a'][3:]) for k in O['RPL'])
    # ---- PT, PT2PL
    PT = OrderedDict()
    for c, p in P.items():
        if p['ruolo'] in ('punto',) or c in ('pos-casa', 'pos-gaia'):
            k = c[4:]; full = OrderedDict([('n', t(p.get('nome'))), ('c', p.get('coordinate')), ('pid', p.get('google_place_id')), ('q', p.get('cerca'))])
            PT[k] = OrderedDict((a, b) for a, b in full.items() if b is not None)
    out['PT'] = PT
    m_ = {c[4:]: p['scheda'][3:] for c, p in P.items() if p['ruolo'] == 'punto' and p.get('scheda')}
    out['PT2PL'] = OrderedDict((k, m_[k]) for k in O['PT2PL'])
    # ---- PL
    PL = []
    for c, s in sorted([(c, s) for c, s in S.items() if s['tipo'] == 'luogo'], key=lambda x: x[1]['presentazione']['ordine']):
        p0 = P[s['posizioni'][0]]; rc = s['racconto']; f = s['foto'][0]
        full = OrderedDict([('id', c[3:]), ('n', t(s['nome'])), ('dr', t(s['distanza_scritta'])), ('rt', s.get('giudizio', {}).get('fonti_lette', [{}])[0].get('valore_mostrato') if s.get('giudizio') else None),
                            ('sub', t(s['sintesi'])), ('img', f['file']), ('cap', t(f['didascalia'])), ('cr', f['autore_licenza']), ('cu', f['link']),
                            ('d', t(rc['descrizione'])), ('st', t(rc['storia'])), ('w', t(rc.get('da_sapere'))), ('lk', [[x['a'], t(x['testo'])] for x in s['collegamenti_scritti']]),
                            ('pid', p0.get('google_place_id')), ('pid2', p0.get('google_place_id_2')), ('q', p0.get('cerca'))])
        PL.append(OrderedDict((k, full[k]) for k in s['presentazione']['campi']))
    out['PL'] = PL
    # ---- TG
    TG = [[g, []] for g in doc['presentazione']['sentieri_gruppi']]
    for c, s in sorted([(c, s) for c, s in S.items() if s['tipo'] == 'sentiero'], key=lambda x: (x[1]['presentazione']['gruppo'], x[1]['presentazione']['ordine'])):
        n = c[3:]; pc = P[s['posizioni'][0]]; base = P[B.base_pos(s['posizioni'][0])]; tr = B.tratta(c); rc = s['racconto']; pt = s['parte_del_tipo']; f = s['foto'][0]; tc = s['traccia']
        full = OrderedDict([('n', int(n) if n.isdigit() else n), ('pk', t(pc['nome'])), ('co', base.get('coordinate')), ('dr', B.f_km(tr['km'], 1) + ' · ' + B.f_min(tr['minuti'], 'min')),
                            ('pd', t(rc['parcheggio'])), ('go', pt['orari']['partenza_da_casa']), ('ar', pt['orari']['arrivo_al_parcheggio']), ('bk', pt['orari']['ritorno_alla_moto']),
                            ('gn', t(rc['giornata'])), ('t', t(s['nome'])), ('p', pt['paese_di_partenza']), ('m', B.risolvi(pt['tempo_in_moto_scritto'])),
                            ('km', s['per_chi']['km']), ('h', s['per_chi']['ore']), ('d', s['per_chi']['dislivello']), ('lv', s['per_chi']['difficolta']),
                            ('nb', s['presentazione']['numero']), ('sg', t(s['segnavia'])), ('or', t(s['orientamento'])), ('ft', [[x['nome'], x['data'], x['link']] for x in s['fonti_sentiero']]), ('u', [tc['testo'], tc['link'], tc['nota']]),
                            ('img', f['file']), ('cap', t(f['didascalia'])), ('cr', f['autore_licenza']), ('cu', f['link']), ('s', t(s['sintesi'])), ('cur', t(rc['chicca'])),
                            ('rp', [[x['chi'], t(x['testo'])] for x in rc['recensioni_positive']]), ('rn', [[x['chi'], t(x['testo'])] for x in rc['recensioni_negative']]),
                            ('pro', [t(x) for x in rc['pro']]), ('con', [t(x) for x in rc['contro']]), ('att', t(rc.get('attenzione')))])
        TG[s['presentazione']['gruppo']][1].append(OrderedDict((k, full[k]) for k in s['presentazione']['campi']))
    out['TG'] = TG
    # ---- rides
    rides = []
    for c, s in sorted([(c, s) for c, s in S.items() if s['tipo'] == 'giro_in_moto'], key=lambda x: x[1]['presentazione']['ordine']):
        pt = s['parte_del_tipo']; rc = s['racconto']
        full = OrderedDict([('n', 'Giro ' + str(pt['numero'])), ('t', t(s['nome'])), ('route', pt['percorso']), ('km', B.risolvi(pt['km_scritti'])), ('h', B.risolvi(pt['guida_scritta'])),
                            ('d', t(rc['descrizione'])), ('stops', [[x['nome'], x['voto_google'], x['recensioni']] + ([x['cerca']] if x.get('cerca') else []) for x in pt['soste']]), ('src', t(rc['consigliato_da'])),
                            ('m', pt['link_mappa']), ('g', pt['gpx'])])
        rides.append(OrderedDict((k, full[k]) for k in s['presentazione']['campi']))
    out['rides'] = rides
    # ---- SEA
    SEA = OrderedDict()
    NOMI = {'adatti': 'ok', 'giusto_scritto': 'okT', 'no': 'no', 'no_scritto': 'noT'}
    for c, s in S.items():
        if s.get('periodi'): SEA[c] = OrderedDict((NOMI[k], v) for k, v in s['periodi'].items())
    out['SEA'] = SEA
    # ---- SEASONS, EVX
    SE = []
    for k, p in doc['periodi'].items():
        full = OrderedDict([('id', k), ('sym', p['simbolo']), ('m', p['mesi_scritti']), ('t', t(p['nome'])), ('img', p['foto']['file']), ('cr', p['foto']['autore_licenza']), ('v', p['voto']),
                            ('cl', t(p['clima'])), ('ap', t(p['cosa_fare'])), ('ev', [[e['tipo'], e['icona'], t(e['nome']), t(e['testo'])] + ([e['codice']] if 'codice' in e else []) for e in p['eventi']]),
                            ('ok', [[x['a'], x['testo']] for x in p['adatti']]), ('no', p.get('meglio_di_no')), ('pro', t(p['pro'])), ('con', t(p['contro'])), ('best', p.get('migliore'))])
        SE.append(OrderedDict((f, full[f]) for f in p['campi']))
    out['SEASONS'] = SE
    out['EVX'] = OrderedDict((k, OrderedDict((f, {'dove': v['dove'], 'dr': B.risolvi(v.get('distanza_scritta')), 'lk': [[x['a'], x['testo']] for x in v['collegamenti_scritti']]}[f]) for f in v['campi'])) for k, v in doc['presentazione']['eventi_quando'].items())
    # ---- giornate: PRG, EXTRA, OPT, DMN, TL, LU
    G = doc['giornate']
    def dev(code):
        res = []
        for m in G[code]['momenti']:
            acts = []
            for c in m['cosa']:
                if 'scheda' in c: acts.append(['r', c['scheda'][2:]])
                elif 'posizione' in c: acts.append(['p', c['posizione'][4:]])
                elif 'link' in c: acts.append(['a', c['link'], c['testo']])
                else: acts.append(c['grezzo'])
            res.append([m['orario'], t(m['titolo']), t(m['testo']), acts] + ([m['mezzo']] if m.get('mezzo') else []))  # il mezzo (V18), solo se c'è
        return res
    PRG = []
    for pid, p in doc['proposte'].items():
        PRG.append(OrderedDict([('id', pid), ('tag', p['nome_breve']), ('col', p['presentazione']['colore']), ('img', p['presentazione']['foto']), ('t', t(p['titolo'])), ('w', t(p['testo'])),
                                ('days', [[t(G[c]['titolo']), t(G[c]['sottotitolo'])] for c in p['giornate']]), ('dev', [dev(c) for c in p['giornate']]), ('bk', [x[2:] for x in pasti(doc, p['giornate']) if S[x].get('prenotare', True)]), ('dm', [x[2:] for x in pasti(doc, p['giornate'])])]))
    out['PRG'] = PRG
    ex = doc['presentazione']['giornate_in_piu']; exk = sorted([c for c in G if c.startswith('extra:') and 'momenti' in G[c]], key=lambda c: int(c.split(':')[1]))
    out['EXTRA'] = OrderedDict([('id', ex['id']), ('tag', ex['nome_breve']), ('col', ex['colore']), ('k', exk), ('days', [[t(G[c]['titolo']), t(G[c]['sottotitolo'])] for c in exk]), ('dev', [dev(c) for c in exk])])
    ICN = doc['presentazione']['icone_giornata']; ORD = [x['icona'] for x in ICN['ordine']]; GI = {'natura': '🌿', 'borgo': '🏛️'}
    def icone(c):  # le iconcine di una giornata, dai rimandi dei suoi momenti (regola in presentazione.icone_giornata)
        s = set()
        for m in G[c]['momenti']:
            for x in m['cosa']:
                l = x.get('link', '')
                if l.startswith('#giro-'): s.add('🏍️'); s.add(GI[S[l[1:]]['genere']])
                elif l.startswith('#tk-'): s.add('🥾')
                elif l == '#gift-rafting': s.add('🛶')
                elif l.startswith('#pl-'): s.add(GI[S[l[1:]]['genere']])
        return ' '.join(i for i in ORD if i in s)
    out['ICO'] = OrderedDict([('leg', [[x['icona'], t(x['nome'])] for x in ICN['ordine']]), ('g', OrderedDict((c, icone(c)) for c in G if 'momenti' in G[c])), ('nat', [c for c, x in S.items() if x.get('genere') == 'natura' and c.startswith('pl-')])])
    OPT = []
    for c, g in sorted([(c, g) for c, g in G.items() if 'compositore' in g], key=lambda x: x[1]['compositore']['ordine']):
        o = g['compositore']; full = OrderedDict([('k', c), ('slot', {'arrivo': 'a', 'piena': 'm', 'partenza': 'p'}[o['forma']]), ('quota', o.get('quota')), ('ic', icone(c)), ('l', t(o['etichetta'])), ('raft', o.get('raft')), ('heavy', o.get('heavy'))])
        OPT.append(OrderedDict((f, full[f]) for f in o['campi']))
    out['OPT'] = OPT
    # le schede delle proposte cercano l'icona per posizione («classico:2»): anche le posizioni che rimandano a un'altra giornata hanno la sua (26/12, icone sparite nella 1.0.4)
    for c, vera in doc['presentazione']['alias_giornate'].items(): out['ICO']['g'].setdefault(c, icone(vera))
    for p, x in doc['proposte'].items():
        for i in range(len(x['giornate'])): assert out['ICO']['g'].get(f'{p}:{i}'), f'{p}:{i} senza icona'
    pd = doc['presentazione']['per_domani']
    out['DMN'] = OrderedDict([('need', OrderedDict((k, G[k]['per_domani']) for k in pd['ordine_need'])), ('where', OrderedDict((k, t(G[k]['dove_comprare'])) for k in pd['ordine_where'] + [c for c in G if G[c].get('dove_comprare') and c not in pd['ordine_where']])), ('norcia', pd['norcia'])])
    out['TL'] = OrderedDict((c[3:], [s['pranzo']['forma'], t(s['pranzo']['testo']), [x[2:] for x in s['pranzo']['dove_comprare']], t(s['pranzo']['dopo'])]) for c, s in S.items() if s.get('pranzo'))
    out['LU'] = OrderedDict((c[5:], [t(s['sosta_pranzo']['testo']), [x[2:] if isinstance(x, str) else [t(x['quando']), [r[2:] for r in x['ristoranti']]] for x in s['sosta_pranzo']['opzioni']], t(s['sosta_pranzo']['nota'])]) for c, s in S.items() if s.get('sosta_pranzo'))
    out['ALIAS'] = doc['presentazione']['alias_giornate']
    # il posto di ogni giornata nel codice dei link: solo in coda, mai spostato né riusato; le giornate tolte restano con la loro sostituta
    lk, rt = doc['presentazione']['codici_link'], doc['presentazione']['ritirati']; vive = [o['k'] for o in OPT]
    assert len(set(lk)) == len(lk) and set(lk) == set(vive) | set(rt['giornate']) and not set(vive) & set(rt['giornate']), 'codici_link: ogni giornata viva o ritirata ha un posto solo'
    for x in rt['giornate'].values(): assert set(x['al_suo_posto']) <= set(vive), x
    for x in rt['schede'].values(): assert x['al_suo_posto'] in S, x
    out['LNK'] = lk
    out['RITIRATI'] = OrderedDict([('g', OrderedDict((k, [x['nome'], x['perche'], x['al_suo_posto']]) for k, x in rt['giornate'].items())), ('tk', OrderedDict((k, [x['nome'], x['perche'], x['al_suo_posto']]) for k, x in rt['schede'].items()))])
    return out

from urllib.parse import quote as _q
def quote(s): return _q(s, safe="'()*!~-._").replace("'", '%27')

def diff(a, b, path=''):
    out = []
    if isinstance(a, dict) and isinstance(b, dict):
        for k in list(a.keys()) + [k for k in b if k not in a]:
            if k not in a: out.append((path + '/' + str(k), '(manca)', b[k]))
            elif k not in b: out.append((path + '/' + str(k), a[k], '(manca)'))
            else: out += diff(a[k], b[k], path + '/' + str(k))
        if isinstance(a, dict) and list(a.keys()) != list(b.keys()) and not out: out.append((path, 'ordine chiavi', list(b.keys())))
    elif isinstance(a, list) and isinstance(b, list) and len(a) == len(b):
        for i, (x, y) in enumerate(zip(a, b)): out += diff(x, y, path + f'[{i}]')
    elif a != b: out.append((path, a, b))
    return out

if __name__ == '__main__':
    doc = yaml.safe_load(open(sys.argv[1], encoding='utf-8'))
    if sys.argv[2] == '--json':  # scrive i blocchi generati, per scrivi.js
        json.dump(legacy(doc), open(sys.argv[3], 'w', encoding='utf-8'), ensure_ascii=False); print('ok json'); raise SystemExit
    old = json.load(open(sys.argv[2]))
    new = legacy(doc)
    tot = 0
    for k in old:
        if k not in new: print('MANCA', k); continue
        dd = diff(new[k], old[k], k)
        tot += len(dd)
        for p, a, b in dd[:400]: print('DIFF', p, '| generato:', json.dumps(a, ensure_ascii=False)[:200], '| sito:', json.dumps(b, ensure_ascii=False)[:200])
    print('differenze:', tot)
