# Correzioni alla base dati, una per una, con il motivo. Si applicano una volta sola alla
# versione 1 (estratta dal sito pubblicato) e restano scritte in registro_modifiche.
# Uso: python3 correzioni.py trip_v1.yaml trip.yaml
import sys, yaml, re
from collections import OrderedDict
class D(yaml.SafeDumper): pass  # stesso formato di scrittura di migra.py
D.add_representer(OrderedDict, lambda d, o: d.represent_mapping('tag:yaml.org,2002:map', o.items()))
D.add_representer(str, lambda d, s: d.represent_scalar('tag:yaml.org,2002:str', s, style='|' if '\n' in s else None))

doc = yaml.safe_load(open(sys.argv[1], encoding='utf-8'))
S, G = doc['schede'], doc['giornate']
REG = []

def reg(codice, cosa, perche, fonte='curatore'):
    REG.append(OrderedDict([('codice', codice), ('data', '2026-12-19'), ('cosa', cosa), ('perche', perche), ('fonte', fonte)]))

def T(x): return x['it'] if isinstance(x, dict) else x

def sost(obj, chiave, vecchio, nuovo, volte=1):
    """sostituzione su stringa esatta e contata, dentro obj[chiave] (testo per lingua o stringa)"""
    v = obj[chiave]; s = T(v); n = s.count(vecchio)
    assert n == volte, (chiave, vecchio, n)
    s = s.replace(vecchio, nuovo)
    if isinstance(v, dict): v['it'] = s
    else: obj[chiave] = s

def mom(g, i): return G[g]['momenti'][i]

# ---------- K1: un solo voto Google per ristorante, letto una volta, usato ovunque
for c, s in S.items():
    g = s.get('giudizio')
    if not g or 'fonti_lette' not in g: continue
    fl = g['fonti_lette']
    if any(f['sito'] == 'google' and 'voto' in f for f in fl):
        g['fonti_lette'] = [f for f in fl if not (f['sito'] == 'google' and 'valore_mostrato' in f)]
reg('K1', 'Un solo voto Google per ristorante: la scheda e «Dove mangiare» leggono lo stesso dato.',
    "Sienti'n può e Brancaleone avevano il voto in «Dove mangiare» (4,6 e 4,8) ma non nella scheda.")

# ---------- K2, K3, K4: i numeri scritti a mano diventano riferimenti alle tratte e alle schede
sost(mom('moto:1', 2), 'testo', 'Circa 2 h 30 di guida', 'Circa {{guida:giro-3}} di guida')
reg('K2', 'Giro n. 3 nella giornata Rafting: la guida è quella della scheda del giro (2 h 45), non 2 h 30.', 'Due numeri diversi per lo stesso giro.')
sost(mom('extra:2', 2), 'testo', 'Circa 50 minuti di strada', '{{minuti:pos-cast}} di strada')
sost(mom('lento:2', 3), 'testo', "Poi un'ora di strada fino a FonteAntica.", 'Poi {{minuti:pos-presta}} di strada fino a FonteAntica.')
sost(mom('lento:0', 1), 'testo', 'Otto minuti di moto.', '{{minuti:pos-eutizio}} di moto.')
sost(G['lento:0'], 'sottotitolo', "L'abbazia a 8 minuti", "L'abbazia a {{minuti:pos-eutizio}}")
reg('K3', 'Tempi di strada scritti a mano («circa 50 minuti», «un\'ora», «otto minuti») sostituiti dal riferimento alla tratta.', 'Ogni numero ha una sola fonte: le tratte.')
sost(mom('classico:3', 3), 'testo', 'Se è mercoledì Mamma Ida è chiusa', 'Se è {{chiuso:r-ida}} Mamma Ida è chiusa')
reg('K4', 'Il giorno di chiusura di Mamma Ida nella giornata del Monte Abuzzago viene dalla scheda.', 'Era scritto a mano.')
# la riga della distanza di Preci (testo con km1) diventa km0: «Preci 7 km», come il Castoro
txt = yaml.dump(doc['schede']['pl-eutizio'], allow_unicode=True)
assert txt.count('Preci {{km1:pos-preci}}') == 1
def giu(o):
    if isinstance(o, dict):
        for kk, vv in o.items():
            if isinstance(vv, str) and 'Preci {{km1:pos-preci}}' in vv: o[kk] = vv.replace('Preci {{km1:pos-preci}}', 'Preci {{km0:pos-preci}}')
            else: giu(vv)
    elif isinstance(o, list):
        for i, vv in enumerate(o):
            if isinstance(vv, str) and 'Preci {{km1:pos-preci}}' in vv: o[i] = vv.replace('Preci {{km1:pos-preci}}', 'Preci {{km0:pos-preci}}')
            else: giu(vv)
giu(doc['schede']['pl-eutizio'])
reg('K4b', 'Preci nella scheda di Sant\'Eutizio: «7 km» arrotondato come nelle cene al Castoro (prima «6,8 km»).',
    'Stesso paese, due numeri: il controllo l\'ha segnalato nel sito e nel PDF. I due valori restano nelle tratte (Preci 6,8 km, Il Castoro 7,0 km).')

# ---------- K5: «Dove mangerete» e «Da prenotare» si calcolano dalle giornate
for p in doc['proposte'].values(): p.pop('da_prenotare', None)
S['r-branca']['prenotare'] = False
reg('K5', "«Dove mangerete» e «Da prenotare» delle proposte non sono più liste scritte a mano: si calcolano dai pasti delle giornate, nell'ordine dei giorni. Brancaleone è una bottega: in «Dove mangerete» sì, da prenotare no.",
    'Brancaleone mancava nelle proposte 1, 2 e 4, Il Laghetto nella 2; i pallini di «Dove prenotare» non tornavano.')

# ---------- K6: dove comprare il pranzo al sacco, giornata per giornata
NORCIA = 'Al ritorno potete scendere per Norcia, la strada del giro n. 1 da Forca di Presta: fermatevi lì.'
for c in ['classico:2', 'cime:2', 'extra:3', 'lento:2', 'extra:5']:
    assert not G[c].get('dove_comprare'); G[c]['dove_comprare'] = {'it': NORCIA}
reg('K6', 'Nelle giornate a Castelluccio e Forca di Presta il promemoria non dice più «Oggi non passate da Norcia»: dice che rientrando potete scendere per Norcia.',
    'Era falso: il sito stesso, nel giro n. 1, scende da Forca di Presta a Norcia e poi a casa.')

# ---------- K7: piano B del Monte Bove, diverso dalla giornata del Lago di Pilato
m = mom('cime:3', 0)
m['testo'] = {'it': "Chiedete a FonteAntica se la zona della cabinovia è riaperta. Se non lo è, al posto del Bove fate il Monte Abuzzago, sopra Castelluccio: {{ore:tk-C}} di cammino, partenza da FonteAntica alle 8:30 con i bagagli, pranzo a Castelluccio e poi casa."}
m['cosa'] = [{'link': '#tk-3', 'testo': 'Avviso'}, {'link': '#tk-C', 'testo': 'Piano B'}]
G['cime:3']['per_domani']['x'] = ['🚧 Chiedete stasera a FonteAntica se la zona del cantiere della cabinovia è riaperta: se non lo è, domani fate il piano B, il Monte Abuzzago.']
sost(S['tk-3']['racconto'], 'attenzione', "Se la zona è chiusa, il piano B è il Monte Vettore, da Forca di Presta; se il Vettore l'avete già salito in questo viaggio, la Cima del Lago.",
     "Se la zona è chiusa, il piano B è il Monte Abuzzago, sopra Castelluccio: corto, e si fa anche il giorno della partenza.")
reg('K7', 'Piano B del Monte Bove: il Monte Abuzzago (sentiero corto da Castelluccio), al posto del Vettore o della Cima del Lago.',
    'Nella proposta 2 il giorno prima è il Lago di Pilato con la cresta: il piano B ripeteva la stessa montagna. Il testo aveva tre condizioni annidate.')

# ---------- K8: un nome solo per ogni giro in moto (quello della scheda)
NOMEGIRO = {'giro-1': 'giro n. 1, anello dei Piani', 'giro-3': 'giro n. 3, Forca Canapine e Arquata', 'giro-2': 'giro n. 2, Fiastra e Sassotetto', 'giro-4': 'giro n. 4, il versante marchigiano'}
for c, g in G.items():
    for mm in g.get('momenti', []):
        t = T(mm['titolo'])
        for gk, v in NOMEGIRO.items():
            if v in t: sost(mm, 'titolo', v, '{{giro:' + gk + '}}')
reg('K8', 'I giri in moto nei momenti delle giornate si chiamano come nella loro scheda («giro n. 3, Forca Canapine, Arquata e Forca di Presta»).',
    'Lo stesso giro aveva tre nomi nella stessa giornata.')

# ---------- K9: il periodo giusto e quello da evitare, scheda per scheda
NEVE = 'da novembre ad aprile, per la neve sulle strade in quota'
def per(c, **kw): S[c]['periodi'] = OrderedDict(kw)
for c in ['giro-1', 'giro-2', 'giro-3', 'giro-4']: per(c, giusto_scritto='da maggio a ottobre', no_scritto=NEVE)
per('pl-castelluccio', adatti=['fioritura'], no_scritto=NEVE)
per('pl-presta', giusto_scritto='da maggio a ottobre', no_scritto=NEVE)
for c in ['pl-norcia', 'pl-roccaporena', 'pl-visso', 'pl-eutizio', 'pl-fiastra']: per(c, giusto_scritto="tutto l'anno")
for c in ['tk-1', 'tk-2', 'tk-3', 'tk-4']: per(c, giusto_scritto='da giugno a settembre', no=['primavera', 'inverno'])
for c in ['tk-A', 'tk-B', 'tk-C']: per(c, giusto_scritto='da giugno a settembre', no_scritto=NEVE)
reg('K9', "Il periodo giusto è scritto nella base dati per ogni giro, luogo e sentiero, con la stessa regola per lo stesso tipo: giri e luoghi in quota no da novembre ad aprile (neve sulle strade), borghi di valle tutto l'anno, sentieri da giugno a settembre.",
    'Norcia e Cascia avevano «aprile e maggio · da novembre a marzo», il giro 2 solo l\'autunno, Forca di Presta e Sant\'Eutizio niente, i sentieri corti «no da novembre a marzo» mentre le loro strade sono chiuse fino ad aprile.')

# ---------- K13: i bagagli sulla moto durante il cammino del Bove
sost(mom('cime:3', 1), 'testo', '{{km0:pos-front}}, {{minuti:pos-front}} da FonteAntica.',
     '{{km0:pos-front}}, {{minuti:pos-front}} da FonteAntica. I bagagli restano sulla moto per tutto il cammino: chiudeteli nelle borse e non lasciate niente a vista.')
reg('K13', 'Giorno del Monte Bove con i bagagli: avviso di chiuderli nelle borse della moto.', 'Restano sulla moto quasi 7 ore al parcheggio di Frontignano.')


# ---------- V: verifica sulle fonti, 19/12/2026 sera, Google Maps dal browser del PC di Claudio (in auto, «parti ora»)
# Regola: i km si confrontano al decimo; i minuti cambiano di 1–2 con il traffico del momento, quindi il valore resta se la differenza è al massimo 2 minuti.
OGGI = '2026-12-19'
LETTE = {  # (da, a): (km letti, minuti letti, nota)
 ('pos-casa','pos-r-castoro'): (7.0, 11, ''), ('pos-casa','pos-r-guaita'): (5.0, 8, ''), ('pos-casa','pos-r-granaro'): (12.4, 20, ''),
 ('pos-casa','pos-r-sienti'): (12.2, 19, ''), ('pos-casa','pos-r-ida'): (40.4, 53, ''), ('pos-casa','pos-r-taverna'): (40.4, 54, 'Google: «percorso migliore per il traffico»'),
 ('pos-casa','pos-cast'): (40.2, 53, ''), ('pos-casa','pos-presta'): (45.4, 60, ''), ('pos-casa','pos-eutizio'): (4.9, 8, ''),
 ('pos-casa','pos-preci'): (6.6, 10, ''), ('pos-casa','pos-pl-roccaporena'): (34.0, 45, ''), ('pos-casa','pos-visso'): (16.4, 23, ''),
 ('pos-casa','pos-fiastra'): (42.9, 60, 'percorso più veloce, per Macereto (SP66); passando da Visso 56,2 km e 1 h 10'),
 ('pos-casa','pos-front'): (31.2, 43, ''), ('pos-casa','pos-gaia'): (18.3, 24, ''), ('pos-presta','pos-cast'): (7.0, 9, ''),
 ('pos-front','pos-visso'): (15.3, 20, ''), ('pos-fiastra','pos-r-casette'): (6.9, 11, 'dal punto «Lago di Fiastra» di Google, non dalla diga'),
 ('pos-casa','pos-norcia'): (12.6, 21, 'fino a Piazza San Benedetto'),
 ('pos-casa','pos-r-branca'): (12.3, 19, ''), ('pos-casa','pos-r-massari'): (13.4, 20, ''), ('pos-casa','pos-r-mastropeppe'): (12.3, 19, ''),
}
cambiate = []
for t in doc['tratte']:
    k = (t['da'], t['a'])
    if k not in LETTE:
        t['verifica'] = OrderedDict([('fonte', 'google-maps'), ('letto_il', None), ('stato', 'da_riverificare'), ('nota', 'non ancora riletta il 19/12/2026')]); continue
    km, mi, nota = LETTE[k]
    old = (t.get('km'), t.get('minuti'))
    if t.get('km') is None or abs(t['km'] - km) >= 0.1 or t.get('minuti') is None or abs(t['minuti'] - mi) > 2:
        cambiate.append(f"{k[0]}→{k[1]}: {old[0]} km {old[1]} min → {km} km {mi} min"); t['km'], t['minuti'] = km, mi
    t['verifica'] = OrderedDict([('fonte', 'google-maps'), ('letto_il', OGGI), ('stato', 'verificato'), ('letto', OrderedDict([('km', km), ('minuti', mi)])), ('nota', nota or 'in auto, partenza «ora»')])
    t.pop('conteso', None)
