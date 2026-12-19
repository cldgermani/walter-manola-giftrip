# Migrazione una tantum: dai dati scritti a mano nel sito (legacy_all.json, estratto da anteprima/index.html)
# alla base dati trips/sibillini/trip.yaml, nel formato del modello logico di Giftrip (31 entità).
# Ogni campo dei vecchi blocchi finisce in un posto preciso della base dati: genera.py rifà i vecchi blocchi
# da trip.yaml e il collaudo controlla che il sito resti identico, salvo le correzioni dichiarate.
import json, re, sys, yaml
from collections import OrderedDict

L = json.load(open(sys.argv[1]))
OUT = sys.argv[2]
OGGI = '2026-12-19'

def km_num(s):  # "7,0 km" -> 7.0 ; "≈ 150 km" -> 150
    m = re.search(r'(\d+(?:[.,]\d+)?)\s*km', s); return float(m.group(1).replace('.', '').replace(',', '.')) if m and '.' not in m.group(1)[-4:-3] else float(m.group(1).replace(',', '.'))
def min_num(s):  # "59 min" "1 h 03" "1 h"
    m = re.search(r'(\d+)\s*h\s*(\d+)', s)
    if m: return int(m.group(1)) * 60 + int(m.group(2))
    m = re.search(r'(\d+)\s*min', s)
    if m: return int(m.group(1))
    m = re.search(r'(\d+)\s*h\b', s)
    if m: return int(m.group(1)) * 60
    raise ValueError(s)

# ---------------------------------------------------------------- fonti
fonti = OrderedDict()
def fonte(cod, nome, tipo, dominio='', **kw):
    fonti[cod] = OrderedDict([('nome', nome), ('tipo', tipo), ('dominio', dominio)] + list(kw.items())); return cod
fonte('curatore', 'Claudio (curatore) e Claude, dai dati del sito pubblicato', 'curatore')
fonte('google-maps', 'Google Maps, misura a mano', 'dati_di_terzi', 'google.com/maps', nota='Tempi e distanze misurati a mano; il modello prevede di rifarli su OpenStreetMap (requisiti, sez. 18)')
fonte('google', 'Google, schede dei luoghi', 'dati_di_terzi', 'google.com')
fonte('tripadvisor', 'TripAdvisor', 'dati_di_terzi', 'tripadvisor.it')
fonte('komoot', 'Komoot', 'dati_di_terzi', 'komoot.com')
fonte('commons', 'Wikimedia Commons', 'dati_aperti', 'commons.wikimedia.org', licenza='per foto: quella indicata nella foto')
fonte('insella', 'InSella', 'testata', 'insella.it')
fonte('lavoce', 'LaVoce', 'testata', 'lavoce.it')
fonte('michelin', 'Guida Michelin', 'guida', 'guide.michelin.com')
fonte('gestore', 'Il gestore, al telefono o dal suo sito', 'gestore')
fonte('openstreetmap', 'OpenStreetMap', 'dati_aperti', 'openstreetmap.org', licenza='ODbL, «© OpenStreetMap»')

def ver(fonte, stato='da_confermare', letto_il=None, **kw):
    v = OrderedDict([('fonte', fonte), ('letto_il', letto_il), ('stato', stato)]); v.update(kw); return v
VER_SITO = ver('curatore', 'dal_sito_pubblicato', nota='dato già pubblicato nel sito del 19/12/2026; fonte originale da ricostruire')

# ---------------------------------------------------------------- posizioni e schede
schede = OrderedDict(); posizioni = OrderedDict(); tratte = []; legami = []; fatti = []
def T(it): return OrderedDict([('it', it)]) if it is not None else None
def scheda(cod, tipo, nome, **kw):
    s = OrderedDict([('tipo', tipo), ('nome', T(nome))]); s.update({k: v for k, v in kw.items() if v is not None})
    s.setdefault('verifica', OrderedDict([('livello', 1), ('stato', 'da_riverificare'), ('nota', 'dati presi dal sito pubblicato: fonte e data da ricostruire dato per dato')]))
    schede[cod] = s; return s
def pos(cod, scheda_cod, ruolo, **kw):
    p = OrderedDict([('scheda', scheda_cod), ('ruolo', ruolo)]); p.update({k: v for k, v in kw.items() if v is not None}); posizioni[cod] = p; return cod
def base_pos(c):
    while c in posizioni and posizioni[c].get('uguale_a'): c = posizioni[c]['uguale_a']
    return c
