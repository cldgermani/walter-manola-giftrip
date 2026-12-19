// estrae i letterali dei dati dall'HTML del sito (senza eseguirlo) e li salva in JSON
const fs=require('fs'),vm=require('vm');
const s=fs.readFileSync(process.argv[2],'utf8');
const want=process.argv.slice(4);
function litEnd(i){ // i = index of [ or {; handles strings, template, regex roughly
  let st=[],j=i,q=null;
  for(;j<s.length;j++){const c=s[j];
    if(q){if(c==='\\'){j++;continue}if(c===q)q=null;continue}
    if(c==='"'||c==="'"||c==='`'){q=c;continue}
    if('[{('.includes(c))st.push(c);else if(']})'.includes(c)){st.pop();if(!st.length)return j+1}}
  return -1}
const out={},err={};
for(const name of want){
  const re=name.startsWith('@')?new RegExp(name.slice(1)+'\\s*([\\[{])','g'):new RegExp('(?:const|let|var|window\\.)\\s*'+name.replace('$','\\$')+'\\s*=\\s*([\\[{])','g');let m,found=0;
  while((m=re.exec(s))){const a=m.index+m[0].length-1,b=litEnd(a);const src=s.slice(a,b);
    try{const v=vm.runInNewContext('('+src+')',{});(out[name]=out[name]||[]).push({pos:a,v});found++}catch(e){(err[name]=err[name]||[]).push({pos:a,e:e.message,src:src.slice(0,200)})}}
  if(!found&&!err[name])err[name]=['non trovato']}
fs.writeFileSync(process.argv[3],JSON.stringify(out,null,1));
console.log('ok',Object.keys(out).map(k=>k+'×'+out[k].length).join(' '));console.log('err',JSON.stringify(err,null,1).slice(0,3000));
