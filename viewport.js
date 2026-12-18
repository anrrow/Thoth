// Position against the parent page's visible viewport, never the script iframe.
function setupViewport(){
 const panel=$('aside'),ball=$('#ball'),bar=$('header'),wrap=$('#wrap')
 const vv=W.visualViewport
 const probe=D.createElement('div')
 probe.style.cssText='position:absolute;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)'
 root.append(probe)
 let mobile=false,drag=null,skipClick=false,raf=0
 const positions=new Map()
 const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
 function viewport(){
  const v=vv?.width&&vv.height?vv:null
  const width=v?.width||W.innerWidth,height=v?.height||W.innerHeight
  const style=W.getComputedStyle(probe)
  const pad=k=>parseFloat(style['padding'+k])||0
  const x=(v?.offsetLeft||0)+pad('Left'),y=(v?.offsetTop||0)+pad('Top')
  const w=Math.max(1,width-pad('Left')-pad('Right')),h=Math.max(1,height-pad('Top')-pad('Bottom'))
  mobile=w<=600||W.matchMedia('(pointer:coarse) and (max-width:1024px)').matches
  wrap.classList.toggle('mobile',mobile)
  return {x,y,w,h}
 }
 function place(el,v,width,height,x,y){
  const rect=host.getBoundingClientRect()
  const sx=rect.width/host.offsetWidth||1,sy=rect.height/host.offsetHeight||1
  Object.assign(el.style,{
   left:(clamp(x,v.x,v.x+v.w-width)-rect.left)/sx+'px',
   top:(clamp(y,v.y,v.y+v.h-height)-rect.top)/sy+'px',
   width:width/sx+'px',height:height/sy+'px'
  })
 }
 function layout(){
  if(dead)return
  const v=viewport(),{x,y,w,h}=v
  const b=positions.get(ball),p=positions.get(panel)
  const size=Math.min(48,w,h)
  place(ball,v,size,size,b?.x??x+w-size-10,b?.y??y+h*.36)
  const width=mobile?w-12:Math.min(394,w-24)
  const height=mobile?Math.min(h-12,Math.round(h*.93)):Math.min(805,h-24)
  place(panel,v,width,height,mobile?x+6:p?.x??x+w-width-(demo&&w>1000?w*.12:14),
    mobile?y+h-height-6:p?.y??y+(h-height)/2)
  if(!panel.hidden){
   const r=panel.getBoundingClientRect()
   if(r.width<1||r.height<1||r.right<=x||r.left>=x+w||r.bottom<=y||r.top>=y+h){
    panel.hidden=true;ball.hidden=false
   }
  }
 }
 function queue(){
  if(!raf)raf=W.requestAnimationFrame(()=>{raf=0;layout()})
 }
 function listen(obj,event,fn,capture=false){
  if(!obj)return
  obj.addEventListener(event,fn,capture)
  cleanups.push(()=>obj.removeEventListener(event,fn,capture))
 }
 for(const ev of ['resize','scroll'])listen(vv,ev,queue)
 listen(W,'resize',queue)
 listen(W,'orientationchange',queue)
 cleanups.push(()=>W.cancelAnimationFrame(raf))
 function start(e,el,handle){
  if(e.button!==0||!e.isPrimary||drag)return
  if(el===panel&&(mobile||e.target.closest('button')))return
  skipClick=false
  const r=el.getBoundingClientRect()
  drag={el,id:e.pointerId,left:r.left,top:r.top,x:e.clientX,y:e.clientY,moved:false}
  try{handle.setPointerCapture(e.pointerId)}catch{}
  e.stopPropagation()
 }
 ball.onpointerdown=e=>start(e,ball,ball)
 bar.onpointerdown=e=>start(e,panel,bar)
 listen(W,'pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!drag.moved&&Math.hypot(dx,dy)<5)return
  drag.moved=true
  positions.set(drag.el,{x:drag.left+dx,y:drag.top+dy})
  layout()
 },true)
 function end(e){
  if(!drag||e.pointerId!=null&&e.pointerId!==drag.id)return
  skipClick=drag.el===ball&&drag.moved
  const r=drag.el.getBoundingClientRect()
  if(drag.moved)positions.set(drag.el,{x:r.left,y:r.top})
  drag=null
 }
 for(const ev of ['pointerup','pointercancel','blur'])listen(W,ev,end,true)
 ball.onclick=e=>{if(!skipClick||!e.detail)openPanel(true);skipClick=false}
 layout()
 return ()=>{layout();queue()}
}
