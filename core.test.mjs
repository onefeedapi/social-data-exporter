import {test} from 'node:test';
import assert from 'node:assert/strict';
import {query,sources,selectRows,csv} from './core.mjs';
test('safe CSV, unicode, quotes, zero and absent cells',()=>{
 const out=csv([{id:'01',name:'猫,"a"',n:0},{id:'12345678901234567',name:' =SUM(1)'}]);
 assert.ok(out.includes('"\'01","猫,""a""","0"'));
 assert.ok(out.endsWith('"\'12345678901234567","\' =SUM(1)",""'));
});
test('first ID wins and missing IDs stay distinct',()=>{
 assert.equal(selectRows({data:{items:[{id:'1'},{id:1},{},{}]}}).length,3);
 assert.throws(()=>selectRows([null]));
 assert.throws(()=>selectRows([{id:9e20}]));
});
test('invalid or cancelled requests never leave the popup',async()=>{
 let sent=0;
 for(const cap of ['2','0','-1','0.0000001','']) await assert.rejects(query(0,'q','demo',cap,()=>true,()=>sent++));
 assert.equal(await query(0,'q','demo','0.01',()=>false,()=>sent++),null);
 assert.equal(sent,0);
});
test('each approved action uses one capped, authenticated GET',async()=>{
 let calls=0;
 for(const [i,[,path,param]] of sources.entries()){
  await query(i,'猫&狗','demo','0.02',()=>true,async(url,o)=>{
   calls++;
   assert.equal(url.origin+url.pathname,'https://onefeedapi.com/v1/'+path);
   assert.equal(url.searchParams.get(param),'猫&狗');
   assert.equal(o.headers['X-Max-Price'],'0.02');
   assert.equal(o.headers.Authorization,'Bearer demo');
   assert.equal(o.redirect,'error');
   return Response.json({data:{items:[]}});
  });
 }
 assert.equal(calls,5);
});
test('no automatic retries on a rejected request',async()=>{
 let calls=0;
 await assert.rejects(query(0,'q','demo','0.01',()=>true,()=>{calls++;return new Response('',{status:402})}),/402/);
 assert.equal(calls,1);
});

import {shortlist} from './core.mjs';
test('local ranking excludes unknown denominators and keeps source intact',()=>{
  const items=[500,0,100,undefined,10001].map(followers=>({author:{followers},metrics:{likes:100}}));
  const result=shortlist(items,10000,100,0.2);
  assert.equal(result.missing,2);
  assert.deepEqual(result.matches.map(x=>x.likes_per_follower),[1,0.2]);
  assert.equal(items[0].likes_per_follower,undefined);
  assert.throws(()=>shortlist(items,NaN,1,1));
});
