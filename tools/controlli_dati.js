// Controlli della coerenza che vengono dalla base dati (19/12/2026 notte). Sono gli errori che tornavano:
//  1. link a metà nome («Ristorante Il [Castoro]»)
//  2. il copilota parla solo del momento che state guardando (niente ristoranti di altri momenti)
//  3. le chiusure seguono la data: il giorno di chiusura lo dice, gli altri giorni no
//  4. la stessa frase non compare due volte nello stesso momento
//  5. i giri si chiamano come la loro scheda
//  6. «Scegli per il giorno N» ha la bussola
//  7. «Dove mangerete» contiene tutti i ristoranti delle giornate, «Da prenotare» quelli da prenotare
// Uso: node tools/controlli_dati.js http://127.0.0.1:8791/index.html
const {chromium, devices} = require('playwright');
const U = process.argv[2];
const ERR = []; let N = 0;
const ko = (dove, cosa) => { ERR.push(dove + ': ' + cosa); };
async function page(b, dev) {
  const p = await (await b.newContext(dev === 'pc' ? {viewport: {width: 1440, height: 900}} : {...devices['Pixel 7']})).newPage();
  p.on('pageerror', e => ko(dev, 'errore JS ' + e.message));
  await p.goto(U); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('gs-mai', '1'); localStorage.setItem('ant:gs-mai', '1') });
  await p.goto(U + '#x'); await p.waitForTimeout(1500);
  await p.evaluate(() => { document.documentElement.classList.remove('gs-lock'); const g = document.getElementById('gs'); if (g) g.remove() });
  return p;
}
// nel browser: controlla i momenti visibili di una giornata dentro root
const CHECK = ([rootSel, wd, dove]) => new Promise(async res => {
  const out = []; const root = document.querySelector(rootSel); if (!root) return res(['manca ' + rootSel]);
  const R = window.__R, C = window.__CMP, CL = C.CLOSE, WDN = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  const short = k => R[k].n.replace(/^(Ristorante|Osteria|Agriturismo) /, '').replace(/^(Il|La|Le|Da) /, '');
  const sent = t => t.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s.length > 12);
  // 1. link a metà nome
  root.querySelectorAll('a.rnt').forEach(a => { const pv = a.previousSibling; if (pv && pv.nodeType === 3 && /\b(Ristorante|Osteria|Agriturismo|Trattoria)\s$|(^|[^a-zà.] ?)(Il|La|Le)\s$/.test(pv.data) && !/^(Ristorante|Osteria|Il|La|Le|Da)\b/.test(a.textContent)) out.push('link a metà nome: «' + pv.data.slice(-12) + '[' + a.textContent + ']»') });
  const lis = [...root.querySelectorAll('ol.gt-vt>li, ol.tl2>li')].filter(l => l.getClientRects().length && !l.closest('.ovside,.cpr'));
  for (const li of lis) {
    const lab = ((li.querySelector('.gt-t,.tm') || {}).textContent || '').trim() + ' ' + ((li.querySelector(':scope>div>b,:scope>.stp>h5') || {}).textContent || '').trim();
    const cards = [...li.querySelectorAll('.rr')].filter(c => c.getClientRects().length && !c.closest('.cl-hid,.gt-rc'));
    const keys = cards.map(c => { const a = c.querySelector('a.rnm[href^="#r-"]'); return a ? a.getAttribute('href').slice(3) : '' }).filter(Boolean);
    // 4. frasi ripetute nello stesso momento (fuori da «Come scegliere», che confronta apposta)
    const ps = [...li.querySelectorAll(':scope>div>p:not(.gt-or), :scope>.stp>p, .rrt small')].filter(e => e.getClientRects().length && !e.closest('.gt-rc,.cl-hid'));
    // la stessa frase due volte nello stesso testo, o nel testo del momento e in una sua scheda (due schede diverse possono dire lo stesso paese)
    const evs = ps.filter(e => !e.closest('.rr')), sms = ps.filter(e => e.closest('.rr'));
    const evS = new Set(evs.flatMap(e => sent(e.textContent)));
    ps.forEach(e => { const l = sent(e.textContent); l.forEach((s, j) => { if (l.indexOf(s) !== j) out.push(`frase ripetuta in «${lab}»: ${s}`) }) });
    sms.forEach(e => sent(e.textContent).forEach(s => { if (evS.has(s)) out.push(`frase nel momento e nella scheda in «${lab}»: ${s}`) }));
    if (!keys.length) continue;
    // 2. il copilota sul momento
    li.scrollIntoView({block: 'start'}); await new Promise(r => setTimeout(r, 350));
    const cpr = (li.closest('dialog,#pov,details') || document).querySelector('.cpr'); if (!cpr) { out.push('nessun copilota per ' + lab); continue }
    const H = (cpr.querySelector('.cprH') || {}).textContent || '';
    const items = [...cpr.querySelectorAll(':scope .cprB>ul>li')].map(x => x.textContent);
    if (!H.includes(((li.querySelector(':scope>div>b,:scope>.stp>h5') || {}).textContent || '').trim())) { out.push(`copilota non sul momento: «${lab}» ma la testata dice «${H}»`); continue }
    Object.keys(R).forEach(k => { if (keys.includes(k)) return; items.forEach(t => { if (t.includes(short(k)) && !keys.some(x => t.includes(short(x)))) out.push(`copilota su «${lab}» parla di ${R[k].n}: «${t}»`) }) });
    // 3. chiusure e data
    const k0 = keys[0];
    if (wd != null && CL[k0] != null) {
      const all = items.join(' ');
      if (CL[k0] === wd && !/chius/.test(all)) out.push(`${R[k0].n} è chiuso il ${WDN[wd]} ma il copilota su «${lab}» non lo dice`);
      if (CL[k0] !== wd && new RegExp(WDN[wd] + ' è chius').test(all)) out.push(`il copilota su «${lab}» dice chiuso di ${WDN[wd]}: ${all}`);
      if (CL[k0] !== wd && li.textContent.includes('Chiuso il ' + WDN[CL[k0]] + ':') && ps.some(e => e.textContent.includes('Chiuso il ' + WDN[CL[k0]]))) out.push(`con la data (${WDN[wd]}) in «${lab}» resta la chiusura di un altro giorno`);
    }
    if (wd == null && CL[k0] != null && !items.join(' ').includes('chiude il ' + WDN[CL[k0]])) out.push(`senza data il copilota su «${lab}» non dice che ${R[k0].n} chiude il ${WDN[CL[k0]]}`);
  }
  // 5. nomi dei giri
  root.querySelectorAll('.gt-va a.rnm[href^="#giro-"]').forEach(a => { const n = window.__ANAME(a.getAttribute('href').slice(1)); if (!a.textContent.includes(n)) out.push('giro chiamato «' + a.textContent.trim() + '» invece di «' + n + '»') });
  res(out.map(x => dove + ' · ' + x));
});
(async () => {
  const b = await chromium.launch();
  for (const dev of ['tel', 'pc']) {
    const p = await page(b, dev);
    const wdOf = (date, i) => { if (!date) return null; const d = new Date(date + 'T12:00:00'); d.setDate(d.getDate() + i); return d.getDay() };
    // le proposte, giorno per giorno, senza data e con due date
    for (const date of ['', '2027-06-02', '2027-06-03']) {
      await p.evaluate(date => { const d = document.getElementById('cmpdate'); d.value = date; d.dispatchEvent(new Event('change')) }, date);
      for (let pi = 0; pi < 4; pi++) for (let dj = 0; dj < 4; dj++) {
        await p.evaluate(([pi, dj]) => { if (typeof closeP === 'function') try { closeP() } catch (e) {} ; const c = document.querySelectorAll('.card.pg')[pi]; c.querySelectorAll('.pgdb')[dj].click() }, [pi, dj]);
        await p.waitForTimeout(700);
        // la finestra della proposta: la data vale solo se la proposta è il vostro viaggio; qui controllo senza data, e con data nel compositore
        if (!date) { (await p.evaluate(CHECK, ['#pov', null, `${dev} P${pi + 1} g${dj + 1}`])).forEach(x => ERR.push(x)); N++ }
      }
      await p.evaluate(() => { try { closeP() } catch (e) {} });
      if (!date) continue;
      // il compositore con una proposta intera, giorno per giorno, con la data
      for (let pi = 0; pi < 4; pi++) {
        const sel = await p.evaluate(pi => { const ks = ['classico', 'cime', 'moto', 'lento'][pi]; return [0, 1, 2, 3].map(i => __CMP.ALIAS[ks + ':' + i] || ks + ':' + i) }, pi);
        await p.evaluate(sel => { __CMP._set(sel); __CMP.draw() }, sel); await p.waitForTimeout(300);
        for (let s = 0; s < 4; s++) {
          await p.evaluate(s => { const o = [...document.querySelectorAll('#cmpg .cmo.on')][s]; o.querySelector('.cdet').click() }, s); await p.waitForTimeout(700);
          (await p.evaluate(CHECK, ['#cmpdlg', wdOf(date, s), `${dev} compositore P${pi + 1} g${s + 1} ${date}`])).forEach(x => ERR.push(x)); N++;
          await p.evaluate(() => document.getElementById('cmpdlg').close());
        }
      }
    }
    // 6. la bussola su «Scegli per il giorno N»
    await p.evaluate(() => { __CMP._set(['classico:0', 'classico:1', 'classico:2', 'classico:3']); __CMP.draw() });
    const bus = await p.evaluate(() => new Promise(r => { const o = [...document.querySelectorAll('#cmpg .cmo:not(.on):not(.off) .cdet')][0]; /* una giornata sceglibile: quelle «già nel giorno N» non hanno «Scegli» */ o.click(); setTimeout(() => { const s = document.querySelector('#cmpdlg .sv2'); r(s ? getComputedStyle(s, '::before').content : 'manca'); document.getElementById('cmpdlg').close() }, 600) }));
    if (!bus.includes('🧭')) ko(dev, '«Scegli per il giorno» senza bussola (' + bus + ')');
    // 7. «Dove mangerete» e «Da prenotare»
    const dm = await p.evaluate(() => __PRG.map((pr, i) => { const fr = new Set(); pr.dev.forEach(d => d.forEach(e => { const r = e[3].find(a => a[0] === 'r'); if (r) fr.add(r[1]) })); const shown = [...document.querySelectorAll('.card.pg')[i].querySelectorAll('.pge a')].map(a => a.getAttribute('href').slice(3)); return [i, [...fr].filter(k => !shown.includes(k)), pr.bk.filter(k => !shown.includes(k))] }));
    dm.forEach(([i, a, c]) => { if (a.length) ko(dev, `Proposta ${i + 1}: «Dove mangerete» non ha ${a.join(', ')}`); if (c.length) ko(dev, `Proposta ${i + 1}: da prenotare ma non in «Dove mangerete»: ${c.join(', ')}`) });
    await p.context().close();
  }
  await b.close();
  const u = [...new Set(ERR)];
  console.log('giornate controllate:', N);
  u.slice(0, 80).forEach(x => console.log('NO ' + x));
  console.log(u.length ? `errori: ${u.length}` : 'ok: controlli della base dati superati');
  process.exit(u.length ? 1 : 0);
})();