def tratta(da, a, km, minuti, mezzo='moto', **kw):
    a = base_pos(a)
    t = OrderedDict([('da', da), ('a', a), ('mezzo', mezzo), ('km', km), ('minuti', minuti),
                     ('verifica', ver('google-maps', 'da_confermare', nota='misura a mano su Google Maps (dicembre 2026), data esatta da ricostruire'))])
    t.update(kw)
    for x in tratte:
        if x['da'] == da and x['a'] == a:
            if x['minuti'] == minuti and round(x['km']) == round(km) and (x['km'] == round(x['km']) or km == round(km)):
                if km != round(km): x['km'] = km  # la misura più precisa vince: quella arrotondata si ricava da lei
                return x
            if (x['km'], x['minuti']) != (km, minuti):
                x.setdefault('conteso', []).append(OrderedDict([('km', km), ('minuti', minuti), ('dove', kw.get('dove', ''))]))
            return x
    tratte.append(t); return t

# casa e rafting (il regalo)
pt = L['PT']
pos('pos-casa', 'gift-fonte', 'ingresso', coordinate=pt['casa']['c'], nome=T(pt['casa']['n']))
pos('pos-gaia', 'gift-rafting', 'ritrovo', cerca=pt['gaia']['q'], nome=T(pt['gaia']['n']))
scheda('gift-fonte', 'alloggio', 'FonteAntica', posizioni=['pos-casa'])
scheda('gift-rafting', 'attività', 'Gaia Rafting', posizioni=['pos-gaia'])
# altri punti PT
for k, p in pt.items():
    if k in ('casa', 'gaia'): continue
    pos('pos-' + k, None, 'punto', nome=T(p['n']), coordinate=p.get('c'), google_place_id=p.get('pid'), cerca=p.get('q'))

# ---- ristoranti: R (+ arricchimento R_PLUS), FD, TV, TV2, FOTO_R, DISH, I, CLOSE, ALTR, NMF, DINT, ZIM, RPL
R, RP = L['R'], L['R_PLUS']
FD = [d for g in L['FD'] for d in g[1]]
fd_by_name = {d['n']: d for d in FD}
TVall = {t['k']: (t, i, 'TV') for i, t in enumerate(L['TV'])}
TVall.update({t['k']: (t, i, 'TV2') for i, t in enumerate(L['TV2'])})
WD = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato']
rist_keys = list(R.keys())
extra_fd = [d for d in FD if d['n'] not in [R[k]['n'] for k in R]]
for d in extra_fd:
    k = d['id'][3:]; rist_keys.append(k)
