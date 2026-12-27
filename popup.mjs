import {sources,selectRows,csv,query,shortlist} from './core.mjs';
const el=id=>document.getElementById(id);
let rows=[];
sources.forEach(([name],i)=>el('source').add(new Option(name,i)));
el('source').onchange=()=>{
  el('field').textContent=sources[el('source').value][3];
  el('term').value='';
};
el('source').onchange();
async function load(read,label){
  original=[]; rows=[];
  el('preview').textContent='';
  const controls=document.querySelectorAll('button,input,select');
  controls.forEach(c=>c.disabled=true);
  el('status').textContent='Loading…';
  try{
    const result=await read();
    if(!result){el('status').textContent='Cancelled.';return;}
    original=result; current=label;
    render();
  } catch(e){
    el('status').textContent=e instanceof SyntaxError?'Invalid JSON.':e.message;
  } finally {
    controls.forEach(c=>c.disabled=false);
    el('csv').disabled=el('json').disabled=!rows.length;
  }
}
let original=[],current='';
function render(){
  rows=[];
  el('preview').textContent='';
  try{
    const ranked=el('filter').checked;
    const {matches,missing}=ranked?shortlist(original,...['fans','likes','ratio'].map(id=>el(id).valueAsNumber)):{matches:original,missing:0};
    rows=matches;
    el('status').textContent=current+' · '+rows.length+' of '+original.length+' unique rows'+(ranked?' · '+missing+' without usable counts':'')+'. Preview of first row:';
    if(rows.length) el('preview').textContent=JSON.stringify(rows[0],null,2).slice(0,2500);
  }catch(e){el('status').textContent=e.message;}
  el('csv').disabled=el('json').disabled=!rows.length;
}
for(const field of ['filter','fans','likes','ratio']) el(field).oninput=render;
el('demo').onclick=()=>load(()=>selectRows([{id:'01',title:'帐篷清单',author:{followers:550},metrics:{likes:180,favorites:32}},{id:'02',title:'营地随拍'}]),'Sample');
el('open').onclick=()=>el('file').click();
el('file').onchange=()=>{
  const file=el('file').files[0];
  el('file').value='';
  if(file) load(async()=>{
    if(file.size>5000000) throw Error('Choose a file under 5 MB.');
    return selectRows(JSON.parse(await file.text()));
  },'Local file');
};
el('run').onclick=()=>{
  const key=el('key').value;
  el('key').value='';
  load(()=>query(el('source').value,el('term').value,key,el('limit').value,msg=>window.confirm(msg)),sources[el('source').value][0]);
};
for (const format of ['csv','json']) el(format).onclick=()=>{
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([format==='csv'?csv(rows):JSON.stringify(rows,null,2)],
    {type:format==='csv'?'text/csv;charset=utf-8':'application/json'}));
  link.download='onefeedapi-'+Date.now()+'.'+format;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),10000);
};