reg('V1', 'Tratte rilette su Google Maps il 19/12/2026: ' + str(len(LETTE)) + ' su ' + str(len(doc['tratte'])) + '. Cambiate: ' + ('; '.join(cambiate) or 'nessuna') + '.',
    'Verifica dato per dato chiesta da Claudio. Le altre tratte restano «da riverificare».', 'google-maps')
# il tempo per Visso dopo il Bove era 15 minuti: Google ne dà 20
# le Casette: la distanza «dalla diga» non si può verificare (Google non ha il punto della diga): si scrive il tempo dal lago
sost(mom('moto:2', 2), 'testo', 'a circa {{km0:pos-fiastra>pos-r-casette}} dalla diga.', 'a {{minuti:pos-fiastra>pos-r-casette}} dal lago.')
sost(S['r-casette'], 'dove_e_quando', 'a circa {{km0:pos-fiastra>pos-r-casette}} dalla diga del Lago di Fiastra.', 'a {{minuti:pos-fiastra>pos-r-casette}} dal Lago di Fiastra.')
reg('V2', 'Le Casette: «a 11 minuti dal lago» invece di «a circa 3 km dalla diga».', 'I 3 km dalla diga non si possono verificare: Google non ha il punto della diga.', 'google-maps')
GIU = {  # voti Google riletti
 'r-guaita': ('4,7', '404'), 'r-castoro': ('4,6', '3.056'), 'r-granaro': ('4,5', '1.929'), 'r-sienti': ('4,6', '1.288'), 'r-ida': ('4,7', '533'),
 'r-taverna': ('4,6', '972'), 'r-branca': ('4,8', '522'), 'r-casette': ('4,6', '2.224'), 'r-tipico': ('4,6', '1.276'), 'r-filanda': ('4,6', '757'),
 'r-tavernetta': ('4,6', '587'), 'r-laghetto': ('4,6', '574'), 'r-massari': ('4,6', '646'), 'r-mastropeppe': ('4,6', '1.425')}
gc = []
for c, (v, n) in GIU.items():
    fl = S[c]['giudizio']['fonti_lette']
    g = [f for f in fl if f['sito'] == 'google']
    if 'voto' in g[0]:
        if (g[0]['voto'], g[0]['recensioni']) != (v, n): gc.append(f"{c}: {g[0]['voto']} ({g[0]['recensioni']}) → {v} ({n})")
        g[0]['voto'], g[0]['recensioni'] = v, n
    else:
        if g[0]['valore_mostrato'] != f'{v} ({n})': gc.append(f"{c}: {g[0]['valore_mostrato']} → {v} ({n})")
        g[0]['valore_mostrato'] = f'{v} ({n})'
    g[0]['letta_il'] = OGGI
    for f in fl:
        if f['sito'] == 'google' and f is not g[0]: f['letta_il'] = OGGI
reg('V3', 'Voti Google dei 14 ristoranti riletti il 19/12/2026. Cambiati: ' + ('; '.join(gc) or 'nessuno') + '. TripAdvisor non riletto.', 'Verifica dato per dato.', 'google-maps')
for f in doc['fatti_nel_tempo']:
    f['verifica'] = OrderedDict([('fonte', 'google-maps'), ('letto_il', OGGI), ('stato', 'verificato'), ('nota', 'orari di Google: la settimana di Natale può fare eccezione')])
reg('V4', 'Giorni di chiusura (Castoro giovedì, Sienti\'n può e Mamma Ida mercoledì, Tipico mercoledì, Filanda lunedì) confermati sugli orari di Google. Guaita, Granaro, Brancaleone: aperti tutti i giorni, confermato. Il Laghetto: oggi Google dice chiuso il mercoledì; il sito già dice che il giorno cambia con la stagione e di chiamare prima, quindi resta così.', 'Verifica dato per dato.', 'google-maps')
for c, n in [('r-ida', "Ristobar L'Altopiano"), ('r-tavernetta', 'La Locanda della Sventola di Pacifici Antonio')]:
    S[c]['nome_su_google'] = n
    d = S[c]['dove_e_quando']; d['it'] = d['it'].rstrip() + f' Su Google Maps lo trovate come «{n}».'
reg('V5', "Mamma Ida e La Tavernetta su Google Maps compaiono con un altro nome («Ristobar L'Altopiano», «La Locanda della Sventola»), con il nostro nome sotto: è scritto nella base dati e nella scheda, così chi apre «Portami lì» non si spaventa.", 'Trovato verificando.', 'google-maps')
# ---------- V6: voti dei luoghi e delle tappe dei giri, riletti su Google Maps (19/12/2026 sera)
for c in ['pl-castelluccio', 'pl-presta', 'pl-eutizio', 'pl-roccaporena', 'pl-fiastra']:
    for f in S[c]['giudizio']['fonti_lette']:
        if f['sito'] == 'google': f['letta_il'] = OGGI
reg('V6', 'Voti Google dei luoghi riletti: Piani di Castelluccio 4,9 (367), Forca di Presta 4,8 (451), Sant\'Eutizio 4,4 (71, Google la segna «temporaneamente chiusa», il sito dice già che è in restauro), Scoglio di Santa Rita 4,8 (632), Lago di Fiastra 4,7 (2.222). Tappe dei giri: Piani di Ragnolo 4,8 (166), Cascatelle di Sarnano 4,4 (1.269), Monte Vettore 4,8 (306). Tutti uguali al sito.', 'Verifica dato per dato.', 'google-maps')
# ---------- V7: Forca di Presta, il link porta alla scheda giusta
P = doc['posizioni']
assert P['pos-pl-presta']['google_place_id'] == 'ChIJ2xEE9PIRLhMRjYNAJum2EaM'
del P['pos-pl-presta']['google_place_id']
P['pos-pl-presta']['cerca'] = 'Forca di Presta, 63096 Arquata del Tronto'
n = 0
for g in ['giro-1', 'giro-3']:
    for x in S[g]['parte_del_tipo']['soste']:
        if x['nome'] == 'Forca di Presta': x['cerca'] = 'Forca di Presta, 63096 Arquata del Tronto'; n += 1
assert n == 2, n
reg('V7', "Forca di Presta: «Foto e recensioni» e le tappe dei giri 1 e 3 ora aprono la scheda Google del valico (4,8 con 451 recensioni, quella che il sito cita), cercata con «Forca di Presta, 63096 Arquata del Tronto».", "Il link del luogo apriva un'altra scheda Google («Park», 231 recensioni) e la ricerca «Forca di Presta» da sola, dal PC di Claudio, dava «nessun risultato».", 'google-maps')
# ---------- V8: i giri in moto misurati su Google Maps sui punti del loro GPX (19/12/2026 sera)
def gl(pts): return 'https://www.google.com/maps/dir/?api=1&origin=42.854526,13.098045&destination=42.854526,13.098045&waypoints=' + '%7C'.join(pts) + '&travelmode=driving'
GIRI = {  # punti intermedi del GPX, km e minuti letti con quei punti
 'giro-1': (['42.9318,13.0883', '42.8935,13.1543', '42.8572,13.1798', '42.8285,13.2063', '42.7905,13.2655', '42.8285,13.2063', '42.7925,13.0935'], 108.0, 151),
 'giro-2': (['42.9318,13.0883', '43.0405,13.1545', '42.993,13.2263', '43.0094,13.2553', '43.0349,13.2998', '43.1386,13.2258', '43.0419,13.0466', '42.9318,13.0883'], 150.0, 190),
 'giro-3': (['42.7925,13.0935', '42.7705,13.182', '42.7728,13.2961', '42.8008,13.274', '42.7905,13.2655', '42.8285,13.2063', '42.7925,13.0935'], 134.0, 185),
 'giro-4': (['42.8285,13.2063', '42.7905,13.2655', '42.8413,13.3326', '42.8987,13.3307', '42.9432,13.3451', '42.98,13.3559', '43.0357,13.2984', '42.9318,13.0883'], 179.0, 229),
}
gch = []
for c, (pts, km, mi) in GIRI.items():
    pc = S[c]['per_chi']; old = (pc['km'], pc['minuti_di_guida'])
    if abs(pc['km'] - km) >= 0.1 or abs(pc['minuti_di_guida'] - mi) > 2:
        gch.append(f"{c}: {old[0]:g} km {old[1]} min → {km:g} km {mi} min"); pc['km'], pc['minuti_di_guida'] = km, mi
    S[c]['parte_del_tipo']['link_mappa'] = gl(pts)
    S[c]['verifica'] = OrderedDict([('livello', 1), ('fonte', 'google-maps'), ('letto_il', OGGI), ('stato', 'verificato'), ('nota', 'km e guida letti su Google Maps con i punti del GPX, «parti ora»')])
reg('V8', 'Giri in moto rimisurati su Google Maps con gli stessi punti dei file GPX, e il link «Mappa» ora usa quei punti. Cambiati: ' + '; '.join(gch) + '. Il giro 2 era giusto (150 km, 3 h 10).',
    "I km del sito erano stati misurati su un percorso più corto di quello del GPX e della mappa disegnata: il giro 1 nel GPX torna da Castelluccio e scende a Norcia attraverso il Pian Grande (il link del sito invece scendeva da Arquata), il giro 3 nel GPX rientra da Norcia (il link da Visso). Chi seguiva il GPX faceva 7 e 13 km in più di quelli scritti. Il giro 4 era 175 km, Google ne dà 179.", 'google-maps')
sost(mom('moto:1', 2), 'testo', 'Castelluccio e rientro a FonteAntica. Circa {{guida:giro-3}} di guida: a casa verso le 18:30.', 'Castelluccio, poi giù per il Pian Grande fino a Norcia e a casa. Da Norcia fino a casa sono 121 km, circa 2 h 45 di guida: a casa verso le 18:30.')
sost(S['giro-3']['parte_del_tipo'], 'percorso', 'Castelluccio → FonteAntica', 'Castelluccio → Norcia → FonteAntica')
sost(S['giro-1']['parte_del_tipo'], 'percorso', 'Forca di Presta → Norcia', 'Forca di Presta → Pian Grande → Norcia')
sost(mom('extra:2', 0), 'testo', 'fino a Castelluccio sono 82 km, circa due ore di guida.', 'fino a Castelluccio sono 92 km, poco più di due ore di guida.')
reg('V9', "Giornata «Più curve», giro 3 dal pomeriggio: «da Norcia sono 121 km, circa 2 h 45» (prima diceva il tempo del giro intero da FonteAntica). Giornata «Giro in moto n. 3»: fino a Castelluccio 92 km, non 82. Percorsi scritti dei giri 1 e 3 come il GPX: il giro 1 torna da Forca di Presta attraverso il Pian Grande, il giro 3 rientra da Norcia.", 'Misurati su Google Maps con i punti del GPX, 19/12/2026.', 'google-maps')
# ---------- V10: dati dei sentieri riletti su Komoot (19/12/2026 sera)
for c in ['tk-1', 'tk-2', 'tk-3', 'tk-4', 'tk-A', 'tk-B', 'tk-C']:
    for f in S[c]['giudizio']['fonti_lette']:
        if f['sito'] == 'komoot': f['letta_il'] = OGGI
f4 = S['tk-4']['giudizio']['fonti_lette'][0]
assert (f4['voti'], f4['escursionisti']) == ('97 voti', '783 escursionisti')
f4['voti'], f4['escursionisti'] = '98 voti', '785 escursionisti'
pro = S['tk-4']['racconto']['pro']; n = 0
for x in pro:
    if x['it'] == '97 voti, media 4,7': x['it'] = '98 voti, media 4,7'; n += 1
assert n == 1
reg('V10', "Sentieri riletti su Komoot: km, ore, dislivello, voto e numero di voti dei 7 sentieri uguali al sito (le ore di Komoot cambiano di 1-2 minuti: Vettore 4 h 19, Bove 5 h 49, Cima del Lago 4 h 13, Pian Grande 3 h 28, Abuzzago 2 h 36; restano come scritte). Cima del Lago: 98 voti e 785 escursionisti, non 97 e 783.", 'Verifica dato per dato.', 'komoot')
# ---------- V11: autori e licenze delle foto, riletti su Wikimedia Commons (19/12/2026 notte)
reg('V11', "Autore e licenza delle 33 foto riletti sulle pagine di Wikimedia Commons: tutti uguali al sito. Fonti delle 4 foto dei piatti che non avevano il link: File:Tartuf.JPG (Sl-Ziga, pubblico dominio), File:Strangozzi_ragu.JPG (Cantalamessa, pubblico dominio), File:Lentils_soup_with_strangozzi.jpg (Umbria Lovers, CC BY-SA 2.0), File:Prosciutto_di_Norcia_IGP_in_stagionatura.jpg o File:Marchiatura_del_Prosciutto_di_Norcia_IGP.jpeg (Emanuele Persiani, CC BY-SA 2.0: stesso autore e licenza, il file esatto non l'ho confrontato).", 'Verifica dato per dato.', 'wikimedia-commons')

# ---------- V12: dai 350 test d'uso (19/12/2026 notte)
# un nome solo per ogni giornata: il compositore, la pagina del viaggio e «Per domani» usano il titolo delle proposte e del PDF
nt = 0
for c, g in G.items():
    o = g.get('compositore')
    if o and 'etichetta' in o and T(o['etichetta']) != T(g['titolo']):
        o['etichetta'] = OrderedDict([('it', T(g['titolo']))]); nt += 1
assert nt == 17, nt
reg('V12', "Un nome solo per ogni giornata: il compositore, la pagina del viaggio, «Per domani» e il calendario usano il titolo delle proposte e del PDF (es. «Rafting e Norcia», non «Rafting, tagliere da Brancaleone e Norcia a piedi»). Il sottotitolo distingue le giornate con lo stesso titolo.", "Test d'uso: «Per domani» annunciava un titolo e il giorno dopo se ne apriva un altro; nel compositore titolo e sottotitolo dicevano quasi la stessa cosa.")
def tratta(da, a):
    x = [t for t in doc['tratte'] if (t['da'], t['a']) == (da, a)]; assert len(x) == 1, (da, a); return x[0]