for k in rist_keys:
    r = R.get(k, {}); f = fd_by_name.get(r.get('n')) if r else next(d for d in FD if d['id'][3:] == k)
    if not r: r = {'n': f['n']}
    rp = RP.get(k, {})
    cod = 'r-' + k
    pcod = pos('pos-' + cod, cod, 'ingresso', google_place_id=r.get('pid') or (f or {}).get('pid'),
               luogo=T(f['w']) if f else None)
    gfonti = []
    if f: gfonti.append(OrderedDict([('sito', 'google'), ('voto', f['r']), ('recensioni', f['c']), ('letta_il', None), ('dove', 'blocco FD (sezione «Dove mangiare»)')]))
    if rp.get('g') is not None or r.get('g'):
        gv = rp.get('g', r.get('g', ''))
        gfonti.append(OrderedDict([('sito', 'google'), ('valore_mostrato', gv), ('letta_il', None), ('dove', 'schede dei ristoranti')]))
    if rp.get('t') is not None:
        gfonti.append(OrderedDict([('sito', 'tripadvisor'), ('valore_mostrato', rp.get('t')), ('link', rp.get('ta')), ('letta_il', None)]))
    tv = TVall.get(k)
    s = scheda(cod, 'ristorante', r['n'],
               sintesi=T(rp.get('cu', r.get('cu'))) if (rp.get('cu') or r.get('cu')) else None,
               posizioni=[pcod],
               contatti=OrderedDict([(a, b) for a, b in [('telefono', r.get('tel') or (f or {}).get('t', '')[4:]), ('telefono_scritto', f['tel'] if f else None),
                                                         ('sito', rp.get('site')), ('prenota_online', r.get('web'))] if b]),
               giudizio=OrderedDict([('base', 'media_delle_fonti_lette'), ('fonti_lette', gfonti), ('nota', 'il sito di Walter e Manola mostra i voti di Google e TripAdvisor così come letti')]),
               )
    # testo «dove e quando» della scheda
    if r.get('x'): s['dove_e_quando'] = T(r['x'])
    if f:
        s['racconto'] = OrderedDict([('cosa_ordinare_breve', T(f['o'])), ('perche_piace', T(f['y'])), ('la_critica', T(f['n2']))])
        s['orari_scritti'] = T(f['h'])
        tratta('pos-casa', pcod, km_num(f['km']), min_num(f['m']), dove='FD')
        s['presentazione'] = OrderedDict([('ancora_fd', f['id']), ('gruppo_fd', next(g[0] for g in L['FD'] if f in g[1]))])
    if r.get('a'): s.setdefault('presentazione', OrderedDict())['ancora_scheda'] = r['a']
    if tv:
        t, i, which = tv
        pt_ = s.setdefault('parte_del_tipo', OrderedDict())
        pt_['etichetta'] = t['ty']; pt_['cosa_ordinare'] = t.get('ord')
        if t.get('nb'): pt_['nota'] = T(t['nb'])
        s['distanza_scritta'] = T(t['dist'])
        rv = t['rv'] if isinstance(t['rv'][0], list) else [t['rv']]
        s.setdefault('racconto', OrderedDict())['recensioni'] = [OrderedDict([('fonte', x[0]), ('testo', T(x[1]))]) for x in rv]
        s['racconto']['recensioni_forma'] = 'lista' if isinstance(t['rv'][0], list) else 'una'
        s.setdefault('presentazione', OrderedDict()).update(OrderedDict([('a_tavola', which), ('a_tavola_ordine', i), ('ancora_tv', t.get('a'))]))
        if t.get('hid') is not None: s['presentazione']['a_tavola_nascosto'] = t['hid']
        if t.get('img'): s['presentazione']['foto_a_tavola'] = OrderedDict([('file', t['img']), ('credito', t['cr'])])
        if t.get('alt'): legami.append(OrderedDict([('da', cod), ('a', 'r-' + t['alt'][0]), ('tipo', 'alternativa_di'), ('perche', T(t['alt'][1])), ('origine', 'dichiarato_dal_curatore'), ('dove', 'a_tavola')]))
    if k in L['FOTO_R']:
        fr = L['FOTO_R'][k]
        s['foto'] = [OrderedDict([('file', fr[0]), ('didascalia', T(fr[2])), ('autore_licenza', fr[3]),
                                  ('cosa_ritrae', 'il_locale_o_un_suo_piatto' if fr[1] else 'piatto_tipico_dichiarato')])]
    if k in L['DISH']:
        s.setdefault('parte_del_tipo', OrderedDict())['piatti'] = [OrderedDict([('nome', T(x[0])), ('foto', x[1])]) for x in L['DISH'][k]]
    if k in L['CLOSE']:
        fatti.append(OrderedDict([('di', cod), ('forma', 'ricorrenza_settimanale'), ('valore', OrderedDict([('chiuso', [WD[L['CLOSE'][k]]])])),
                                  ('certezza', 'confermato'), ('verifica', VER_SITO)]))
    if k in L['ALTR']:
        for j, a in enumerate(L['ALTR'][k]):
            legami.append(OrderedDict([('da', cod), ('a', 'r-' + a), ('tipo', 'alternativa_di'), ('ordine', j + 1), ('origine', 'dichiarato_dal_curatore'), ('dove', 'giornate')]))
    if k in L['NMF']: s.setdefault('presentazione', OrderedDict())['con_preposizione'] = L['NMF'][k]
    if k in L['DINT']: s.setdefault('presentazione', OrderedDict())['cena_titolo_testo'] = [L['DINT'][k][0], L['DINT'][k][1]]
    if k in L['ZIM']: s.setdefault('presentazione', OrderedDict())['miniatura'] = L['ZIM'][k]
    if k in L['RPL']: s['vicino_a'] = 'pl-' + L['RPL'][k]
    s['presentazione'] = s.get('presentazione') or None
    if s['presentazione'] is None: del s['presentazione']
# ordine originale delle chiavi di R e dei campi di R_PLUS (per rifare i blocchi identici)
ordine = OrderedDict([('R', list(R.keys())), ('R_campi', {k: list(v.keys()) for k, v in R.items()}), ('R_PLUS', list(RP.keys())), ('R_PLUS_campi', {k: list(v.keys()) for k, v in RP.items()}),
                      ('FD_gruppi', [[g[0], [d['id'] for d in g[1]]] for g in L['FD']]), ('FD_campi', {d['id']: list(d.keys()) for d in FD}),
                      ('CLOSE', list(L['CLOSE'].keys())), ('ALTR', list(L['ALTR'].keys())), ('NMF', list(L['NMF'].keys())), ('DINT', list(L['DINT'].keys())),
                      ('ZIM', list(L['ZIM'].keys())), ('RPL', list(L['RPL'].keys())), ('FOTO_R', list(L['FOTO_R'].keys())), ('DISH', list(L['DISH'].keys())),
                      ('TV_campi', [list(t.keys()) for t in L['TV']]), ('PT2PL', list(L['PT2PL'].keys())), ('SEA', list(L['SEA'].keys())), ('TV2_campi', [list(t.keys()) for t in L['TV2']])])
foto_piatti = OrderedDict((k, OrderedDict([('file', v[0]), ('autore_licenza', v[1])] + ([('del_locale', v[2])] if len(v) > 2 else []))) for k, v in L['I'].items())

