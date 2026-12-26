#!/usr/bin/env python3
# Riepilogo PDF (26/12/2026, segnalato da Claudio: a pagina 5 due foto erano riquadri bianchi nel suo lettore).
# Nessuna foto dentro un /Pattern (certi lettori non la disegnano), le foto attese in ogni pagina, 5 pagine, nessuna scritta oltre il foglio, la frase su Sant'Eutizio intera.
# Uso: python3 tools/collaudo_riepilogo.py file.pdf
import re, sys, pymupdf
FOTO = {2: 4, 3: 4, 4: 8, 5: 4}  # foto da almeno 200 pixel, pagina per pagina
d = pymupdf.open(sys.argv[1]); male = 0
def ok(c, t):
    global male; print('ok' if c else 'NO', t); male += not c
def dentro(x, visti, motivo=False):  # oggetti raggiungibili dalle risorse, segnando se si passa da un motivo a riquadri
    if (x, motivo) in visti: return
    o = re.sub(r'/(Parent|StructParents?|Annots) *(\d+ 0 R|\[[^\]]*\])', '', d.xref_object(x, compressed=True))
    motivo = motivo or '/PatternType 1' in o; visti.add((x, motivo))
    for r in re.findall(r'(\d+) 0 R', o): dentro(int(r), visti, motivo)
ok(len(d) == 5, f'5 pagine ({len(d)})')
for n, p in enumerate(d, 1):
    v = set(); dentro(p.xref, v)
    foto = {x for x, _ in v if d.xref_get_key(x, 'Subtype')[1] == '/Image' and int(d.xref_get_key(x, 'Width')[1]) >= 200 and int(d.xref_get_key(x, 'Height')[1]) >= 50}
    persi = [x for x, m in v if m and x in foto]
    ok(not persi, f'pagina {n}: nessuna foto dentro un motivo {persi or ""}')
    if n in FOTO:
        buone = [i for i in p.get_image_info(xrefs=True) if i['xref'] and i['width'] >= 200 and (pymupdf.Rect(i['bbox']) & p.rect).get_area() > 2000]
        ok(len(buone) >= FOTO[n], f'pagina {n}: {FOTO[n]} foto messe come immagini normali ({len(buone)})')
    fuori = [w[4] for w in p.get_text('words', clip=pymupdf.INFINITE_RECT()) if not p.rect.contains(pymupdf.Rect(w[:4]))]
    ok(not fuori, f'pagina {n}: nessuna scritta fuori dal foglio {fuori[:5] or ""}')
ok("È in restauro: chiedete prima se si entra." in ' '.join(d[3].get_text().split()), "pagina 4: la frase su Sant'Eutizio è intera")
sys.exit(1 if male else 0)