tn = tratta('pos-casa', 'pos-norcia'); assert (tn['km'], tn['minuti']) == (12.6, 21)
tn['km'], tn['minuti'] = 12.4, 19
tn['verifica']['letto'] = OrderedDict([('km', 12.4), ('minuti', 19)])
tn['verifica']['nota'] = "il centro, misurato fino al Granaro del Monte (12,4 km, 19-20 minuti); fino a Piazza San Benedetto Google dà 12,6 km e 21 minuti. Per Norcia si usa un numero solo, quello del centro, come la mappa e i ristoranti"
tg = tratta('pos-casa', 'pos-gaia'); assert (tg['km'], tg['minuti']) == (18.3, 24)
tg['minuti'] = 25
tg['verifica']['nota'] = 'Google il 19/12/2026: 18,3 km e 24 minuti; i minuti restano 25 (differenza entro 2 minuti, come la mappa e la scheda del regalo)'
reg('V12b', "Norcia: un numero solo, 12 km e 19 minuti (il centro, come la mappa di «Dove siete», la tabella e i ristoranti), invece di 13 km e 21 minuti fino a Piazza San Benedetto. Gaia Rafting: 25 minuti come la mappa (Google 24).", "Test d'uso: Norcia aveva 13 km · 21 min nelle schede e 12 km · 19 min in «Dove siete», nella mappa e nei ristoranti. Errore mio del giro V1: avevo cambiato anche i minuti dentro la tolleranza di 2.", 'google-maps')
sost(S['giro-2']['parte_del_tipo'], 'km_scritti', '≈ {{kmgiro:giro-2}}', '{{kmgiro:giro-2}}')
sost(S['giro-2']['sosta_pranzo'], 'testo', 'È la sosta del programma «Più curve, meno scarponi».', 'È la sosta della Proposta 3 · In sella.')
sost(S['giro-3']['sosta_pranzo'], 'testo', 'come nel programma «Più curve»', 'come nella Proposta 3 · In sella')
assert mom('lento:2', 2)['orario'] == '13:30'; mom('lento:2', 2)['orario'] = '13:45'
reg('V12c', "Giro 2: 150 km senza «≈» (misurato sul GPX come gli altri). Le schede dei giri 2 e 3 chiamano la proposta «Proposta 3 · In sella», come il resto del sito. Pranzo da Mamma Ida nella Proposta 4: alle 13:45, come dice il testo («prenotate per le 13:45»).", "Test d'uso: nomi delle proposte diversi e orario del pranzo diverso dal testo.")

tc = tratta('pos-casa', 'pos-r-castoro'); assert (tc['km'], tc['minuti']) == (7.0, 11)
tc['minuti'] = 10
tc['verifica']['nota'] = 'Google il 19/12/2026: 7,0 km e 11 minuti; si scrive 10 come Preci (stesso paese, differenza entro 2 minuti), così il PDF e il sito non danno due tempi per Preci'
reg('V12d', "Il Castoro: 10 minuti da casa, come Preci (Google dà 11: entro la tolleranza).", "Controllore, giro 3: nel PDF «Preci · 7 km · 11 min» (A tavola) e «Preci 7 km · 10 min» (Luoghi) sembravano un errore.", 'google-maps')
# ---------- V13: le iconcine accanto ai titoli delle giornate si calcolano da qui, non si scrivono a mano
GEN = {'pl-norcia': 'borgo', 'pl-castelluccio': 'borgo', 'pl-eutizio': 'borgo', 'pl-roccaporena': 'borgo', 'pl-visso': 'borgo',
       'pl-presta': 'natura', 'pl-fiastra': 'natura', 'giro-1': 'natura', 'giro-2': 'natura', 'giro-3': 'natura', 'giro-4': 'borgo'}
for c, g in GEN.items(): assert 'genere' not in S[c]; S[c]['genere'] = g
for c, g in G.items():
    if 'compositore' in g: g['compositore'].pop('icona')
for c, i, t in [('lento:2', 3, 'In moto: la foto col Vettore'), ('extra:1', 2, 'Forca di Presta e la discesa su Norcia')]:
    m = mom(c, i); assert T(m['titolo']) == t and m['cosa'] == [{'posizione': 'pos-presta'}]
    m['cosa'].append(OrderedDict([('link', '#pl-presta'), ('testo', 'La storia')]))
def _nat(o):  # i rimandi ai luoghi di natura scritti con 🏛️ nei periodi: ora 🌿
    n = 0
    if isinstance(o, dict):
        if o.get('a') in ('#pl-presta', '#pl-fiastra') and str(o.get('testo', '')).startswith('🏛️ '): o['testo'] = '🌿 ' + o['testo'][len('🏛️ '):]; n += 1
        for v in o.values(): n += _nat(v)
    elif isinstance(o, list):
        for v in o: n += _nat(v)
    return n
assert _nat(doc['periodi']) == 1
doc['presentazione']['icone_giornata'] = OrderedDict([
    ('regola', "Una giornata ha l'icona se un suo momento rimanda a: un giro in moto (🏍️, più 🌿 o 🏛️ secondo il genere del giro), un sentiero (🥾), il rafting (🛶), un luogo di genere natura (🌿) o borgo (🏛️). I ristoranti non hanno icona: ci sono in tutte le giornate."),
    ('ordine', [OrderedDict([('icona', '🏍️'), ('nome', 'giro in moto')]), OrderedDict([('icona', '🥾'), ('nome', 'a piedi')]), OrderedDict([('icona', '🛶'), ('nome', 'rafting')]),
                OrderedDict([('icona', '🌿'), ('nome', 'sosta nella natura')]), OrderedDict([('icona', '🏛️'), ('nome', 'borgo da visitare')])])])
REG.append(OrderedDict([('codice', 'V13'), ('data', '2026-12-20'), ('cosa', "Iconcine accanto ai titoli delle giornate, calcolate dai momenti: 🏍️ giro in moto, 🥾 a piedi, 🛶 rafting, 🌿 sosta nella natura, 🏛️ borgo da visitare. I luoghi e i giri hanno un genere (natura o borgo); l'icona scritta a mano nel compositore non c'è più; Forca di Presta e il Lago di Fiastra hanno 🌿 invece di 🏛️ anche nelle schede e in «Quando andare». Forca di Presta: «La storia» anche nelle due giornate che ci si fermano (Proposta 4 giorno 3, giro in moto n. 1)."),
    ('perche', "Richiesta di Claudio del 20/12, versione B (senza 🍝, che sarebbe in tutte le 22 giornate). Le icone erano scritte a mano in due posti diversi e non coincidevano."), ('fonte', 'curatore')]))
# ---------- V14: giro 3, la sosta pranzo divisa per ora di partenza, con tutti i ristoranti delle due giornate
sp = S['giro-3']['sosta_pranzo']; assert sp['opzioni'] == ['r-ida', 'r-sienti']
ch = {f['di']: f['valore']['chiuso'] for f in doc['fatti_nel_tempo'] if f['forma'] == 'ricorrenza_settimanale'}; assert ch['r-ida'] == ch['r-sienti']
sp['testo'] = {'it': 'Dipende da quando partite.'}
sp['opzioni'] = [OrderedDict([('quando', {'it': "Se partite la mattina, come nella giornata in più «Giro in moto n. 3»: a Castelluccio, nell'ultima parte del giro, dopo Forca di Presta."}), ('ristoranti', ['r-ida', 'r-taverna'])]),
                 OrderedDict([('quando', {'it': 'Se partite dopo pranzo, come nella Proposta 3 · In sella, giorno 2: prima di partire, a Norcia, sul corso.'}), ('ristoranti', ['r-sienti'])])]
sp['nota'] = {'it': "Mamma Ida è aperta solo a pranzo. Il {{chiuso:r-ida}} sono chiusi sia Mamma Ida sia Sienti'n può: la mattina c'è la Taverna Castelluccio (fuori stagione chiamate prima), a Norcia il tagliere da Brancaleone."}
REG.append(OrderedDict([('codice', 'V14'), ('data', '2026-12-20'), ('cosa', "Giro in moto n. 3, sosta pranzo: due gruppi, «se partite la mattina» (Castelluccio: Mamma Ida o la Taverna, come la giornata in più) e «se partite dopo pranzo» (Norcia: Sienti'n può, come la Proposta 3). Prima Mamma Ida e Sienti'n può sembravano alternative e la Taverna mancava."),
    ('perche', "Claudio, 20/12: la scheda del giro proponeva Sienti'n può, la giornata la Taverna Castelluccio. Il ragionamento era giusto ma non si leggeva."), ('fonte', 'curatore')]))
# ---------- V15: il codice del rafting non sta più in chiaro (né nel sito né qui): è nel file cifrato dei voucher
assert doc['voucher']['v-gaia']['codice'] == '[codice]'
doc['voucher']['v-gaia']['codice'] = 'nel file cifrato voucher.bin (si apre con la password di Claudio)'
n = 0
def _cod(o):
    global n
    if isinstance(o, dict):
        for k, v in o.items():
            if isinstance(v, str) and 'codice [codice], ' in v: o[k] = v.replace('codice [codice], ', 'codice, '); n += 1
            else: _cod(v)
    elif isinstance(o, list):
        for v in o: _cod(v)
_cod(doc); assert n == 1, n
REG.append(OrderedDict([('codice', 'V15'), ('data', '2026-12-20'), ('cosa', "Il codice del rafting e i PDF dei voucher non sono più in chiaro: un solo pannello «🔒 I vostri due voucher» li apre con la password (file cifrato voucher.bin, AES-GCM con chiave PBKDF2). Nei testi: «il codice del voucher»."),
    ('perche', "Claudio, 20/12: chiunque avesse il link vedeva il codice e scaricava i voucher. Il repository è pubblico: codice e PDF restano nella cronologia git."), ('fonte', 'curatore')]))
# ---------- tecnico: l'elenco delle giornate che passano da Norcia è un'espressione regolare nel sito; nella base dati si scrive come {'@re': ...}
doc['presentazione']['per_domani']['norcia'] = {'@re': '^(classico:[01]|cime:1|lento:1|extra:[124]|moto:[12])$'}
reg('T1', "Il blocco «per domani» del sito ha un'espressione regolare (giornate che passano da Norcia): ora è nella base dati e la prova di identità la confronta.", "Nella versione 1 si era persa: la prova di identità la vedeva come oggetto vuoto. Errore mio, trovato scrivendo il sito dalla base dati.")
# ---------- V16: il pomeriggio dopo il pranzo a Castelluccio, nelle due giornate che salivano da Forca di Presta e poi passavano direttamente alla cena
for g in ('classico:2', 'extra:3'):
    mm = G[g]['momenti']; assert [m['orario'] for m in mm] == ['7:00', '8:00', '13:15' if g == 'extra:3' else '13:20', '13:45', '20:00'], g
    mm.insert(4, OrderedDict([('orario', '15:00'), ('titolo', {'it': 'Di nuovo in moto: a casa, sauna e vasca calda'}),
        ('testo', {'it': "Da Castelluccio a FonteAntica sono {{km0:pos-cast}}, {{minuti:pos-cast}}: a casa verso le 16. Il resto del pomeriggio è riposo, dopo la salita ve lo siete meritato. La sauna si paga a parte: chiedete prezzo e orari quando prenotate."}),
        ('cosa', [OrderedDict([('posizione', 'pos-casa')])])]))
REG.append(OrderedDict([('codice', 'V16'), ('data', '2026-12-21'), ('cosa', "Monte Vettore (Proposta 1, giorno 3) e Cima del Lago (giornata in più): dopo il pranzo a Castelluccio c'è il momento delle 15:00, «Di nuovo in moto: a casa, sauna e vasca calda», con la strada Castelluccio-FonteAntica (tratta verificata, 40 km, 52 minuti)."),
    ('perche', "Claudio, 21/12: «Il pomeriggio non è chiaro qual è la proposta del giorno»: dopo il pranzo si passava direttamente alla cena."), ('fonte', 'curatore')]))
# ---------- V17: la sosta a Forca di Presta nel giro in moto n. 1 in giornata: da dove si parte e cosa si fa
m = G['extra:1']['momenti'][2]; assert T(m['titolo']) == 'Forca di Presta e la discesa su Norcia'
m['titolo'] = {'it': 'Di nuovo in moto: sosta a Forca di Presta'}
sost(m, 'testo', '{{km0:pos-presta>pos-cast}}, {{minuti:pos-presta>pos-cast}}, fino al valico sotto il Vettore, poi giù verso Norcia e casa',
     'Da Castelluccio al valico sotto il Vettore sono {{km0:pos-presta>pos-cast}} e {{minuti:pos-presta>pos-cast}} di moto: fermatevi per la foto con la moto e il Vettore dietro. Poi giù verso Norcia e casa')
REG.append(OrderedDict([('codice', 'V17'), ('data', '2026-12-21'), ('cosa', "Giro in moto n. 1 in giornata, 14:30: «Di nuovo in moto: sosta a Forca di Presta», con il punto di partenza scritto (da Castelluccio, 7 km e 9 minuti) e cosa si fa (la foto con il Vettore dietro)."),
    ('perche', "Claudio, 21/12: «7 km 9 minuti, quindi è moto, no? Lo deduco»: non era scritto da dove si partiva né se era una sosta o un cammino, e la scheda dice «Da FonteAntica: 45 km»."), ('fonte', 'curatore')]))
# ---------- V18: il mezzo di ogni momento (moto, sentiero, a piedi in paese, rafting), scritto momento per momento; pasti e riposo non ce l'hanno
MZ = {'classico:0': 'MM--', 'classico:1': 'R-P-', 'classico:2': 'MSM-M-', 'classico:3': '-MS-',
      'cime:0': 'MM-', 'cime:1': 'R-P-', 'cime:2': 'MS-M-', 'cime:3': '-MSM',
      'moto:0': 'MM-', 'moto:1': 'R-M-', 'moto:2': 'MM--', 'moto:3': 'MPM-',
      'lento:0': 'MM-', 'lento:1': 'R-P-', 'lento:2': 'MS-M-', 'lento:3': '-M-',
      'extra:0': 'M-M-', 'extra:1': 'M-M--', 'extra:2': 'M-M-', 'extra:3': 'MSM-M-', 'extra:4': 'MSM-P-', 'extra:5': 'MMSM-'}