# ---- luoghi (PL)
for i, p in enumerate(L['PL']):
    cod = 'pl-' + p['id']
    ptk = [k for k, v in L['PT2PL'].items() if v == p['id'] and k == {'castelluccio': 'cast'}.get(p['id'], p['id'])]
    pc = pos('pos-' + cod, cod, 'centro', google_place_id=p.get('pid'), google_place_id_2=p.get('pid2'), cerca=p.get('q'), uguale_a=('pos-' + ptk[0]) if ptk else None)
    s = scheda(cod, 'luogo', p['n'], sintesi=T(p['sub']), posizioni=[pc],
               racconto=OrderedDict([('descrizione', T(p['d'])), ('storia', T(p['st']))] + ([('da_sapere', T(p['w']))] if p.get('w') else [])),
               foto=[OrderedDict([('file', p['img']), ('didascalia', T(p['cap'])), ('autore_licenza', p['cr']), ('link', p['cu']), ('cosa_ritrae', 'la_cosa_stessa')])],
               collegamenti_scritti=[OrderedDict([('a', x[0]), ('testo', T(x[1]))]) for x in p['lk']])
    if p.get('rt'): s['giudizio'] = OrderedDict([('base', 'media_delle_fonti_lette'), ('fonti_lette', [OrderedDict([('sito', 'google'), ('valore_mostrato', p['rt']), ('letta_il', None)])])])
    s['distanza_scritta'] = T(p['dr'])
    s['presentazione'] = OrderedDict([('ordine', i), ('campi', list(p.keys()))])
    # tratta dalla casa
    if p['id'] == 'eutizio':
        m = re.match(r"Sant'Eutizio (.+?) · Preci (.+)$", p['dr'])
        tratta('pos-casa', pc, km_num(m.group(1)), min_num(m.group(1)), dove='PL')
        pos('pos-preci', cod, 'paese', nome=T('Preci'))
        s['posizioni'].append('pos-preci')
        tratta('pos-casa', 'pos-preci', km_num(m.group(2)), min_num(m.group(2)), dove='PL')
    else:
        tratta('pos-casa', pc, km_num(p['dr']), min_num(p['dr']), dove='PL')
# PT2PL: i punti del programma che stanno in una scheda luogo
for k, v in L['PT2PL'].items():
    if 'pos-' + k in posizioni: posizioni['pos-' + k]['scheda'] = 'pl-' + v

# ---- sentieri (TG)
for gi, grp in enumerate(L['TG']):
    for i, t in enumerate(grp[1]):
        cod = 'tk-' + str(t['n'])
        same = [k for k, v in pt.items() if v.get('c') == t['co']]
        pc = pos('pos-' + cod + '-partenza', cod, 'partenza', nome=T(t['pk']), uguale_a=('pos-' + same[0]) if same else None, coordinate=None if same else t['co'])
        s = scheda(cod, 'sentiero', t['t'], sintesi=T(t['s']), posizioni=[pc],
                   per_chi=OrderedDict([('km', t['km']), ('ore', t['h']), ('dislivello', t['d']), ('difficolta', t['lv'])]),
                   racconto=OrderedDict([('chicca', T(t['cur'])), ('pro', [T(x) for x in t['pro']]), ('contro', [T(x) for x in t['con']]),
                                         ('recensioni_positive', [OrderedDict([('chi', x[0]), ('testo', T(x[1]))]) for x in t['rp']]),
                                         ('recensioni_negative', [OrderedDict([('chi', x[0]), ('testo', T(x[1]))]) for x in t['rn']])] +
                                        ([('attenzione', T(t['att']))] if t.get('att') else []) + [('parcheggio', T(t['pd'])), ('giornata', T(t['gn']))]),
                   giudizio=OrderedDict([('base', 'media_delle_fonti_lette'), ('fonti_lette', [OrderedDict([('sito', 'komoot'), ('voto', t['v']), ('voti', t['nv']), ('escursionisti', t['esc']), ('foto', t['ph']), ('link', t['u']), ('letta_il', None)])])]),
                   foto=[OrderedDict([('file', t['img']), ('didascalia', T(t['cap'])), ('autore_licenza', t['cr']), ('link', t['cu']), ('cosa_ritrae', 'la_cosa_stessa')])],
                   parte_del_tipo=OrderedDict([('paese_di_partenza', t['p']), ('orari', OrderedDict([('partenza_da_casa', t['go']), ('arrivo_al_parcheggio', t['ar']), ('ritorno_alla_moto', t['bk'])])),
                                               ('tempo_in_moto_scritto', t['m'])]))
        s['presentazione'] = OrderedDict([('gruppo', gi), ('ordine', i), ('campi', list(t.keys()))])
        tratta('pos-casa', pc, km_num(t['dr']), min_num(t['dr']), dove='TG')
tg_gruppi = [g[0] for g in L['TG']]

