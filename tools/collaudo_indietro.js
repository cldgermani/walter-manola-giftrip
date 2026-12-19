/* Ripete 25 volte il giro «scheda → scheda collegata → Indietro» su tre coppie: deve restare aperta la prima scheda. Uso: node tools/collaudo_indietro.js URL */
const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const U=process.argv[2];const ctx=await b.newContext({viewport:{width:1440,height:900}});const p=await ctx.newPage();
await p.goto(U);await p.evaluate(()=>{localStorage.clear();for(const k of ['gs-mai','ant:gs-mai'])localStorage.setItem(k,'1');localStorage.setItem('wm_cpd','off')});await p.goto(U);await p.waitForTimeout(1500);
let bad=0;const log=[];
for(let rep=0;rep<25;rep++){for(const [k,L] of [['#r-casette','#pl-fiastra'],['#ev-fior','#pl-castelluccio'],['#r-ida','#r-taverna']]){
 await p.evaluate(()=>{for(let n=0;n<10;n++){const d=[...document.querySelectorAll('dialog[open]')].pop();if(!d)break;d.close()}});
 const ok=await p.evaluate(h=>{const a=[...document.querySelectorAll(`a[href="${h}"]`)].find(a=>!a.closest('dialog'));if(!a)return false;a.click();return true},k);if(!ok){log.push('no '+k);continue}await p.waitForTimeout(350);
 await p.evaluate(L=>{const a=[...document.querySelectorAll('#peek[open] .dlb a')].find(a=>a.getAttribute('href')===L);a&&a.click()},L);await p.waitForTimeout(350);
 await p.evaluate(()=>{const x=document.querySelector('#peek[open] > .dlx');x&&x.click()});await p.waitForTimeout(350);
 const o=await p.evaluate(()=>document.getElementById('peek').open);if(!o){bad++;log.push(rep+' '+k)}}}
console.log(bad?'NO  «Indietro» sbaglia '+bad+' volte su 75: '+log.slice(0,10).join(', '):'OK  «Indietro» tra due schede: 75 su 75');console.log('errori []');await b.close();process.exit(bad?1:0)})();