assert set(MZ) == {c for c in G if 'momenti' in G[c]}, set(MZ) ^ {c for c in G if 'momenti' in G[c]}
NOMI = {'M': 'moto', 'S': 'sentiero', 'P': 'paese', 'R': 'rafting'}
for g, cod in MZ.items():
    mm = G[g]['momenti']; assert len(mm) == len(cod), (g, len(mm), cod)
    for m, c in zip(mm, cod):
        if c == '-': continue
        tt = T(m['titolo'])
        if c == 'S': assert tt.startswith('A piedi: '), (g, tt)
        if c == 'R': assert 'Rafting' in tt, (g, tt)
        if c == 'P': assert any(x in tt for x in ('Norcia', 'Scoglio')), (g, tt)
        if c == 'M': assert any(x in tt for x in ('In moto', 'in moto', 'Arrivo', 'Rientro', 'rientro', 'Sosta', 'Basilica', 'Abbazia')), (g, tt)
        nm = OrderedDict()
        for k, v in m.items():
            nm[k] = v
            if k == 'orario': nm['mezzo'] = NOMI[c]
        m.clear(); m.update(nm)
REG.append(OrderedDict([('codice', 'V18'), ('data', '2026-12-21'), ('cosa', "Ogni momento dice come vi muovete: 🏍️ in moto, 🥾 trekking (sentiero), 🚶 a piedi (in paese), 🛶 rafting. Il sito lo mostra sotto l'orario. Pasti, riposo e avvisi non hanno il mezzo."),
    ('perche', "Claudio, 21/12: «Mettiamo l'icona della moto dove serve, del trekking pure»: alle 14:30 del giro n. 1 non si capiva se si era in moto o a piedi."), ('fonte', 'curatore')]))
# ---------- V19: i luoghi rimandano a tutti i giri in moto che ci passano (dal percorso scritto nella scheda del giro)
AGG = {'pl-presta': ['giro-1'], 'pl-norcia': ['giro-1', 'giro-3'], 'pl-visso': ['giro-4'], 'pl-castelluccio': ['giro-3']}
for pl, gg in AGG.items():
    cs = S[pl]['collegamenti_scritti']; nome = T(S[pl]['nome']).split(' e il ')[0]
    for g in gg:
        assert nome in S[g]['per_chi']['percorso'] if 'percorso' in S[g].get('per_chi', {}) else nome in str(S[g]), (pl, g)
        assert not any(x['a'] == '#' + g for x in cs), (pl, g)
        n = S[g]['parte_del_tipo']['numero']
        last = max([i for i, x in enumerate(cs) if x['a'].startswith('#giro-') and int(x['a'][6:]) < n] or [-1])
        if last < 0: last = min([i for i, x in enumerate(cs) if x['a'].startswith('#giro-')] or [len(cs)]) - 1   # prima degli altri giri
        cs.insert(last + 1, OrderedDict([('a', '#' + g), ('testo', {'it': f'Giro in moto n. {n}'})]))
REG.append(OrderedDict([('codice', 'V19'), ('data', '2026-12-21'), ('cosa', "Forca di Presta, Norcia, Visso e Castelluccio rimandano a tutti i giri in moto che ci passano: aggiunti il giro 1 a Forca di Presta e Norcia, il giro 3 a Norcia e Castelluccio, il giro 4 a Visso (dal percorso scritto nella scheda di ogni giro)."),
    ('perche', "Claudio, 21/12, sulla scheda di Forca di Presta aperta da un giorno in moto: si vedevano solo i trekking. Il giro n. 1, quello della giornata, mancava."), ('fonte', 'curatore')]))
# ---------- V20: giro n. 2 (Proposta 3, giorno 3): dopo il pranzo il giro riprende in un momento suo, con le tappe che mancano
mm = G['moto:2']['momenti']; assert [m['orario'] for m in mm] == ['9:00', '10:15', '13:00', '20:00']
sost(mm[2], 'testo', ' Dopo pranzo il resto del giro, Bolognola, Sassotetto, Sarnano: a casa verso le 17:30.', '')
mm.insert(3, OrderedDict([('orario', '14:30'), ('mezzo', 'moto'), ('titolo', {'it': 'Di nuovo in moto: il resto del giro n. 2'}),
    ('testo', {'it': "Dalle Casette si sale a Bolognola e sulla strada di Sassotetto fino ai Piani di Ragnolo, con la vista che arriva all'Adriatico. Poi le curve fino a Sarnano e il rientro per Caldarola e la Valnerina: a casa verso le 17:30."}),
    ('cosa', [OrderedDict([('link', '#giro-2'), ('testo', 'Giro e GPX')])])]))
REG.append(OrderedDict([('codice', 'V20'), ('data', '2026-12-21'), ('cosa', "Giro n. 2 in giornata (Proposta 3, giorno 3): alle 14:30 «Di nuovo in moto: il resto del giro n. 2», con le tappe dopo pranzo (Bolognola, Sassotetto e i Piani di Ragnolo, Sarnano, Caldarola e la Valnerina) prese dalla scheda del giro. Prima erano mezza riga nel testo del pranzo."),
    ('perche', "Claudio, 21/12: «dopo pranzo prosegue il giro in moto, no? Con le tappe che mancherebbero […] un po' di continuità nella scheda andrebbe messa»."), ('fonte', 'curatore')]))
# ---------- V21: arrivo con il giro n. 1 il pomeriggio: anche nelle Proposte 2 e 3 il rientro delle 18 ha la sua sauna, come nella Proposta 1
c0 = [m for m in G['classico:0']['momenti'] if m['orario'] == '18:00'][0]
for g in ('cime:0', 'moto:0'):
    mm = G[g]['momenti']; assert [m['orario'] for m in mm] == ['Entro le 14', '14:30', '20:00'], g
    mm.insert(2, yaml.safe_load(yaml.dump(c0, Dumper=D)))
REG.append(OrderedDict([('codice', 'V21'), ('data', '2026-12-21'), ('cosa', "Proposte 2 e 3, giorno 1: dopo il giro n. 1 (rientro verso le 18) c'è «Di nuovo a FonteAntica: sauna e vasca calda», come nella Proposta 1. Prima si passava dalle 14:30 alla cena."),
    ('perche', "Passata del 21/12 su tutte le giornate: ogni giornata si legge dalla mattina alla sera, senza buchi."), ('fonte', 'curatore')]))
# ---------- V22: i due trekking lunghi (Lago di Pilato, Monte Bove) hanno il pranzo al sacco scritto nella giornata, come in «Per domani»
for g, h, dopo in (('cime:2', 'Pranzo al sacco, obbligatorio.', 'Attenzione'), ('cime:3', 'Pranzo al sacco.', '8:00')):
    assert G[g]['per_domani']['h'] == h, G[g]['per_domani']
    mm = G[g]['momenti']; i = [m['orario'] for m in mm].index(dopo)
    mm.insert(i + 1, OrderedDict([('orario', 'Pranzo'), ('mezzo', 'sacco'), ('titolo', {'it': 'Pranzo al sacco, sul sentiero'}),
        ('testo', {'it': G[g]['per_domani']['txt'] + ' I panini si comprano il giorno prima.'}), ('cosa', [])]))
m = [m for m in G['cime:2']['momenti'] if m['orario'] == '16:45'][0]
sost(m, 'testo', "un'ora di strada fino a FonteAntica.", "un'ora di strada fino a FonteAntica. A casa verso le 17:45: sauna e vasca calda (la sauna si paga a parte).")
REG.append(OrderedDict([('codice', 'V22'), ('data', '2026-12-21'), ('cosa', "Lago di Pilato e Monte Bove: nella giornata c'è il momento «Pranzo al sacco, sul sentiero», con lo stesso testo di «Per domani». Lago di Pilato: dopo le 16:45, a casa verso le 17:45 e sauna."),
    ('perche', "Claudio, 21/12: «Qui perché si dice che il pranzo è al sacco»: lo diceva solo «Per domani», non la giornata."), ('fonte', 'curatore')]))
# ---------- V23: un'icona su ogni momento: oltre al mezzo, a tavola, al sacco, a FonteAntica, attenzione
CASA = []
for g, gg in G.items():
    for m in gg.get('momenti', []):
        if m.get('mezzo'): continue
        tt = T(m['titolo'])
        if m['orario'] == 'Attenzione': k = 'avviso'
        elif m.get('tappa') or any('scheda' in x and x['scheda'].startswith('r-') for x in m['cosa']) or re.match(r'(Pranzo|Cena)', tt): k = 'tavola'
        else: k = 'casa'; CASA.append((g, tt))
        nm = OrderedDict()
        for kk, v in m.items():
            nm[kk] = v
            if kk == 'orario': nm['mezzo'] = k
        m.clear(); m.update(nm)
assert sorted(set(t for _, t in CASA)) == sorted(['Di nuovo a FonteAntica: sauna e vasca calda', 'Lasciate la camera', 'Prima di partire: il cantiere del Bove', 'Sauna e vasca calda', 'Colazione lenta']), sorted(set(t for _, t in CASA))
REG.append(OrderedDict([('codice', 'V23'), ('data', '2026-12-21'), ('cosa', "Ogni momento ha la sua icona sotto l'orario: oltre a 🏍️ in moto, 🥾 trekking, 🚶 a piedi, 🛶 rafting, anche 🍽️ a tavola, 🥪 al sacco, 🏡 a FonteAntica e ⚠️ attenzione."),
    ('perche', "Claudio, 21/12: «alcune schede ci sono le icone, su altre no»: pasti e riposo non l'avevano e sembrava una dimenticanza."), ('fonte', 'curatore')]))
# ---------- V24, V25 (24/12/2026, D-20261224-11): Monte Bove con le notizie di novembre, nome di Mamma Ida su Google Maps
sost(S['tk-3']['racconto'] if 'attenzione' in S['tk-3'].get('racconto', {}) else S['tk-3'], 'attenzione', "Non ho trovato conferme di proroghe né della fine dei lavori: chiedete a FonteAntica o al Comune di Ussita.",
     "A novembre 2026 i lavori erano quasi conclusi, mancavano i collaudi, e l'impianto era previsto per la primavera 2027. Se a piedi si passi di nuovo non l'ho trovato scritto: chiedete a FonteAntica o al Comune di Ussita.")
REG.append(OrderedDict([('codice', 'V24'), ('data', '2026-12-24'), ('cosa', "Monte Bove, avviso del cantiere: lavori quasi conclusi, mancano i collaudi, impianto previsto in primavera 2027. Sul passaggio a piedi nessuna notizia: resta «chiedete prima», con il piano B."),
    ('perche', "L'avviso era fermo a gennaio 2026. Claudio, 24/12: «Sì, più la strada sterrata»."), ('fonte', 'https://etvmarche.it/08/11/2026/ussita-cabinovia-frontignano-cornaccione-lavori-quasi-conclusi-poi-i-collaudi-video/ ; https://www.cronachemaceratesi.it/2026/11/13/funivia-di-frontignano-montata-la-prima-cabina/2126076/')]))
S['r-ida']['nome_su_google'] = 'Ristorante Da Mamma Ida'
sost(S['r-ida'], 'dove_e_quando', "«Ristobar L'Altopiano»", '«Ristorante Da Mamma Ida»')
REG.append(OrderedDict([('codice', 'V25'), ('data', '2026-12-24'), ('cosa', "Mamma Ida su Google Maps oggi si chiama «Ristorante Da Mamma Ida» (prima «Ristobar L'Altopiano»)."),
    ('perche', "Riletto il 24/12. Claudio, 24/12: «Sì, più la strada sterrata»."), ('fonte', 'google-maps')]))
# ---------- V26, V27, V28 (24/12/2026, D-56): correzioni trovate dalla giornata (docs/PROPOSTA_CORREZIONI_SITO.md)
sost(G['extra:1']['momenti'][0], 'testo', "fino a Castelluccio sono 39 km, circa un'ora di guida.",
     "poi il Pian Grande e Castelluccio. Il giro intero, fino a casa, è di {{kmgiro:giro-1}} e circa {{guida:giro-1}} di guida.")
REG.append(OrderedDict([('codice', 'V26'), ('data', '2026-12-24'), ('cosa', "Giornata «Giro in moto n. 1»: via «fino a Castelluccio sono 39 km, circa un'ora», al suo posto i numeri del giro intero (108 km, 2 h 31)."),
    ('perche', "I 39 km non tornano con il giro intero e non sono stati rimisurati. Claudio, 24/12: «Sì, tutte e sei»."), ('fonte', 'google-maps')]))
for g, i, ora in (('moto:1', 3, '18:30'), ('moto:2', 4, '17:30'), ('lento:2', 4, '17:00'), ('extra:0', 3, '17:00')):
    assert T(G[g]['momenti'][i]['titolo']).startswith('Cena'), g
    G[g]['momenti'].insert(i, OrderedDict([('orario', ora), ('mezzo', 'casa'), ('titolo', {'it': 'Sauna e vasca calda'}),
        ('testo', {'it': 'La sauna si paga a parte: chiedete prezzo e orari.'}), ('cosa', [{'posizione': 'pos-casa'}])]))
REG.append(OrderedDict([('codice', 'V27'), ('data', '2026-12-24'), ('cosa', "«Sauna e vasca calda» prima di cena in quattro giornate: Rafting e Forca Canapine (18:30), Fiastra (17:30), Castelluccio e Forca di Presta (17:00), Giro n. 4 (17:00)."),
    ('perche', "Dal rientro alla cena non c'era scritto niente. Stesse parole del giro n. 1. Claudio, 24/12: «Sì, tutte e sei»."), ('fonte', 'curatore')]))
sost(G['extra:5']['momenti'][0], 'testo', 'prima; poi un pranzo veloce.', 'prima.')
G['extra:5']['momenti'].insert(1, OrderedDict([('orario', 'Pranzo'), ('mezzo', 'tavola'), ('titolo', {'it': 'Tagliere da Brancaleone'}),
    ('testo', {'it': 'A Norcia, al banco, {{minuti:r-branca}} da casa: prosciutto tagliato a mano e pecorini. Aperto tutti i giorni, 8–19.30.'}), ('cosa', [{'scheda': 'r-branca'}])]))
