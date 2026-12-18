const requests=new Set()
async function json(url,params={}){
 const ctl=new AbortController()
 requests.add(ctl)
 const timer=setTimeout(()=>ctl.abort(),6500)
 try{
  const u=new URL(url)
  for(const [k,v] of Object.entries(params))u.searchParams.set(k,v)
  const res=await fetch(u,{signal:ctl.signal,credentials:'omit',referrerPolicy:'no-referrer'})
  if(!res.ok)throw Error('HTTP '+res.status)
  return await res.json()
 }finally{clearTimeout(timer);requests.delete(ctl)}
}
cleanups.push(()=>requests.forEach(c=>c.abort()))
const gd='https://music-api.gdstudio.xyz/api.php',aud='https://api.audius.co/v1/tracks/'
const sources={
 GD:async q=>(await json(gd,{types:'search',source:'netease',name:q,count:12})).map(x=>({title:x.name,artist:[x.artist].flat().join(' / '),id:x.url_id||x.id,source:x.source||'netease'})),
 Audius:async q=>(await json(aud+'search',{query:q,limit:10})).data.filter(x=>x.is_streamable!==false&&!x.is_stream_gated).map(x=>({title:x.title,artist:x.user.name,id:x.id})),
 'Apple 试听':async q=>(await json('https://itunes.apple.com/search',{term:q,entity:'song',country:'US',limit:12})).results.filter(x=>x.previewUrl).map(x=>({title:x.trackName,artist:x.artistName,id:x.trackId,url:x.previewUrl})),
 Archive:async q=>(await json('https://archive.org/advancedsearch.php',{q:'mediatype:audio AND title:"'+q.replace(/["\\]/g,'')+'" AND format:"VBR MP3"', 'fl[]':'identifier,title,creator',rows:8,output:'json'})).response.docs.map(x=>({title:x.title,artist:String(x.creator||'Archive'),id:x.identifier}))
}
const enc=encodeURIComponent
async function resolveTrack(t){
 let url=t.url
 if(t.from==='Meting')url='https://api.injahow.cn/meting/?server=netease&type=url&id='+enc(t.id)
 if(t.from==='GD')url=(await json(gd,{types:'url',id:t.id,source:t.source,br:320})).url
 if(t.from==='Audius')url=aud+enc(t.id)+'/stream'
 if(t.from==='Archive'){
  const item=await json('https://archive.org/metadata/'+enc(t.id))
  const files=item.files.filter(x=>/\.mp3$/i.test(x.name))
  const f=files.find(x=>norm(x.title)===norm(t.title))||(files.length===1?files[0]:null)
  if(f)url='https://archive.org/download/'+enc(t.id)+'/'+enc(f.name)
 }
 if(!/^https?:\/\//i.test(url))throw Error('缺少音频')
 return url.replace(/^http:/i,'https:')
}
const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[\s\p{P}]/gu,'')
const same=(a,b)=>norm(a.title)===norm(b.title)&&norm(a.artist)===norm(b.artist)
async function lookup(source,q){
 return (await sources[source](q)).filter(x=>x.id&&x.title&&x.artist).map(x=>({...x,from:source}))
}