# ---- giri in moto (rides)
for i, r in enumerate(L['rides']):
    n = r['n'].split()[-1]; cod = 'giro-' + n
    s = scheda(cod, 'giro_in_moto', r['t'], racconto=OrderedDict([('descrizione', T(r['d'])), ('consigliato_da', T(r['src']))]),
               parte_del_tipo=OrderedDict([('numero', int(n)), ('percorso', r['route']), ('km_scritti', r['km']), ('guida_scritta', r['h']),
                                           ('soste', [OrderedDict([('nome', x[0]), ('voto_google', x[1]), ('recensioni', x[2])]) for x in r['stops']]),
                                           ('link_mappa', r['m']), ('gpx', r['g'])]))
    s['per_chi'] = OrderedDict([('km', km_num(r['km'])), ('minuti_di_guida', min_num(r['h']))])
    s['presentazione'] = OrderedDict([('ordine', i), ('campi', list(r.keys()))])
# stagioni dei giri e dei luoghi (SEA): i periodi adatti
for k, v in L['SEA'].items():
    schede[k].setdefault('periodi', OrderedDict())['adatti'] = v.get('ok', [])
    for kk in v:
        if kk != 'ok': schede[k]['periodi'][kk] = v[kk]

# ---- periodi (SEASONS) e i fatti dell'anno (eventi)
periodi = OrderedDict()
for i, p in enumerate(L['SEASONS']):
    periodi[p['id']] = OrderedDict([('nome', T(p['t'])), ('mesi_scritti', p['m']), ('simbolo', p['sym']), ('voto', p['v']),
                                    ('clima', T(p['cl'])), ('cosa_fare', T(p['ap'])), ('pro', T(p['pro'])), ('contro', T(p['con'])),
                                    ('eventi', [OrderedDict([('tipo', e[0]), ('icona', e[1]), ('nome', T(e[2])), ('testo', T(e[3]))] + ([('codice', e[4])] if len(e) > 4 else [])) for e in p['ev']]),
                                    ('adatti', [OrderedDict([('a', x[0]), ('testo', x[1])]) for x in p['ok']]),
                                    ('meglio_di_no', p.get('no')), ('migliore', p.get('best')),
                                    ('foto', OrderedDict([('file', p['img']), ('autore_licenza', p['cr'])])), ('campi', list(p.keys()))])
eventi_x = OrderedDict((k, OrderedDict([('dove', v['dove']), ('distanza_scritta', v.get('dr')), ('collegamenti_scritti', [OrderedDict([('a', x[0]), ('testo', x[1])]) for x in v['lk']]), ('campi', list(v.keys()))])) for k, v in L['EVX'].items())

# ---- giornate e momenti (PRG.dev, EXTRA.dev), proposte (PRG), menu del compositore (OPT), per domani (DMN), sentieri e pranzi (TL, LU)
def momento(e):
    m = OrderedDict([('orario', e[0]), ('titolo', T(e[1])), ('testo', T(e[2]))])
    cosa = []
    for a in e[3]:
        if a[0] == 'r': cosa.append(OrderedDict([('scheda', 'r-' + a[1])]))
        elif a[0] == 'p': cosa.append(OrderedDict([('posizione', 'pos-' + a[1])]))
        elif a[0] == 'a': cosa.append(OrderedDict([('link', a[1]), ('testo', a[2])]))
        else: cosa.append(OrderedDict([('grezzo', a)]))
    rs = [c['scheda'] for c in cosa if 'scheda' in c]
    if len(rs) > 1: m['tappa'] = OrderedDict([('opzioni', [OrderedDict([('scheda', x), ('ordine', j + 1)]) for j, x in enumerate(rs)])])
    m['cosa'] = cosa
    return m
giornate = OrderedDict(); proposte = OrderedDict()
for p in L['PRG'] + [L['EXTRA']]:
    for d, dev in enumerate(p['dev']):
        code = f"{p['id']}:{d}"
        giornate[code] = OrderedDict([('titolo', T(p['days'][d][0])), ('sottotitolo', T(p['days'][d][1])), ('momenti', [momento(e) for e in dev])])
    if p['id'] != 'extra':
        proposte[p['id']] = OrderedDict([('nome_breve', p['tag']), ('titolo', T(p['t'])), ('testo', T(p['w'])), ('giornate', [f"{p['id']}:{d}" for d in range(len(p['dev']))]),
                                         ('presentazione', OrderedDict([('colore', p['col']), ('foto', p['img'])])), ('da_prenotare', ['r-' + x for x in p['bk']])])
extra_pres = OrderedDict([('id', L['EXTRA']['id']), ('nome_breve', L['EXTRA']['tag']), ('colore', L['EXTRA']['col'])])
for i, o in enumerate(L['OPT']):
    g = giornate[o['k']] if o['k'] in giornate else None
    if g is None: giornate[o['k']] = g = OrderedDict()
    g['compositore'] = OrderedDict([('ordine', i), ('forma', {'a': 'arrivo', 'm': 'piena', 'p': 'partenza'}[o['slot']]), ('etichetta', T(o['l'])), ('icona', o['ic'])] +
                                   [(x, o[x]) for x in ('quota', 'raft', 'heavy') if x in o] + [('campi', list(o.keys()))])
