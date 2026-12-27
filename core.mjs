export const sources = [
  ['RedNote · Notes','xiaohongshu/notes/search','query','Product or keyword'],
  ['RedNote · Comments','xiaohongshu/notes/comments/list','id','Note ID'],
  ['Douyin · Videos','douyin/videos/search','query','Topic or keyword'],
  ['Douyin · Comments','douyin/videos/comments/list','id','Video ID'],
  ['WeChat · Articles','wechat_mp/accounts/articles/list','id','Official Account ID']
];

export function selectRows(body) {
  const rows = body?.data?.items ?? body?.items ?? body;
  if (!Array.isArray(rows) || rows.some(r=>!r || typeof r!=='object'||Array.isArray(r)))
    throw Error('Choose a JSON array or a response with data.items.');
  const ids = new Set();
  return rows.filter(row=>{
    if (typeof row.id==='number' && !Number.isSafeInteger(row.id)) throw Error('Use quoted strings for long IDs.');
    if (row.id==null || row.id==='') return true;
    if (ids.has(String(row.id))) return false;
    ids.add(String(row.id));
    return true;
  });
}

export function cell(value) {
  return value==null ? '' : typeof value==='object' ? JSON.stringify(value) : String(value);
}
export function csv(rows) {
  const fields = [...new Set(rows.flatMap(Object.keys))];
  function quote(value) {
    let t = cell(value);
    if (typeof value==='string' && (/^[\s\u0000-\u001f]*[=+@\-＝＋＠－]/u.test(t)||/^[\t\r\n]|^0\d+$|^\d{15,}$/.test(t))) t="'"+t;
    return '"'+t.replaceAll('"','""')+'"';
  }
  return '\uFEFF'+[fields,...rows.map(r=>fields.map(f=>Object.hasOwn(r,f)?r[f]:null))]
    .map(row=>row.map(quote).join(',')).join('\r\n');
}

export function shortlist(rows, maxFollowers, minLikes, ratio) {
  if (![maxFollowers,minLikes,ratio].every(n=>Number.isFinite(n)&&n>0))
    throw Error('Use positive limits.');
  const matches=[];
  let missing=0;
  for (const row of rows) {
    const fans=row.author?.followers, likes=row.metrics?.likes;
    if (!Number.isSafeInteger(fans)||fans<=0||!Number.isSafeInteger(likes)||likes<0) {
      missing++;
      continue;
    }
    if (fans<=maxFollowers && likes>=minLikes && likes/fans>=ratio)
      matches.push({...row,likes_per_follower:likes/fans});
  }
  return {matches:matches.sort((a,b)=>b.likes_per_follower-a.likes_per_follower),missing};
}

export async function query(index,input,token,cap,approve,send=fetch) {
  const source=sources[index];
  if (!source || !input.trim() || !token.trim() || !/^(0\.\d{1,6}|1(?:\.0{1,6})?)$/.test(cap) || Number(cap)<=0)
    throw Error('Enter a value, API key and a USD limit above 0 and up to 1.');
  const url=new URL('https://onefeedapi.com/v1/'+source[1]);
  url.searchParams.set(source[2],input.trim());
  if (!approve(source[0]+' · One request up to $'+cap+' USD. A successful empty page may cost money. Continue?')) return null;
  const res=await send(url,{credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',
    signal:AbortSignal.timeout(45000),headers:{'X-Source':'browser-exporter',Authorization:'Bearer '+token.trim(),'X-Max-Price':cap,'Idempotency-Key':crypto.randomUUID()}});
  if(!res.ok) throw Error('HTTP '+res.status+' — check your key, input and spending limit.');
  return selectRows(await res.json());
}
