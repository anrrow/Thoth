function setupRadio(){
 const audio=new Audio()
 audio.preload='none'
 let history=disk('history')||[], liked=disk('liked')||[]
 let queue=demo?demoSongs():history, track=queue[0], mode=demo?'雪夜选曲':'最近播放',cached=[],run=0,query=0,stall,attempt=0
 const clean=()=>{
  clearTimeout(stall)
  audio.onerror=audio.onwaiting=audio.onplaying=audio.onended=audio.onpause=null
  audio.pause();audio.removeAttribute('src');audio.load();$('#play').innerHTML=icon('play')
 }
 cleanups.push(()=>{run++;query++;clean()})
 const macro=k=>demo?({user:'Aria',char:'Noel'}[k]||''):substitudeMacros('{{'+k+'}}')
 function profile(){
  const u=macro('user'),c=macro('char')
  $('#pair').innerHTML=['user','char'].map((k,i)=>{
   const src=macro(k+'AvatarPath')
   const safe=src&&!src.includes('{{')&&/^(https?:|blob:|data:image|\.?\/|[\w%-]+\/)/i.test(src)
   return '<div class="face">'+esc(Array.from(i?c:u)[0])+(demo?portrait(i):safe?'<img alt="" src="'+esc(new URL(src,W.location.href).href)+'">':'')+'</div>'
  }).join('')
  root.querySelectorAll('.face img').forEach(img=>img.onerror=()=>img.remove())
  $('#names').textContent=u+'  &  '+c
 }
 $('#radio').innerHTML=`<div class="duo"><div id="pair"></div><b id="names"></b></div>
 <form id="search"><input required maxlength="100" type="search" placeholder="搜索歌名、歌手"><button aria-label="搜索">${icon('search')}</button></form>
 <div class="card player"><div class="line"><div class="art">${icon('wave')}</div><div class="meta"><b id="title"></b><small id="artist"></small></div>${btn('love','heart','收藏')}</div>
 <input type="range" id="seek" min="0" max="1000" value="0" aria-label="进度"><div class="line"><small id="elapsed">0:00</small><small id="state"></small><small id="total">0:00</small></div>
 <div class="controls">${btn('prev','prev','上一首')+btn('play','play','播放或暂停')+btn('next','next','下一首')}</div></div>
 <div class="shelves"><button id="likes">${icon('heart')}收藏</button><button id="recent">${icon('clock')}最近播放</button></div>
 <div class="line"><b id="mode"></b><small id="amount"></small></div><div id="songs" class="card"></div>
 <p>搜索会将关键词发送给 GD 音乐台、Audius、Archive 和 Apple。网易云曲目可通过 Meting 备用解析。试听曲目已标明。</p>`
 profile()
 if(!demo)on(tavern_events.CHAT_CHANGED,profile)
 const state=s=>$('#state').textContent=s
 const time=n=>isFinite(n)?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'0:00'
 function draw(){
  $('#title').textContent=track?.title||'选一首歌'
  $('#artist').textContent=track?track.artist+' · '+track.from:'一起听听吧'
  $('#love').innerHTML=icon('heart',track&&liked.some(x=>same(x,track)))
  $('#mode').textContent=mode
  $('#amount').textContent=queue.length+' 首'
  $('#songs').innerHTML=queue.map((t,i)=>`<button data-song="${i}"><small>${track&&same(t,track)?icon('wave'):String(i+1).padStart(2,'0')}</small><div class="meta"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></div><small>${esc(t.from)}</small></button>`).join('')||'<p>这里还没有歌曲</p>'
 }
 function save(k,items){
  if(!demo)try{disk(k,items)}catch{note('本机存储空间不足')}
 }
 $('#search').onsubmit=async e=>{
  e.preventDefault()
  const q=$('#search input').value.trim()
  if(!q)return
  const n=++query
  queue=[];cached=[];mode='正在搜索…';draw()
  let ok=0
  await Promise.all(Object.keys(sources).map(async s=>{
   try{
    const rows=await lookup(s,q)
    if(dead||n!==query)return
    ok++;cached.push(...rows)
    for(const row of rows){
     const index=queue.findIndex(x=>same(x,row))
     if(index<0)queue.push(row)
     else if(queue[index].from==='Apple 试听')queue[index]=row
    }
    const score=t=>(norm(t.title)===norm(q)?0:norm(t.artist)===norm(q)?4:8)+['GD','Audius','Apple 试听','Archive'].indexOf(t.from)
    queue.sort((a,b)=>score(a)-score(b))
    draw()
   }catch{}
  }))
  if(n===query&&!dead){mode=queue.length?'搜索结果':ok?'没有找到，换个关键词':'音源暂不可用';draw()}
 }
 async function start(t){
  if(!t)return
  const n=++run
  clean();track=t;draw()
  const valid=()=>!dead&&n===run
  const fallback=Object.keys(sources).filter(s=>s!==t.from).sort((a,b)=>Number(a==='Apple 试听')-Number(b==='Apple 试听'))
  if(t.from==='GD'&&t.source==='netease')fallback.unshift('Meting')
  async function next(first=false){
   if(!valid())return
   const ticket=++attempt
   clean()
   const s=first?t.from:fallback.shift()
   if(!s||(!first&&t.from==='示例')){state('暂时无法播放');$('#play').innerHTML=icon('play');return}
   state((first?'连接 ':'换源 ')+s)
   const active=()=>valid()&&ticket===attempt
   try{
    const item=first?t:s==='Meting'?{...t,from:s}:cached.find(x=>x.from===s&&same(t,x))||(await lookup(s,t.title+' '+t.artist)).find(x=>same(t,x))
    if(!active())return
    if(!item)return next()
    const url=demo&&s==='示例'?item.url:await resolveTrack(item)
    if(!active())return
    const fail=()=>{if(active())next()}
    audio.onerror=fail
    audio.onwaiting=()=>{clearTimeout(stall);stall=setTimeout(fail,11000)}
    audio.onplaying=()=>{
     if(!active())return
     clearTimeout(stall)
     track=item;state(s);$('#play').innerHTML=icon('pause',true)
     history=[item,...history.filter(x=>!same(x,item))].slice(0,30)
     save('history',history);draw()
    }
    audio.onpause=()=>{clearTimeout(stall);$('#play').innerHTML=icon('play')}
    audio.onended=()=>step(1)
    audio.src=url;audio.onwaiting()
    await audio.play()
   }catch(e){
    if(!active())return
    if(e.name==='NotAllowedError'){clearTimeout(stall);state('请再点播放');return}
    next()
   }
  }
  next(true)
 }
 function step(d){
  if(!queue.length)return
  const i=queue.findIndex(x=>track&&same(x,track))
  start(queue[i<0?0:(i+d+queue.length)%queue.length])
 }
 $('#play').onclick=()=>{
  if(!audio.src)return start(mode==='搜索结果'?queue[0]:track||queue[0])
  if(!audio.paused)audio.pause()
  else audio.play().catch(()=>start(track))
 }
 $('#prev').onclick=()=>step(-1)
 $('#next').onclick=()=>step(1)
 $('#seek').oninput=e=>{if(isFinite(audio.duration))audio.currentTime=audio.duration*e.target.value/1000}
 audio.ontimeupdate=()=>{
  $('#elapsed').textContent=time(audio.currentTime);$('#total').textContent=time(audio.duration)
  $('#seek').value=audio.currentTime/audio.duration*1000||0
 }
 $('#songs').onclick=e=>{const i=e.target.closest('button')?.dataset.song;if(i!=null)start(queue[i])}
 $('#likes').onclick=()=>{query++;queue=liked;mode='我的收藏';draw()}
 $('#recent').onclick=()=>{query++;queue=history;mode='最近播放';draw()}
 $('#love').onclick=()=>{
  if(!track)return
  liked=liked.some(x=>same(x,track))?liked.filter(x=>!same(x,track)):[track,...liked]
  save('liked',liked)
  if(mode==='我的收藏')queue=liked
  draw()
 }
 draw()
}