alias = L['ALIAS']
for k, v in L['DMN']['need'].items(): giornate.setdefault(k, OrderedDict())['per_domani'] = v
for k, v in L['DMN']['where'].items(): giornate.setdefault(k, OrderedDict())['dove_comprare'] = T(v)
dmn_extra = OrderedDict([('norcia', L['DMN']['norcia']), ('ordine_need', list(L['DMN']['need'].keys())), ('ordine_where', list(L['DMN']['where'].keys()))])
for k, v in L['TL'].items(): schede['tk-' + k]['pranzo'] = OrderedDict([('forma', v[0]), ('testo', T(v[1])), ('dove_comprare', ['r-' + x for x in v[2]]), ('dopo', T(v[3]))])
for k, v in L['LU'].items(): schede['giro-' + k]['sosta_pranzo'] = OrderedDict([('testo', T(v[0])), ('opzioni', ['r-' + x for x in v[1]]), ('nota', T(v[2]))])

# ---- il viaggio di Walter e Manola: regalo, voucher, persone, partecipazione, base
persone = OrderedDict([('p-claudio', OrderedDict([('nome', 'Claudio')])), ('p-walter', OrderedDict([('nome', 'Walter')])), ('p-manola', OrderedDict([('nome', 'Manola')]))])
viaggio = OrderedDict([
    ('codice', 'wm-sibillini'), ('stato', 'Consegnato'), ('zone', ['sibillini']),
    ('regalo', OrderedDict([('occasione', 'Natale'), ('chi_regala', ['p-claudio']), ('pezzi', ['v-fonteantica', 'v-gaia'])])),
    ('ancore', ['gift-fonte', 'gift-rafting']),
    ('basi', [OrderedDict([('alloggio', 'gift-fonte'), ('notti', 3)])]),
    ('date', OrderedDict([('proposte', None), ('confermate', None), ('nota', 'le date le scelgono Walter e Manola; nel compositore la data di arrivo è facoltativa')])),
    ('giorni', 4),
    ('partecipazioni', [OrderedDict([('persona', 'p-claudio'), ('ruoli', ['chi regala', 'curatore'])]),
                        OrderedDict([('persona', 'p-walter'), ('ruoli', ['chi riceve', 'chi viaggia'])]),
                        OrderedDict([('persona', 'p-manola'), ('ruoli', ['chi riceve', 'chi viaggia'])])]),
    ('versione_dello_schema', 1)])
voucher = OrderedDict([
    ('v-gaia', OrderedDict([('emesso_da', 'gift-rafting'), ('codice', '[codice]'), ('comprende', '2 persone, tratta lunga'), ('validita', 'nessuna scadenza'), ('stato', 'da usare')])),
    ('v-fonteantica', OrderedDict([('emesso_da', 'gift-fonte'), ('comprende', 'tre notti'), ('stato', 'da usare')]))])

tipi_di_legame = OrderedDict([('alternativa_di', OrderedDict([('nome', T('alternativa di')), ('inverso', T('alternativa di')), ('simmetrico', False),
                                                              ('prova_richiesta', T('giorni di chiusura diversi'))]))])

doc = OrderedDict([
    ('schema', OrderedDict([('versione', 1), ('modello', 'Giftrip: il modello logico, pagina «Entità e campi» (19/12/2026)'), ('creato_il', OGGI),
                            ('nota', 'Prima estrazione dei dati dal sito pubblicato. Ogni dato ha una sola casa: i testi del sito che ripetono un numero lo leggono da qui con un segnaposto {{…}}.')])),
    ('fonti', fonti),
    ('zone', OrderedDict([('sibillini', OrderedDict([('nome', T('Monti Sibillini')), ('periodi', list(periodi.keys())), ('curatore', ['p-claudio'])]))])),
    ('periodi', periodi),
    ('schede', schede), ('posizioni', posizioni), ('tratte', tratte), ('fatti_nel_tempo', fatti),
    ('tipi_di_legame', tipi_di_legame), ('legami', legami),
    ('giornate', giornate), ('proposte', proposte),
    ('persone', persone), ('viaggio', viaggio), ('voucher', voucher),
    ('presentazione', OrderedDict([('foto_piatti', foto_piatti), ('eventi_quando', eventi_x), ('sentieri_gruppi', tg_gruppi), ('giornate_in_piu', extra_pres),
                                   ('alias_giornate', alias), ('per_domani', dmn_extra), ('ordine', ordine)])),
])


# ---------------------------------------------------------------- segnaposto: i numeri ripetuti nei testi si leggono dalla base dati
def base_of(c):
    if c in schede: c = schede[c]['posizioni'][0]
    return base_pos(c)