REG.append(OrderedDict([('codice', 'V28'), ('data', '2026-12-24'), ('cosa', "Arrivo e Monte Abuzzago: il pranzo dice dove, da Brancaleone a Norcia."),
    ('perche', "Diceva solo «un pranzo veloce». Claudio, 24/12: «Sì, tutte e sei»."), ('fonte', 'curatore')]))
# ---------- V29 (26/12/2026, D-20261226-10): Monte Bove, proroga al 30 giugno 2027 e partenza da Selvapiana
sost(S['tk-3']['racconto'], 'attenzione', "Nel luglio 2025 il Comune di Ussita ha vietato il passaggio, anche ai pedoni, nell'area del cantiere della nuova cabinovia Frontignano–Cornaccione (Bove Sud, Cornaccione, Bicco), fino al 31 gennaio 2026. A novembre 2026 i lavori erano quasi conclusi, mancavano i collaudi, e l'impianto era previsto per la primavera 2027. Se a piedi si passi di nuovo non l'ho trovato scritto: chiedete a FonteAntica o al Comune di Ussita. ",
     "Per il cantiere della cabinovia Frontignano–Cornaccione il Comune di Ussita limita il passaggio, anche a piedi: con l'ordinanza del 15 dicembre 2026 le regole sono prorogate fino al 30 giugno 2027. Una guida ufficiale del Parco scrive che l'anello si può fare dal Rifugio Saliere o da vicino al Residence Ambassador, ma non dal piazzale Selvapiana, la partenza scritta qui: sotto la Croce del Bove c'è una frana attiva. Prima di andare chiedete a FonteAntica o al Comune di Ussita se si passa e da dove si parte. ")
sost(S['tk-3']['racconto'], 'parcheggio', "È la partenza indicata dal CAI per l'anello della Val di Bove.",
     "È la partenza indicata dal CAI per l'anello della Val di Bove. A dicembre 2026, però, da qui l'anello non è consentito: leggete l'avviso in questa scheda e chiedete prima da dove partire.")
REG.append(OrderedDict([('codice', 'V29'), ('data', '2026-12-26'), ('cosa', 'Monte Bove, avviso del cantiere: regole prorogate fino al 30 giugno 2027 (ordinanza n. 56 del 15/12/2026) e partenza dal piazzale Selvapiana non consentita; stessa nota sul parcheggio. Restano «chiedete prima» e il piano B, il Monte Abuzzago.'),
    ('perche', "L'avviso si fermava al 31 gennaio 2026. L'ordinanza è nell'albo pretorio del Comune (atto e oggetto letti; il testo no); la scadenza e la partenza vengono dalla guida ufficiale del Parco. Claudio, 26/12: «per ora fai la correzione»."), ('fonte', 'https://www.camosciosibillini.it/mappa-percorsi-consentiti-frontignano-2026/ ; https://ussita.halleyegov.it/EG0/EGHOMEPAGE.HBL (albo pretorio, pubblicazione n. 1032)')]))
# ---------- V30 (26/12/2026, D-20261226-20 e -21): il Monte Lieto al posto del Monte Bove.
# I codici restano gli stessi (tk-3, cime:3): link già mandati, preferiti e viaggi salvati si aprono sul percorso nuovo, che dice in chiaro del cambio.
CAMBIO = "Qui prima c'era il Monte Bove: quel giro ora non si può fare, per una frana sul sentiero e per il cantiere della cabinovia."
P_, X = doc['posizioni'], S['tk-3']
assert T(X['nome']) == 'Monte Bove, anello da Frontignano' and T(G['cime:3']['titolo']) == 'Monte Bove e casa'
doc['posizioni'] = OrderedDict(('pos-gualdo', OrderedDict([('scheda', None), ('ruolo', 'punto'), ('nome', {'it': 'Forca di Gualdo'}), ('coordinate', '42.858722,13.190516')])) if k == 'pos-front' else (k, v) for k, v in P_.items())
doc['posizioni']['pos-tk-3-partenza'].update({'nome': {'it': 'Parcheggio di Forca di Gualdo'}, 'uguale_a': 'pos-gualdo'})
tr_ = [t for t in doc['tratte'] if 'pos-front' in (t['da'], t['a'])]; assert len(tr_) == 2
for t_ in tr_:
    andata = t_['a'] == 'pos-front'
    t_.update({'da': 'pos-casa' if andata else 'pos-gualdo', 'a': 'pos-gualdo' if andata else 'pos-visso', 'km': 33.9 if andata else 17.9, 'minuti': 45 if andata else 24, 'dove': 'TG' if andata else 'giornate (Forca di Gualdo → Visso)'})
    t_['verifica'].update({'letto_il': '2026-12-26', 'letto': {'km': t_['km'], 'minuti': t_['minuti']}})
X['nome'] = {'it': 'Monte Lieto, anello da Forca di Gualdo'}
X['sintesi'] = {'it': "Un anello corto sopra il Pian Perduto, il più a nord dei Piani di Castelluccio. Si sale dal valico di Forca di Gualdo, prima nel bosco e poi in cresta, fino alla cima del Monte Lieto (1.994 m): vista a 360 gradi, con la Cima del Redentore verso est."}
X['per_chi'] = OrderedDict([('km', '7,5 km'), ('ore', '3 h 08'), ('dislivello', '+410 m'), ('difficolta', 'Media')])
X['racconto'].update({
  'chicca': {'it': "Al valico c'è la chiesetta della Madonna della Cona, rimessa a posto dopo il terremoto del 2016: non è sempre aperta. Lungo il giro si possono incontrare cavalli al pascolo."},
  'pro': [{'it': 'Tre ore di cammino: per pranzo siete a Visso'}, {'it': 'Dalla cima vista a 360 gradi'}, {'it': 'Il parcheggio è al valico, dove comincia il sentiero'}],
  'contro': [{'it': 'Segnavia scarsi: serve la traccia sul telefono'}, {'it': 'La salita è ripida e in cresta ci sono tratti di roccia'}, {'it': 'Solo 9 voti su Komoot e nessuna recensione scritta, solo i consigli lungo il percorso'}],
  'recensioni_positive': [OrderedDict([('chi', 'Nature of Sal'), ('testo', {'it': 'Il sentiero parte nel bosco, molto bello soprattutto in autunno e in primavera.'})]),
                          OrderedDict([('chi', 'Nature of Sal'), ('testo', {'it': 'Dalla cima si gode un bellissimo panorama a 360 gradi, con il Redentore ben visibile verso est.'})])],
  'recensioni_negative': [],
  'attenzione': {'it': CAMBIO + " Al suo posto c'è il Monte Lieto. Prima di partire chiamate il Parco, <a href=\"tel:+390737961014\">0737 961014</a>, e chiedete se il sentiero è percorribile: Komoot segnala che vicino alla partenza l'accesso può essere limitato per periodi. I segnavia sono scarsi, quindi tenete la traccia Komoot sul telefono; con la nebbia lasciate stare."},
  'parcheggio': {'it': 'Al valico, sulla strada tra Castelsantangelo sul Nera e Castelluccio.'},
  'giornata': {'it': 'Poi pranzo a Visso e strada di casa.'}})
X['giudizio']['fonti_lette'][0].update({'voto': '4,6', 'voti': '9 voti', 'escursionisti': '37 escursionisti', 'foto': '43 foto', 'link': 'https://www.komoot.com/it-it/smarttour/e1042683295', 'letta_il': '2026-12-26'})
X['foto'][0].update({'file': 'trek_lieto.jpg', 'didascalia': {'it': 'Castelluccio visto dalla strada di Forca di Gualdo'}, 'autore_licenza': 'Dino Michelini, CC BY 3.0', 'link': 'https://commons.wikimedia.org/wiki/File:Castelluccio_da_Forca_di_Gualdo.jpg'})
X['parte_del_tipo'].update({'paese_di_partenza': 'Forca di Gualdo', 'orari': OrderedDict([('partenza_da_casa', '8:30'), ('arrivo_al_parcheggio', '9:15'), ('ritorno_alla_moto', '12:55')])})
X['verifica']['nota'] = 'dati Komoot e strade Google letti il 26/12/2026; nessuna chiusura sulla mappa delle ordinanze del Parco aggiornata al 4/8/2026; percorribilità da chiedere al Parco'
X['pranzo'] = OrderedDict([('forma', 'dopo'), ('testo', {'it': "Tornate alla moto verso le 12:55 e Visso è a {{minuti:pos-gualdo>pos-visso}}: il pranzo è lì, al Laghetto, aperto dalle 11 fino a tardi. Lungo il giro non ho trovato fontane né rifugi da poter confermare: partite con l'acqua e uno spuntino."}),
  ('dove_comprare', ['r-laghetto', 'r-filanda']), ('dopo', {'it': 'Il giorno di chiusura del Laghetto cambia con la stagione: chiamate prima. La Filanda, appena fuori Visso, chiude il {{chiuso:r-filanda}}.'})])
l_ = [c for c in S['pl-visso']['collegamenti_scritti'] if c['a'] == '#tk-3']; assert len(l_) == 1
sost(l_[0], 'testo', 'Trekking Monte Bove', 'Trekking Monte Lieto')
def _m(o, mz, ti, te, cosa, **k): return OrderedDict([('orario', o), ('mezzo', mz), ('titolo', {'it': ti}), ('testo', {'it': te})] + list(k.items()) + [('cosa', cosa)])
g_ = G['cime:3']
g_['titolo'] = {'it': 'Monte Lieto e casa'}; g_['sottotitolo'] = {'it': 'Tre ore di cammino, pranzo a Visso'}
g_['momenti'] = [
  _m('Il giorno prima', 'casa', 'Prima di partire: chiamate il Parco', CAMBIO + " Al suo posto c'è il Monte Lieto. Chiamate il Parco, 0737 961014, e chiedete se il sentiero è percorribile.",
     [OrderedDict([('link', 'tel:+390737961014'), ('testo', '☎ Parco 0737 961014')])]),
  _m('8:00', 'casa', 'Lasciate la camera', "Bagagli sulla moto. L'orario del check-out chiedetelo a FonteAntica.", []),
  _m('8:30', 'moto', 'In moto verso Forca di Gualdo, con i bagagli', '{{km0:pos-gualdo}}, {{minuti:pos-gualdo}} da FonteAntica, passando per Visso e Castelsantangelo. I bagagli restano sulla moto durante il cammino: chiudeteli nelle borse e non lasciate niente a vista.', [{'posizione': 'pos-gualdo'}]),
  _m('9:15', 'sentiero', 'A piedi: Monte Lieto', "Dal valico, e si torna lì. {{ore:tk-3}} di cammino, più circa mezz'ora di soste. Partite con l'acqua, uno spuntino e la traccia Komoot sul telefono: i segnavia sono scarsi.", [OrderedDict([('link', '#tk-3'), ('testo', 'Il trekking')])]),
  _m('13:20', 'tavola', 'Pranzo a Visso e strada di casa', 'Fine del cammino verso le 12:55, poi {{minuti:pos-gualdo>pos-visso}} di moto. Pranzo al Laghetto, ai giardini del lago: il giorno di chiusura cambia con la stagione, chiamate prima. Se è chiuso, La Filanda, appena fuori Visso (chiusa il {{chiuso:r-filanda}}).',
     [{'scheda': 'r-laghetto'}, {'scheda': 'r-filanda'}], tappa={'opzioni': [OrderedDict([('scheda', 'r-laghetto'), ('ordine', 1)]), OrderedDict([('scheda', 'r-filanda'), ('ordine', 2)])]})]
c_ = g_['compositore']; c_['etichetta'] = {'it': 'Monte Lieto e casa'}; c_.pop('heavy'); c_['campi'].remove('heavy')
g_['per_domani'] = OrderedDict([('n', 'Monte Lieto'), ('f', 'spunt'), ('h', 'Acqua e uno spuntino.'), ('txt', 'Il pranzo è dopo, a Visso.'), ('x', ['📞 Chiamate oggi il Parco, 0737 961014: chiedete se il sentiero del Monte Lieto è percorribile.'])])
sost(doc['proposte']['cime'], 'testo', 'Due giornate di montagna seria: il Lago di Pilato con la cresta e il Monte Bove. Solo con meteo stabile.', "Una giornata di montagna seria, il Lago di Pilato con la cresta, e l'ultimo giorno una cima più corta, il Monte Lieto. Solo con meteo stabile.")
assert doc['presentazione']['sentieri_gruppi'] == ['I quattro migliori · da 4 ore in su', 'Se siete stanchi · tre giri più corti']
doc['presentazione']['sentieri_gruppi'] = ['Quattro cime · da 3 a 8 ore', 'Se siete stanchi · tre giri più facili']
REG.append(OrderedDict([('codice', 'V30'), ('data', '2026-12-26'), ('cosa', "Il Monte Lieto, anello da Forca di Gualdo, prende il posto del Monte Bove: scheda del sentiero, giorno 4 della Proposta 2 (partenza 8:30, pranzo a Visso alle 13:20, niente pranzo al sacco), «Per domani», strade, foto, gruppi dei sentieri. I codici tk-3 e cime:3 restano, così link, preferiti e viaggi salvati si aprono ancora e dicono che il percorso è cambiato. Nota: chiamare il Parco, 0737 961014."),
    ('perche', "Il giro del Bove passa in un tratto vietato (mappa delle ordinanze del Parco, 4/8/2026). Claudio, 26/12: «togliamo monte bove dalla lista dei trekking, rilavoriamo le pagine che avevano monte bove con il nuovo percorso»; «Mi dovresti consigliare Monte Lieto»."), ('fonte', 'https://www.komoot.com/it-it/smarttour/e1042683295 ; https://www.sibillini.net/il_parco/gps/mappaSisma.jpg ; google-maps')]))
