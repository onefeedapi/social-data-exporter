import {sources,selectRows,csv,query} from './core.mjs';
const el=id=>document.getElementById(id);
let rows=[];
sources.forEach(([name],i)=>el('source').add(new Option(name,i)));
el('source').onchange=()=>{
  el('field').textContent=sources[el('source').value][3];
  el('term').value='';
};
el('source').onchange();
async function load(read,label){
  rows=[];
  el('preview').textContent='';
  const controls=document.querySelectorAll('button,input,select');
  controls.forEach(c=>c.disabled=true);
  el('status').textContent='Loading…';
  try{
    const result=await read();
    if(!result){el('status').textContent='Cancelled.';return;}
    rows=result;
    el('status').textContent=label+' · '+rows.length+' rows after ID deduplication. Preview shows the first row.';
    el('preview').textContent=rows.length?JSON.stringify(rows[0],null,2).slice(0,2500):'';
  } catch(e){
    el('status').textContent=e instanceof SyntaxError?'Invalid JSON.':e.message;
  } finally {
    controls.forEach(c=>c.disabled=false);
    el('csv').disabled=el('json').disabled=!rows.length;
  }
}
el('demo').onclick=()=>load(()=>selectRows([{id:'01',title:'帐篷清单',metrics:{likes:80,favorites:32}},{id:'02',title:'营地随拍'}]),'Sample');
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