def tr_of(c):
    if '>' in c:
        a, b = c.split('>')
        for x in tratte:
            if x['da'] == base_pos(a) and x['a'] == base_pos(b): return x
        return None
    b = base_of(c)
    for x in tratte:
        if x['da'] == 'pos-casa' and x['a'] == b: return x
    if c in posizioni and posizioni[c].get('scheda') in schede: return tr_of(posizioni[c]['scheda'])
    return None
def fkm(x, dec): return f"{round(x):d} km" if dec == 0 else f"{x:.1f}".replace('.', ',') + ' km'
def fh(m): return f"{m // 60} h {m % 60:02d}"
LOG = []
def segnaposto(txt, refs, dove):
    if not isinstance(txt, str): return txt
    giri = [c for c in refs if c.startswith('giro-')]
    refs0 = list(refs)
    refs = [c for c in refs if not c.startswith('giro-') and (tr_of(c) or c.startswith('tk-'))]
    def sub_km(m):
        val = m.group(0)
        for g in giri:
            if val == f"{schede[g]['per_chi']['km']:g} km": return '{{kmgiro:' + g + '}}'
        hits = [(c, d) for c in refs for d in (1, 0) if tr_of(c)['km'] is not None and fkm(tr_of(c)['km'], d) == val]
        cs = {c for c, d in hits}
        if len({base_of(c) for c in cs}) == 1 and hits:
            c, d = hits[0]; return '{{km%d:%s}}' % (d, c)
        LOG.append((dove, val, txt[:90])); return val
    def sub_min(m):
        val, unit = m.group(1), m.group(2)
        hits = [c for c in refs if tr_of(c)['minuti'] is not None and tr_of(c)['minuti'] == int(val)]
        if len({base_of(c) for c in hits}) == 1: return '{{%s:%s}}' % ('minuti' if unit == 'minuti' else 'min', hits[0])
        LOG.append((dove, val + ' ' + unit, txt[:90])); return m.group(0)
    def sub_h(m):
        val = m.group(0)
        for g in giri:
            if val == fh(schede[g]['per_chi']['minuti_di_guida']): return '{{guida:' + g + '}}'
        for c in refs:
            if c.startswith('tk-') and schede[c]['per_chi']['ore'] == val: return '{{ore:' + c + '}}'
        hits = [c for c in refs if (tr_of(c)['minuti'] or 0) >= 60 and fh(tr_of(c)['minuti']) == val]
        if len({base_of(c) for c in hits}) == 1: return '{{h:' + hits[0] + '}}'
        LOG.append((dove, val, txt[:90])); return val
    rist = [c for c in refs0 if c.startswith('r-')] + [c for c in nomi_in(txt) if c not in refs0]
    if re.search(r'\b9 minuti\b', txt) and 'Castelluccio' in txt: refs.append('pos-presta>pos-cast')
    if re.search(r'\b15 minuti\b', txt) and 'Visso' in txt: refs.append('pos-front>pos-visso')
    def sub_wd(m):
        wd = m.group(2)
        hit = [c for c in rist if any(f['di'] == c and f['valore']['chiuso'][0] == wd for f in fatti)]
        if hit and (len(hit) == 1 or m.group(1).startswith('chiudono')): return m.group(1) + '{{chiuso:' + hit[0] + '}}'
        LOG.append((dove, 'chiuso ' + wd, txt[:90])); return m.group(0)
    txt = re.sub(r'((?:[Cc]hius[oa]|chiude|chiudono)(?: il| di)? )(lunedì|martedì|mercoledì|giovedì|venerdì|sabato|domenica)', sub_wd, txt)
    txt = re.sub(r'(?<![\d,])\d+(?:,\d+)? km\b', sub_km, txt)
    txt = re.sub(r'(?<![\d,:])\b(\d+) (min|minuti)\b', sub_min, txt)
    txt = re.sub(r'\b\d+ h \d\d\b', sub_h, txt)
    return txt
def nomi_in(txt):
    out = []
    for c, s_ in schede.items():
        if s_['tipo'] != 'ristorante': continue
        n = s_['nome']['it']; short = re.sub(r'^(Ristorante|Osteria|Agriturismo|Trattoria) (Il |La |Le )?', '', n).replace('Da ', '')
        if n in txt or re.search(r'\b' + re.escape(short.split(' ')[0] if c != 'r-ida' else 'Mamma Ida') + r'\b', txt): out.append(c)
    return out
def sp(T_, refs, dove):
    if isinstance(T_, dict) and 'it' in T_: T_['it'] = segnaposto(T_['it'], refs, dove)
    return T_