# ---------- V31 (26/12/2026): la chiamata al Parco va fatta il giorno prima
G['cime:3']['per_domani']['x'] = [x.replace('Chiamate oggi il Parco', 'Il giorno prima chiamate il Parco') for x in G['cime:3']['per_domani']['x']]
sost(G['moto:2']['per_domani']['x'], 0, 'Prenotate oggi il pranzo', 'Il giorno prima prenotate il pranzo')
sost(G['extra:0']['per_domani']['x'], 0, 'Chiamate oggi La Tavernetta di Montemonaco per il pranzo di domani:', 'Il giorno prima chiamate La Tavernetta di Montemonaco per il pranzo:')
assert 'Il giorno prima chiamate il Parco' in G['cime:3']['per_domani']['x'][0]
REG.append(OrderedDict([('codice', 'V31'), ('data', '2026-12-26'), ('cosa', "«Per domani» del Monte Lieto (Proposta 2, giorno 4): «Il giorno prima chiamate il Parco» al posto di «Chiamate oggi il Parco» Lo stesso per Le Casette (moto:2) e La Tavernetta (extra:0)."), ('perche', "La frase compare anche nel copilota della giornata stessa, dove «oggi» era il giorno sbagliato: la chiamata va fatta il giorno prima, come dicono già la giornata e il riepilogo PDF."), ('fonte', 'controllo del 26/12/2026 sul sito online; numero dal sito ufficiale sibillini.net')]))
# ---------- V32 (26/12/2026, D-20261226-30): il Monte Lieto anche nei giorni 2 e 3, come giornata in più.
# È l'ultima del compositore (ordine 19) apposta: nel codice dei link ogni giornata è il suo posto nell'elenco, quindi quelle vecchie non si spostano.
def _n(o, mz, ti, te, cosa, **k): return OrderedDict([('orario', o), ('mezzo', mz), ('titolo', {'it': ti}), ('testo', {'it': te})] + list(k.items()) + [('cosa', cosa)])
assert 'extra:6' not in G and max(g['compositore']['ordine'] for g in G.values() if 'compositore' in g) == 18
G['extra:6'] = OrderedDict([
  ('titolo', {'it': 'Monte Lieto'}), ('sottotitolo', {'it': 'Tre ore di cammino, pranzo a Visso, pomeriggio libero'}),
  ('momenti', [
    _n('Il giorno prima', 'casa', 'Prima di partire: chiamate il Parco', 'Chiamate il Parco, 0737 961014, e chiedete se il sentiero del Monte Lieto è percorribile.',
       [OrderedDict([('link', 'tel:+390737961014'), ('testo', '☎ Parco 0737 961014')])]),
    _n('8:30', 'moto', 'In moto verso Forca di Gualdo', '{{km0:pos-gualdo}}, {{minuti:pos-gualdo}} da FonteAntica, passando per Visso e Castelsantangelo.', [{'posizione': 'pos-gualdo'}]),
    _n('9:15', 'sentiero', 'A piedi: Monte Lieto', "Dal valico, e si torna lì. {{ore:tk-3}} di cammino, più circa mezz'ora di soste. Partite con l'acqua, uno spuntino e la traccia Komoot sul telefono: i segnavia sono scarsi.", [OrderedDict([('link', '#tk-3'), ('testo', 'Il trekking')])]),
    _n('13:20', 'tavola', 'Pranzo a Visso', 'Fine del cammino verso le 12:55, poi {{minuti:pos-gualdo>pos-visso}} di moto: Visso è sulla strada di casa. Pranzo al Laghetto, ai giardini del lago: il giorno di chiusura cambia con la stagione, chiamate prima. Se è chiuso, La Filanda, appena fuori Visso (chiusa il {{chiuso:r-filanda}}).',
       [{'scheda': 'r-laghetto'}, {'scheda': 'r-filanda'}], tappa={'opzioni': [OrderedDict([('scheda', 'r-laghetto'), ('ordine', 1)]), OrderedDict([('scheda', 'r-filanda'), ('ordine', 2)])]}),
    _n('15:00', 'moto', 'Di nuovo in moto: a casa, sauna e vasca calda', 'Da Visso a FonteAntica sono {{km0:pos-visso}}, {{minuti:pos-visso}}: a casa verso le 15:30, con il pomeriggio libero. La sauna si paga a parte: chiedete prezzo e orari.', [{'posizione': 'pos-casa'}]),
    _n('20:00', 'tavola', 'Cena da Guaita', "Accanto all'abbazia di Sant'Eutizio, {{km0:r-guaita}} e {{minuti:r-guaita}} da casa.", [{'scheda': 'r-guaita'}])]),
  ('compositore', OrderedDict([('ordine', 19), ('forma', 'piena'), ('etichetta', {'it': 'Monte Lieto'}), ('quota', 1), ('campi', ['k', 'slot', 'quota', 'ic', 'l'])])),
  ('per_domani', OrderedDict([('n', 'Monte Lieto'), ('f', 'spunt'), ('h', 'Acqua e uno spuntino.'), ('txt', 'Il pranzo è dopo, a Visso.'), ('x', list(G['cime:3']['per_domani']['x']))]))])
_o = doc['presentazione']['per_domani']['ordine_need']; _o.insert(_o.index('cime:3') + 1, 'extra:6')
REG.append(OrderedDict([('codice', 'V32'), ('data', '2026-12-26'), ('cosa', "Giornata in più «Monte Lieto» (extra:6) per il giorno 2 o 3 del viaggio su misura: via alle 8:30, cammino 9:15-12:55, pranzo a Visso alle 13:20, a casa verso le 15:30, cena da Guaita. È l'ultima dell'elenco, così i link già mandati non cambiano. Le quattro proposte e la giornata del giorno 4 (cime:3) restano come sono."),
    ('perche', "Il Monte Lieto c'era solo nel giorno 4, scritto per chi riparte. Claudio, 26/12: «Ma perché Montelieto me lo propone solo nella giornata finale?», poi «si prepara»."), ('fonte', "strade: tratte già lette su Google Maps il 26/12/2026 (casa-Forca di Gualdo, Forca di Gualdo-Visso) e il 19/12/2026 (casa-Visso); 90 minuti di pranzo: soglia del modello della giornata")]))
# ---------- V33 (26/12/2026, D-20261226-32…-40): solo sentieri segnati e battuti. Via i sette sentieri di prima, al loro posto tre; quattro proposte riviste.
# I codici tolti NON si riusano: restano in presentazione.ritirati (con che cosa li sostituisce) e il loro posto nei link resta in presentazione.codici_link.
PARCO_ = '<a href="tel:+390737961014">0737 961014</a>'
CHIAMATE = 'Prima di partire chiamate il Parco, ' + PARCO_ + ': chiedete se il sentiero è aperto e se lassù il telefono prende, perché non l\'ho trovato scritto da nessuna parte.'
NEVE_ = 'da novembre ad aprile, per la neve sulle strade in quota'
IDA_ = 'Mamma Ida è aperta solo a pranzo e chiude il {{chiuso:r-ida}}: quel giorno, la Taverna (fuori stagione chiamate prima).'
MAPPA_ = OrderedDict([('nome', 'Parco dei Sibillini, mappa delle chiusure'), ('data', 'agosto 2026'), ('link', 'https://www.sibillini.net/il_parco/gps/mappaSisma.jpg')])
def _f(nome, data, link): return OrderedDict([('nome', nome), ('data', data), ('link', link)])
def _tx(l): return [{'it': x} for x in l]
_prima = [c for c, g in sorted(((c, g) for c, g in G.items() if 'compositore' in g), key=lambda x: x[1]['compositore']['ordine'])]
assert len(_prima) == 20 and _prima[19] == 'extra:6'
CAMPI_TK = ['n', 'nb', 'pk', 'co', 'dr', 'pd', 'go', 'ar', 'bk', 'gn', 't', 'p', 'm', 'km', 'h', 'd', 'lv', 'sg', 'or', 'ft', 'img', 'cap', 'cr', 'cu', 's', 'cur', 'rp', 'rn', 'pro', 'con', 'att']
def _sentiero(c, ordine, nome, sintesi, chi, segnavia, chicca, pro, contro, att, parcheggio, giornata, recensioni, fonti, foto, paese, orari, moto, pranzo, traccia, orienta):
    r = OrderedDict([('tipo', 'sentiero'), ('nome', {'it': nome}), ('sintesi', {'it': sintesi}), ('posizioni', ['pos-' + c + '-partenza']),
      ('per_chi', OrderedDict(zip(('km', 'ore', 'dislivello', 'difficolta'), chi))), ('segnavia', {'it': segnavia}), ('orientamento', {'it': orienta}),
      ('racconto', OrderedDict([('chicca', {'it': chicca}), ('pro', _tx(pro)), ('contro', _tx(contro)), ('recensioni_positive', recensioni), ('recensioni_negative', []),
        ('attenzione', {'it': att}), ('parcheggio', {'it': parcheggio}), ('giornata', {'it': giornata})])),
      ('fonti_sentiero', fonti), ('foto', [OrderedDict(list(foto.items()))]),
      ('parte_del_tipo', OrderedDict([('paese_di_partenza', paese), ('orari', OrderedDict(zip(('partenza_da_casa', 'arrivo_al_parcheggio', 'ritorno_alla_moto'), orari))), ('tempo_in_moto_scritto', moto)])),
      ('verifica', OrderedDict([('livello', 1), ('stato', 'letto_su_fonti'), ('nota', 'letto su mappe e racconti il 26/12/2026, senza sopralluogo; percorribilità da chiedere al Parco')])),
      ('presentazione', OrderedDict([('gruppo', 0), ('ordine', ordine), ('numero', ordine + 1), ('campi', CAMPI_TK + ['u'])])),
      ('pranzo', pranzo), ('periodi', OrderedDict([('giusto_scritto', 'da giugno a settembre'), ('no_scritto', NEVE_)]))])
    r['traccia'] = traccia
    return r