# tratte scritte solo nei testi delle giornate: ora hanno la loro casa
tratta('pos-presta', 'pos-cast', 7.0, 9, dove='giornate (Forca di Presta → Castelluccio)')
tratta('pos-front', 'pos-visso', None, 15, dove='giornate (Frontignano → Visso)')
tratta('pos-fiastra', 'pos-r-casette', 3.0, None, dove='r-casette e moto:2 («a circa 3 km dalla diga»)', approssimato=True)
# tratte mancanti scritte solo negli eventi di «Quando andare» (es. il ritrovo del rafting)
for k, v in eventi_x.items():
    if v.get('distanza_scritta') and v['dove']:
        c = 'pos-' + v['dove'][0]; c = ('pl-' + L['PT2PL'][v['dove'][0]]) if v['dove'][0] in L['PT2PL'] else c
        if not tr_of(c):
            tratta('pos-casa', schede[c]['posizioni'][0] if c in schede else c, km_num(v['distanza_scritta']), min_num(v['distanza_scritta']), dove='EVX ' + k)
        v['distanza_scritta'] = segnaposto(v['distanza_scritta'], [c], 'EVX ' + k)
for c, s in schede.items():
    if s['tipo'] == 'ristorante':
        for f in ('dove_e_quando', 'distanza_scritta', 'orari_scritti'): sp(s.get(f), [c] + (['pos-fiastra>pos-r-casette'] if c == 'r-casette' else []), c + '.' + f)
        pr = s.get('presentazione', {})
        if pr.get('cena_titolo_testo'): pr['cena_titolo_testo'][1] = segnaposto(pr['cena_titolo_testo'][1], [c], c + '.cena')
    if s['tipo'] == 'luogo':
        sp(s.get('distanza_scritta'), [c] + [x for x in s['posizioni'][1:]], c + '.dr')
    if s['tipo'] == 'sentiero':
        s['parte_del_tipo']['tempo_in_moto_scritto'] = segnaposto(s['parte_del_tipo']['tempo_in_moto_scritto'], [c], c + '.m')
    if s['tipo'] == 'giro_in_moto':
        s['parte_del_tipo']['km_scritti'] = segnaposto(s['parte_del_tipo']['km_scritti'], [c], c + '.km')
        s['parte_del_tipo']['guida_scritta'] = segnaposto(s['parte_del_tipo']['guida_scritta'], [c], c + '.h')
for c, s in schede.items():
    if s.get('pranzo'): sp(s['pranzo']['testo'], s['pranzo']['dove_comprare'], c + '.pranzo'); sp(s['pranzo']['dopo'], [], c + '.pranzo_dopo')
    if s.get('sosta_pranzo'): sp(s['sosta_pranzo']['nota'], s['sosta_pranzo']['opzioni'], c + '.sosta_nota'); sp(s['sosta_pranzo']['testo'], s['sosta_pranzo']['opzioni'], c + '.sosta')
for code, g in giornate.items():
    if g.get('dove_comprare'): sp(g['dove_comprare'], ['r-branca'], code + '.dove_comprare')
    for i, m in enumerate(g.get('momenti', [])):
        refs = []
        for x in m['cosa']:
            if 'scheda' in x: refs.append(x['scheda'])
            if 'posizione' in x:
                pc = x['posizione']; refs.append(pc)
            if 'link' in x and re.match(r'#(giro|tk|pl|r)-', x['link']): refs.append(x['link'][1:])
        tx = m['testo']['it']
        if re.search(r'7 km,? (e )?9 minuti', tx): refs.append('pos-presta>pos-cast')
        if re.match(r'\d+ minuti di strada: a casa', tx): refs.append('pl-castelluccio')
        if 'Visso' in tx and 'Fine del cammino' in tx: refs.append('pos-front>pos-visso')
        if 'Campobonomo' in tx: refs.append('pos-fiastra>pos-r-casette')
        sp(m['testo'], refs, f'{code}#{i}'); sp(m['titolo'], refs, f'{code}#{i}.titolo')

class D(yaml.SafeDumper): pass
D.add_representer(OrderedDict, lambda d, o: d.represent_mapping('tag:yaml.org,2002:map', o.items()))
D.add_representer(str, lambda d, s: d.represent_scalar('tag:yaml.org,2002:str', s, style='|' if '\n' in s else None))
with open(OUT, 'w', encoding='utf-8') as f:
    f.write('# Base dati del viaggio di Walter e Manola nei Sibillini.\n# Formato: Giftrip, il modello logico (31 entità). Ogni dato compare una volta sola.\n# Il sito si genera da qui: tools/dati/genera.py. Non modificare i dati nell\'HTML.\n')
    yaml.dump(doc, f, Dumper=D, allow_unicode=True, sort_keys=False, width=200)
print('schede', len(schede), 'posizioni', len(posizioni), 'tratte', len(tratte), 'fatti', len(fatti), 'legami', len(legami), 'giornate', len(giornate))
print('numeri non collegati', len(LOG));json.dump(LOG, open('numeri_liberi.json','w'), ensure_ascii=False, indent=0)
print('contese', [(t['da'], t['a'], t['km'], t['minuti'], t['conteso']) for t in tratte if 'conteso' in t])