F_GHEZZI, F_BELV = S['tk-C']['foto'][0], S['tk-A']['foto'][0]
F_MAC = OrderedDict(list(S['pl-visso']['foto'][0].items())); F_MAC['didascalia'] = {'it': "Visso, il paese sotto l'altopiano di Macereto"}; F_MAC['cosa_ritrae'] = 'un_posto_vicino'
NUOVI = OrderedDict([
 ('tk-ghezzi', _sentiero('tk-ghezzi', 0, 'Capanna Ghezzi',
   "Da Castelluccio si va e si torna per la stessa via: prima una sterrata in piano ai bordi del Pian Grande, poi una carrareccia che sale piano tra i pascoli, fino a un vecchio rifugio di pietra a 1.570 metri.",
   ('6 km', '2 h 15', '+250 m', 'Media'),
   "Bianco e rosso, sentiero 553 del CAI: è anche il primo tratto dell'E17 del Parco. Quasi tutto su strada sterrata.",
   "Accanto alla capanna c'è un abbeveratoio con la sorgente. Se si possa bere non l'ho trovato scritto: portate la vostra acqua.",
   ["Si torna per la stessa via: difficile sbagliare", "Segnavia del CAI e del Parco", "A pranzo siete già a Castelluccio"],
   ["Un breve tratto prima della capanna si vede poco: con la nebbia non andate", "Il rifugio è chiuso dal terremoto del 2016", "Poca ombra"],
   "Il punto debole è un breve tratto poco visibile prima della capanna: con la nebbia non andate, e non proseguite oltre, perché da lì in poi l'E17 è per esperti. " + CHIAMATE,
   "Al parcheggio di Castelluccio, sulla SP477. La sterrata comincia ai piedi della salita per il paese, a circa 250 metri lungo la strada.", 'Poi pranzo a Castelluccio.', [],
   [_f('Stefano Ardito', '30 dicembre 2025', 'https://www.stefanoardito.it/2025/12/30/da-castelluccio-alla-capanna-ghezzi-e-a-colle-abieri-umbria/'),
    _f('Parco dei Sibillini, E17 (il giro intero, più lungo)', '', 'https://www.sibillini.net/chiedi_sibilla/sentieri/escursionistici/percorsiE.php?codice=E17'), MAPPA_],
   F_GHEZZI, 'Castelluccio', ('9:05', '10:00', '13:00'), '{{min:pos-cast}}',
   OrderedDict([('forma', 'dopo'), ('testo', {'it': "Si parte e si torna a Castelluccio: verso l'una siete in paese, giusto per pranzo. Per il cammino bastano acqua e uno spuntino."}), ('dove_comprare', ['r-ida', 'r-taverna']), ('dopo', {'it': IDA_})]),
   OrderedDict([('testo', 'GPX per il Garmin'), ('link', 'Cammino_Capanna_Ghezzi.gpx'), ('nota', "Traccia costruita da OpenStreetMap (© contributori OpenStreetMap, ODbL) e confrontata con quella ufficiale del Parco: sono a meno di 20 metri l'una dall'altra. Nessuno l'ha registrata sul posto: serve da guida, valgono i segni.")]),
   "È quasi tutta strada sterrata tra pascoli aperti, senza bosco: si va e si torna per la stessa via. Ci si può sbagliare solo nell'ultimo pezzo, poco prima della capanna: lì guardate il Garmin. Con la nebbia non andate; se arriva mentre siete su, fermatevi e tornate indietro per la strada dell'andata.")),
 ('tk-macereto', _sentiero('tk-macereto', 1, 'Macereto, giro lungo',
   "Un anello tra boschi e pascoli sopra Visso, attorno al Monte Careschio, con partenza e arrivo al santuario di Macereto. Prima si scende verso Visso, poi si risale sul Grande Anello dei Sibillini: la salita più lunga è nella seconda parte.",
   ('14,4 km', '4 h 15', '+700 m', 'Impegnativa'),
   "Segnato: E7 del Parco, sentieri 306 e 307 e un tratto del Grande Anello dei Sibillini.",
   "Dai pascoli si vede il Monte Bove: chi l'ha fatto scrive che «controlla passo passo».",
   ["È la camminata lunga: 14 km senza creste e senza rocce", "Boschi e pascoli, su un anello segnato", "Il parcheggio è più vicino a casa: {{minuti:pos-macereto}}"],
   ["Circa 300 metri ripidi, su fondo duro: le bacchette aiutano", "Niente acqua da poter confermare lungo il giro", "Più di 4 ore di cammino"],
   "Circa 300 metri sono ripidi, su fondo duro: portate le bacchette. Vicino alla strada, alle Arette, un breve pezzo è senza segni. L'unica fontana citata, la Fonte dell'Oppio, d'estate può essere secca: portate tutta l'acqua. " + CHIAMATE,
   "Al santuario di Macereto: il parcheggio è lì vicino. Il santuario è in restauro: potreste vederlo solo da fuori.", 'Il pranzo è al sacco.',
   [OrderedDict([('chi', 'Maurizio Cocca su Wikiloc, ottobre 2020'), ('testo', {'it': 'Bellissimo giro. Non impegnativo ma bei panorami con il monte Bove che controlla passo passo.'})])],
   [_f('Wikiloc, la traccia di questo giro', '', 'https://it.wikiloc.com/percorsi-escursionismo/anello-santuario-macereto-37357170'),
    _f('CAI di Terni, giro simile da Visso', '24 aprile 2025', 'https://organizzazione.cai.it/sez-terni/evento/santuario-di-macereto/'),
    _f('Parco dei Sibillini, E7', '', 'https://www.sibillini.net/chiedi_sibilla/sentieri/escursionistici/percorsiE.php?codice=E7'), MAPPA_],
   F_MAC, 'Santuario di Macereto', ('9:20', '10:00', '15:45'), '{{min:pos-macereto}}',
   OrderedDict([('forma', 'sacco'), ('testo', {'it': "Si mangia sul sentiero, verso l'una. I panini si comprano il giorno prima, da Brancaleone a Norcia, aperto fino alle 19:30. Due litri d'acqua a testa: lungo il giro non ho trovato fontane da poter confermare."}), ('dove_comprare', ['r-branca']), ('dopo', {'it': "Tornate alla moto verso le 15:45: la sera, cena vicino a casa."})]),
   OrderedDict([('testo', 'Traccia per il Garmin, su Wikiloc'), ('link', 'https://it.wikiloc.com/percorsi-escursionismo/anello-santuario-macereto-37357170'), ('nota', 'È la traccia registrata da chi ha fatto questo giro. Per averla sul Garmin si scarica da Wikiloc, che può chiedere di registrarsi: il file non è nostro, quindi qui trovate il link.')]),
   "È un anello segnato, in parte nel bosco. Il punto a cui stare attenti è alle Arette, vicino alla strada: un breve pezzo è senza segni. Caricate la traccia sul Garmin prima di partire e guardatela lì e ai bivi. Con la nebbia non andate: cambiate giornata.")),
 ('tk-belvedere', _sentiero('tk-belvedere', 2, 'Rifugio Belvedere',
   "La passeggiata più facile: dal valico di Forca di Presta una via larga, quasi in piano e con passerelle di legno, fino al rifugio. Da lì si guardano il Vettore e i Monti della Laga. Si torna per la stessa via.",
   ('7 km', '2 h', '+100 m', 'Facile'),
   "È il «Sentiero per tutti» del Parco, sul sentiero 104 del Grande Anello dei Sibillini.",
   "Nel primo tratto è pensato anche per passeggini e carrozzine: per questo il fondo è così comodo.",
   ["Quasi in piano, su una via larga", "Molto frequentato, anche da famiglie", "Si torna per la stessa via"],
   ["Un'ora di moto per due ore di cammino", "In qualche tratto l'erba può coprire i segni", "Nei weekend d'estate il parcheggio si riempie presto"],
   "Arrivati al rifugio, tornate per la stessa via: l'anello che prosegue è segnato male. In qualche tratto l'erba può coprire i segni, e la mappa del Parco di agosto 2026 riporta due interruzioni vicino all'inizio, senza dire quali. " + CHIAMATE,
   "Ampio parcheggio a bordo strada sul valico (1.550 m). Nei weekend d'estate si riempie presto.", 'Prima di risalire in moto, la foto con il Vettore dietro.',
   [OrderedDict([('chi', 'Letizia Dorinzi su FamilyGO, maggio 2026'), ('testo', {'it': 'è davvero per tutti!'})])],
   [_f('FamilyGO', '15 maggio 2026', 'https://www.familygo.eu/vacanze-con-bambini/viaggi/marche/sentiero-per-tutti-sibillini/'),
    _f('Arquata Potest', '', 'https://www.arquatapotest.it/forca-di-presta-sentiero-per-tutti/'),
    _f('Parco dei Sibillini, percorsi ufficiali', '2023', 'https://www.sibillini.net/comunicazione/download/parcorsiUfficiali2023.pdf'), MAPPA_],
   F_BELV, 'Forca di Presta', ('9:00', '10:00', '12:45'), '{{min:pos-presta}}',
   OrderedDict([('forma', 'dopo'), ('testo', {'it': "Non ho trovato conferme che il rifugio faccia da mangiare: portate acqua e uno spuntino. Verso le 12:45 siete alla moto e Castelluccio è a {{minuti:pos-presta>pos-cast}}: pranzo lì."}), ('dove_comprare', ['r-ida', 'r-taverna']), ('dopo', {'it': IDA_})]),
   OrderedDict([('testo', 'GPX per il Garmin'), ('link', 'Cammino_Rifugio_Belvedere.gpx'), ('nota', "Traccia costruita da OpenStreetMap (© contributori OpenStreetMap, ODbL): partenza, arrivo e lunghezza tornano con le fonti qui sotto. Nessuno l'ha registrata sul posto: serve da guida, valgono i segni.")]),
   "È una via larga e battuta, difficile sbagliarsi. L'errore possibile è uno solo: arrivati al rifugio, proseguire sull'anello, che è segnato male. Con la nebbia fitta rimandate; se arriva mentre camminate, tornate indietro per la stessa via."))])
VIA_TK = OrderedDict([('tk-1', ('tk-macereto', 'tratti di roccia e di cresta')), ('tk-2', ('tk-ghezzi', 'salita ripida sulla ghiaia')), ('tk-3', ('tk-ghezzi', 'segni scarsi')), ('tk-4', ('tk-macereto', 'tratti di roccia e di cresta')),
  ('tk-A', ('tk-belvedere', 'segni scarsi nella seconda parte')), ('tk-B', ('tk-belvedere', 'segni scarsi')), ('tk-C', ('tk-ghezzi', 'un passaggio stretto tra le rocce e segni scarsi'))])
RIT_TK = OrderedDict((c, OrderedDict([('nome', T(S[c]['nome'])), ('perche', w), ('al_suo_posto', a)])) for c, (a, w) in VIA_TK.items())
VIA_G = OrderedDict([('classico:2', ('tk-2', ['extra:7', 'extra:9', 'extra:8'])), ('cime:2', ('tk-1', ['extra:8', 'extra:7', 'extra:9'])), ('extra:3', ('tk-4', ['extra:8', 'extra:7', 'extra:9'])),
  ('extra:4', ('tk-A', ['extra:9', 'extra:7', 'extra:8'])), ('lento:2', ('tk-B', ['extra:9', 'extra:7', 'extra:8'])), ('extra:6', ('tk-3', ['extra:7', 'extra:9', 'extra:8'])),
  ('extra:5', ('tk-C', ['classico:0', 'lento:0'])), ('classico:3', ('tk-C', ['moto:3', 'lento:3'])), ('cime:3', ('tk-3', ['lento:3', 'moto:3']))])
RIT_G = OrderedDict((c, OrderedDict([('nome', T(G[c]['compositore']['etichetta'])), ('perche', VIA_TK[tk][1]), ('al_suo_posto', al)])) for c, (tk, al) in VIA_G.items())
S_ = OrderedDict()
for c, v in S.items():
    if c == 'tk-1': S_.update(NUOVI)
    if c not in VIA_TK: S_[c] = v
assert len(S_) == len(S) - 4; doc['schede'] = S = S_
P2 = OrderedDict()
for c, v in doc['posizioni'].items():
    if c == 'pos-gualdo': c, v = 'pos-macereto', OrderedDict([('scheda', None), ('ruolo', 'punto'), ('nome', {'it': 'Santuario di Macereto'}), ('coordinate', '42.97618,13.11573')])
    if c == 'pos-tk-1-partenza':
        for n, u, t_ in (('ghezzi', 'pos-cast', 'Parcheggio di Castelluccio, sulla SP477'), ('macereto', 'pos-macereto', 'Santuario di Macereto'), ('belvedere', 'pos-presta', 'Parcheggio di Forca di Presta')):
            P2['pos-tk-' + n + '-partenza'] = OrderedDict([('scheda', 'tk-' + n), ('ruolo', 'partenza'), ('nome', {'it': t_}), ('uguale_a', u)])
    if not re.match(r'pos-tk-[1-4ABC]-', c): P2[c] = v
doc['posizioni'] = P2
tr_ = [t for t in doc['tratte'] if 'pos-gualdo' in (t['da'], t['a'])]; assert len(tr_) == 2
doc['tratte'] = [t for t in doc['tratte'] if t not in tr_] + [OrderedDict([('da', 'pos-casa'), ('a', 'pos-macereto'), ('mezzo', 'moto'), ('km', 26.2), ('minuti', 37),
  ('verifica', OrderedDict([('fonte', 'google-maps'), ('letto_il', '2026-12-26'), ('stato', 'verificato'), ('letto', {'km': 26.2, 'minuti': 37}), ('nota', 'in auto, partenza «ora»')])), ('dove', 'TG')])]
def _chiama(nome, altro=''): return _n('Il giorno prima', 'casa', 'Prima di partire: chiamate il Parco', 'Chiamate il Parco, 0737 961014: chiedete se il sentiero è aperto e se lassù il telefono prende.' + altro, [OrderedDict([('link', 'tel:+390737961014'), ('testo', '☎ Parco 0737 961014')])])
def _ida(o, te): return _n(o, 'tavola', 'Pranzo da Mamma Ida', te + ' Chiuso il {{chiuso:r-ida}}: quel giorno, Taverna Castelluccio.', [{'scheda': 'r-ida'}, {'scheda': 'r-taverna'}], tappa={'opzioni': [OrderedDict([('scheda', 'r-ida'), ('ordine', 1)]), OrderedDict([('scheda', 'r-taverna'), ('ordine', 2)])]})
def _castoro(): return _n('20:00', 'tavola', 'Cena al Castoro', 'A Preci, {{km0:r-castoro}} da casa. Chiuso il {{chiuso:r-castoro}}: quel giorno, Guaita.', [{'scheda': 'r-castoro'}, {'scheda': 'r-guaita'}], tappa={'opzioni': [OrderedDict([('scheda', 'r-castoro'), ('ordine', 1)]), OrderedDict([('scheda', 'r-guaita'), ('ordine', 2)])]})
SAUNA_ = 'La sauna si paga a parte: chiedete prezzo e orari.'
def _domani(n, f, h, x, tel): return OrderedDict([('n', n), ('f', f), ('h', h), ('txt', x), ('x', ['📞 Il giorno prima chiamate il Parco, 0737 961014: chiedete se il sentiero è aperto.', '🧭 Caricate la traccia sul Garmin: la trovate nella scheda del sentiero.'] + tel)])
NUOVE = OrderedDict([
 ('extra:7', OrderedDict([('titolo', {'it': 'Capanna Ghezzi e Castelluccio'}), ('sottotitolo', {'it': 'Una camminata tra i pascoli, pranzo a Castelluccio'}), ('momenti', [
    _chiama('ghezzi'),
    _n('9:05', 'moto', 'In moto verso Castelluccio', '{{km0:pos-cast}}, {{minuti:pos-cast}} da FonteAntica, fino al parcheggio del paese. Se c\'è nebbia non andate a piedi: cambiate giornata.', [{'posizione': 'pos-cast'}]),
    _n('10:00', 'sentiero', 'A piedi: Capanna Ghezzi', "Dal parcheggio di Castelluccio, e si torna lì per la stessa via. {{ore:tk-ghezzi}} di cammino, più tre quarti d'ora di soste. Seguite i segni bianchi e rossi del 553 e fermatevi alla capanna. La traccia per il Garmin è nella scheda.", [OrderedDict([('link', '#tk-ghezzi'), ('testo', 'Il trekking')]), OrderedDict([('link', '#pl-castelluccio'), ('testo', 'La storia')])]),
    _ida('13:30', "Il cammino finisce verso l'una: prenotate per le 13:30."),
    _n('15:00', 'moto', 'Di nuovo in moto: a casa, sauna e vasca calda', '{{minuti:pos-cast}} di strada: a casa verso le 16. ' + SAUNA_, [{'posizione': 'pos-casa'}]),
    _castoro()]),
  ('compositore', OrderedDict([('ordine', 6), ('forma', 'piena'), ('etichetta', {'it': 'Capanna Ghezzi e Castelluccio'}), ('quota', 1), ('campi', ['k', 'slot', 'quota', 'ic', 'l'])])),
  ('per_domani', _domani('Capanna Ghezzi', 'spunt', 'Acqua e uno spuntino.', 'Il pranzo è dopo, a Castelluccio.', [])), ('dove_comprare', {'it': NORCIA})])),
 ('extra:8', OrderedDict([('titolo', {'it': 'Macereto, giro lungo'}), ('sottotitolo', {'it': 'Una giornata a piedi tra boschi e pascoli, pranzo al sacco'}), ('momenti', [
    _chiama('macereto', ' Per il pranzo al sacco i panini si comprano oggi.'),
    _n('9:20', 'moto', 'In moto verso Macereto', '{{km0:pos-macereto}}, {{minuti:pos-macereto}} da FonteAntica, passando per Visso.', [{'posizione': 'pos-macereto'}]),
    _n('10:00', 'sentiero', 'A piedi: Macereto, giro lungo', "Dal santuario, e si torna lì. {{ore:tk-macereto}} di cammino, più un'ora e mezza di soste. Prima si scende verso Visso, poi si risale: tenete le forze per la seconda parte. Portate le bacchette, due litri d'acqua a testa e la traccia sul Garmin. Il santuario è in restauro: potreste vederlo solo da fuori.", [OrderedDict([('link', '#tk-macereto'), ('testo', 'Il trekking')])]),
    _n('13:00', 'sacco', 'Pranzo al sacco, sul sentiero', 'Lungo il giro non ho trovato bar né fontane da poter confermare: panini e acqua li portate voi.', []),
    _n('15:45', 'moto', 'Fine del cammino, di nuovo in moto', '{{minuti:pos-macereto}} di strada: a casa verso le 16:30, con sauna e vasca calda. ' + SAUNA_, [{'posizione': 'pos-casa'}]),
    _n('20:00', 'tavola', 'Cena da Guaita', 'A {{km0:r-guaita}} da casa, {{minuti:r-guaita}}: stasera niente strada.', [{'scheda': 'r-guaita'}])]),
  ('compositore', OrderedDict([('ordine', 7), ('forma', 'piena'), ('etichetta', {'it': 'Macereto, giro lungo'}), ('heavy', 1), ('campi', ['k', 'slot', 'heavy', 'ic', 'l'])])),
  ('per_domani', _domani('Macereto, giro lungo', 'sacco', 'Pranzo al sacco, obbligatorio.', "Lungo il giro non c'è niente di sicuro: panini, frutta secca e due litri d'acqua a testa.", ['🥾 Mettete da parte le bacchette: ci sono circa 300 metri ripidi.']))])),
 ('extra:9', OrderedDict([('titolo', {'it': 'Rifugio Belvedere e Castelluccio'}), ('sottotitolo', {'it': 'Una passeggiata facile, la foto col Vettore'}), ('momenti', [
    _chiama('belvedere'),
    _n('9:00', 'moto', 'In moto verso Forca di Presta', '{{km0:pos-presta}}, {{minuti:pos-presta}} da FonteAntica. Nei weekend d\'estate il parcheggio si riempie presto.', [{'posizione': 'pos-presta'}]),
    _n('10:00', 'sentiero', 'A piedi: Rifugio Belvedere', "Dal valico, e si torna lì per la stessa via. {{ore:tk-belvedere}} di cammino, più tre quarti d'ora di soste. Arrivati al rifugio non fate l'anello che prosegue: è segnato male.", [OrderedDict([('link', '#tk-belvedere'), ('testo', 'Il trekking')])]),
    _n('12:45', 'moto', 'In moto: la foto col Vettore', 'La foto al valico, con la moto e il Vettore dietro. Poi Castelluccio è a {{km0:pos-presta>pos-cast}}, {{minuti:pos-presta>pos-cast}}.', [{'posizione': 'pos-presta'}, OrderedDict([('link', '#pl-presta'), ('testo', 'La storia')])]),
    _ida('13:30', 'A Castelluccio, sopra il Pian Grande: prenotate per le 13:30.'),
    _n('15:15', 'moto', 'Di nuovo in moto: a casa, sauna e vasca calda', '{{minuti:pos-cast}} di strada: a casa verso le 16:10. ' + SAUNA_, [{'posizione': 'pos-casa'}]),
    _castoro()]),
  ('compositore', OrderedDict([('ordine', 8), ('forma', 'piena'), ('etichetta', {'it': 'Rifugio Belvedere e Castelluccio'}), ('quota', 1), ('campi', ['k', 'slot', 'quota', 'ic', 'l'])])),
  ('per_domani', _domani('Rifugio Belvedere', 'spunt', 'Acqua e uno spuntino.', 'Il pranzo è dopo, a Castelluccio.', [])), ('dove_comprare', {'it': NORCIA})]))])
for c in VIA_G: del G[c]
G.update(NUOVE)
for i, c in enumerate(['classico:0', 'lento:0', 'classico:1', 'cime:1', 'moto:1', 'moto:2', 'extra:7', 'extra:8', 'extra:9', 'extra:1', 'extra:2', 'extra:0', 'moto:3', 'lento:3']): G[c]['compositore']['ordine'] = i
assert sum('compositore' in g for g in G.values()) == 14
PR, pr = doc['proposte'], doc['presentazione']
PR['classico']['giornate'] = ['classico:0', 'classico:1', 'extra:7', 'moto:3']
PR['cime']['giornate'] = ['cime:0', 'cime:1', 'extra:8', 'lento:3']
PR['lento']['giornate'] = ['lento:0', 'lento:1', 'extra:9', 'lento:3']
sost(PR['classico'], 'testo', 'Moto, fiume, una cima vera e i Piani.', 'Moto, fiume, i Piani a piedi e Santa Rita.')
PR['cime'].update({'nome_breve': 'Boschi e pascoli', 'titolo': {'it': 'La camminata lunga'}, 'testo': {'it': "Moto, fiume e una giornata intera a piedi: 14 km tra i boschi e i pascoli di Macereto, sopra Visso. L'ultimo giorno Leopardi, in moto."}})
PR['cime']['presentazione'].update({'colore': '#6b5a1d', 'foto': 'pl_visso.jpg'})
sost(PR['lento'], 'testo', 'i Piani a piedi, la vasca calda', 'una passeggiata davanti al Vettore, la vasca calda')
pr['sentieri_gruppi'] = ['Tre camminate su sentieri segnati']
pr['alias_giornate'].update(OrderedDict([('classico:2', 'extra:7'), ('classico:3', 'moto:3'), ('cime:2', 'extra:8'), ('cime:3', 'lento:3'), ('lento:2', 'extra:9')]))
pr['per_domani']['ordine_need'] = ['extra:7', 'extra:8', 'extra:9', 'extra:0', 'moto:2', 'classico:1', 'cime:1', 'moto:1']
pr['per_domani']['ordine_where'] = [c for c in pr['per_domani']['ordine_where'] if c in G]
sost(pr['per_domani']['norcia'], '@re', 'extra:[124]', 'extra:[12]')
# il posto di ogni giornata nel codice dei link: solo in coda, mai spostare, mai togliere, mai riusare
pr['codici_link'] = _prima + ['extra:7', 'extra:8', 'extra:9']
pr['ritirati'] = OrderedDict([('giornate', RIT_G), ('schede', RIT_TK)])
def _lk(c, via, dentro): S[c]['collegamenti_scritti'] = [OrderedDict([('a', a), ('testo', {'it': t_})]) for a, t_ in dentro] + [x for x in S[c]['collegamenti_scritti'] if x['a'] not in via]
_lk('pl-castelluccio', ['#tk-B', '#tk-C'], [('#tk-ghezzi', 'Trekking Capanna Ghezzi')])
_lk('pl-presta', ['#tk-1', '#tk-2', '#tk-4', '#tk-A'], [('#tk-belvedere', 'Trekking Rifugio Belvedere')])
_lk('pl-visso', ['#tk-3'], [('#tk-macereto', 'Trekking Macereto, giro lungo')])
sost(S['pl-presta']['racconto'], 'descrizione', 'Da qui partono i sentieri per il Vettore, il Rifugio Zilioli e il Lago di Pilato.', 'Da qui parte la passeggiata per il Rifugio Belvedere, quasi in piano.')
sost(S['pl-fiastra']['racconto'], 'descrizione', " Dalla diga parte il sentiero per le Lame Rosse: pinnacoli di roccia rossa scolpiti dall'erosione, circa 6 chilometri andata e ritorno, 3 ore con calma.", '')
P_R = doc['periodi']
sost(P_R['primavera'], 'clima', 'i sentieri delle cime non sono sempre percorribili', 'i sentieri in quota non sono sempre percorribili')
sost(P_R['primavera'], 'cosa_fare', 'per i sentieri alti chiedete', 'per i sentieri di Castelluccio e Forca di Presta chiedete')
sost(P_R['primavera'], 'contro', 'cime ancora bianche: Vettore e Pilato potrebbero restare un sogno.', 'cime ancora bianche: le camminate in quota potrebbero dover aspettare.')
P_R['primavera']['meglio_di_no'] = [['#tk-ghezzi', '🥾 Capanna Ghezzi'], ['#tk-belvedere', '🥾 Rifugio Belvedere'], "se in alto c'è ancora neve"]
sost(P_R['fioritura'], 'cosa_fare', 'rafting, giri in moto, sentieri alti fino al Vettore e ai Laghi di Pilato.', 'rafting, giri in moto e tutte e tre le camminate.')
sost(P_R['fioritura'], 'contro', 'Castelluccio è affollata e possono esserci limiti al traffico: se potete, andateci in settimana e controllate gli avvisi del Comune di Norcia.',
     "Castelluccio è affollata. Nel 2026, in quattro fine settimana tra il 20 giugno e il 12 luglio, auto e camper non passavano, ma le moto sì. Per il 2027 le regole non le ho ancora trovate: se potete andateci in settimana, e prima controllate gli avvisi del Comune di Norcia e della Provincia di Perugia.")
def _ad(p, via, a, t_):
    l = P_R[p]['adatti']; i = [k for k, x in enumerate(l) if x['a'] in via]; assert len(i) == len(via), (p, via)
    P_R[p]['adatti'] = [OrderedDict([('a', a), ('testo', t_)])] + [x for x in l if x['a'] not in via]
_ad('fioritura', ['#tk-B', '#tk-2'], '#tk-ghezzi', '🥾 Capanna Ghezzi, da Castelluccio')
_ad('agosto', ['#tk-1', '#tk-4'], '#tk-belvedere', '🥾 Rifugio Belvedere, da Forca di Presta')
sost(P_R['agosto'], 'clima', 'In quota si respira, ed è il mese più sicuro per le cime.', 'In quota si respira.')
sost(P_R['agosto'], 'pro', 'sentieri alti asciutti', 'sentieri asciutti')
P_R['agosto']['foto'] = OrderedDict([('file', 'pl_fiastra.jpg'), ('autore_licenza', 'Il Lago di Fiastra · Lorenzo Ferrucci, CC BY-SA 2.5')])
sost(P_R['inverno'], 'cosa_fare', 'Sentieri alti solo per esperti attrezzati.', 'I sentieri in quota con la neve sono solo per esperti attrezzati.')
P_R['inverno']['meglio_di_no'] = [[a, '🥾 Camminate in quota'] if a == '#trekking' else [a, *r] for a, *r in [x for x in P_R['inverno']['meglio_di_no'] if isinstance(x, list)]] + [x for x in P_R['inverno']['meglio_di_no'] if isinstance(x, str)]
for ev in ('fior', 'lent'):
    e_ = pr['eventi_quando'][ev]; l = e_['collegamenti_scritti']; via = [x for x in l if x['a'] in ('#tk-B', '#tk-C')]; assert via
    e_['collegamenti_scritti'] = [l[0], OrderedDict([('a', '#tk-ghezzi'), ('testo', '🥾 Capanna Ghezzi, a piedi da Castelluccio')])] + [x for x in l[1:] if x not in via]
REG.append(OrderedDict([('codice', 'V33'), ('data', '2026-12-26'), ('cosa', "Via i sette sentieri di prima (Lago di Pilato, Vettore, Monte Lieto, Cima del Lago, Macchialta, Pian Grande, Monte Abuzzago) e le loro nove giornate. Al loro posto Capanna Ghezzi, Macereto giro lungo e Rifugio Belvedere, con una giornata ciascuno (extra:7, extra:8, extra:9). Proposta 1: Ghezzi e Cascia; Proposta 2, ora «Boschi e pascoli»: Macereto e Visso; Proposta 3 uguale; Proposta 4: Belvedere. I codici vecchi restano ritirati, con la loro sostituta, e i posti nei link non si riusano."),
    ('perche', "Claudio, 26/12: «comunque sentieri segnalati, battuti da persone e non all'Indiana Jones»; «per i proposti manterrei 4 se possibile, magari rivedendone uno»."), ('fonte', '/mnt/project-files/controllo_divieti_26dic/VALUTAZIONE_SENTIERI.md e DATI_TRE_CAMMINATE.md ; google-maps')]))
# ---------- V34 (26/12/2026): lo Scoglio di Roccaporena, gradini e orari per stagione
sost(S['pl-roccaporena']['racconto'], 'descrizione', 'una scalinata (circa 350 gradini)', 'una scalinata (circa 320 gradini, larghi ma scivolosi se piove)')
sost(S['pl-roccaporena']['racconto'], 'da_sapere', 'Lo Scoglio è aperto tutti i giorni dalle 6 alle 21;', 'Lo Scoglio è aperto dalle 6 alle 21 da aprile a ottobre, dalle 7 alle 18 da novembre a marzo;')
sost(G['moto:3']['momenti'][1], 'testo', 'Circa 350 gradini fino alla cappellina, con la valle sotto. Aperto dalle 6 alle 21.', 'Circa 320 gradini fino alla cappellina, con la valle sotto. Da aprile a ottobre è aperto dalle 6 alle 21.')
l_ = [c for c in S['pl-roccaporena']['collegamenti_scritti'] if c['a'] == '#prg-moto']; assert len(l_) == 1
S['pl-roccaporena']['collegamenti_scritti'].insert(0, OrderedDict([('a', '#prg-classico'), ('testo', {'it': 'Proposta 1 · Il classico, giorno 4'})]))
REG.append(OrderedDict([('codice', 'V34'), ('data', '2026-12-26'), ('cosa', "Scoglio di Roccaporena: circa 320 gradini (prima 350) e orari per stagione, 6-21 da aprile a ottobre e 7-18 da novembre a marzo."), ('perche', "Il sito dava 6-21 tutto l'anno: è l'orario della bella stagione."), ('fonte', 'https://roccaporena.com/info-utili-orari-roccaporena/ (riletto il 26/12/2026) ; gradini: Tripadvisor, maggio 2025')]))
doc['registro_modifiche'] = REG
with open(sys.argv[2], 'w', encoding='utf-8') as f:
    f.write('# Base dati del viaggio di Walter e Manola nei Sibillini.\n# Formato: Giftrip, il modello logico (31 entità). Ogni dato compare una volta sola.\n# Il sito si genera da qui: tools/dati/genera.py e tools/dati/scrivi.js. Non modificare i dati nell\'HTML.\n# Le correzioni alla versione 1 sono in registro_modifiche, in fondo.\n')
    yaml.dump(doc, f, Dumper=D, allow_unicode=True, sort_keys=False, width=200)
print('correzioni applicate:', ', '.join(r['codice'] for r in REG))
