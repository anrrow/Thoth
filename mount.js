function landscape(){
 let seed=19
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const mountains=['#aec2d4','#839eb9','#547891','#30506b'].map((color,j)=>{
  let points='',noise=0
  for(let x=0;x<=400;x+=2){
   noise=noise*.9+rand()*6-3
   const y=105+j*33+noise+Math.sin(x/38+j*5)*21+Math.sin(x/11+j*4)*6
   points+=x+','+y.toFixed(1)+' '
  }
  return '<polygon fill="'+color+'" points="0,330 '+points+'400,330"/>'
 }).join('')
 return '<svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice"><circle cx="304" cy="102" r="29" fill="#fff" opacity=".86"/>'+mountains+'</svg>'
}
root.innerHTML=`<style>${css}</style><div id="wrap">
<button id="ball" aria-label="打开月汐">${icon('moon')}</button>
<aside hidden aria-label="月汐"><div id="sky">${landscape()}</div>
<header><b>LUNE<em id="label"></em></b>${btn('theme','moon','切换深浅色')+btn('close','close','收起')}</header>
<main><section id="preset"></section><section id="radio"></section><section id="gate"></section></main>
<nav>${[['preset','stack','预设'],['radio','wave','音悦台'],['gate','shield','守门人']].map(([id,k,name])=>'<button data-tab="'+id+'">'+icon(k)+name+'</button>').join('')}</nav>
<div role="status" id="note"></div></aside></div>`
function theme(){
 if(demo)D.body.classList.toggle('night',!!prefs.dark)
 $('#wrap').classList.toggle('dark',!!prefs.dark)
 $('#theme').innerHTML=icon(prefs.dark?'sun':'moon')
}
function tab(id){
 for(const b of root.querySelectorAll('nav button')){
  const active=id===b.dataset.tab
  b.classList.toggle('on',active)
  $('#'+b.dataset.tab).hidden=!active
  if(active)$('#label').textContent=b.textContent
 }
 $('main').scrollTop=0
 if(id==='preset')refresh(true)
}
function openPanel(open){
 $('aside').hidden=!open
 $('#ball').hidden=open
 if(open)refresh(true)
}
try{
 if(demo&&W.innerWidth>1000)$('#wrap').style.setProperty('--offset','12vw')
 theme()
 setupPresets()
 setupGuard()
 setupRadio()
 tab(demo?'radio':'preset')
 openPanel(demo)
 $('#theme').onclick=()=>{prefs.dark=!prefs.dark;theme();disk('prefs',prefs)}
 $('#close').onclick=()=>openPanel(false)
 const ball=$('#ball')
 let anchor,drag=false
 ball.onpointerdown=e=>{
  drag=false
  const box=ball.getBoundingClientRect()
  anchor={x:e.clientX-box.left,y:e.clientY-box.top,start:e.clientY,left:e.clientX}
  ball.setPointerCapture(e.pointerId)
 }
 ball.onpointermove=e=>{
  if(!anchor)return
  if(Math.hypot(e.clientY-anchor.start,e.clientX-anchor.left)>5)drag=true
  if(!drag)return
  ball.style.top=Math.max(4,Math.min(W.innerHeight-52,e.clientY-anchor.y))+'px'
  ball.style.right=Math.max(4,Math.min(W.innerWidth-52,W.innerWidth-e.clientX+anchor.x-48))+'px'
 }
 ball.onpointerup=ball.onpointercancel=()=>{anchor=null}
 ball.onclick=e=>{if(!drag||!e.detail)openPanel(true)}
 $('nav').onclick=e=>{const id=e.target.closest('button')?.dataset.tab;if(id)tab(id)}
 root.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')openPanel(false)})
 ticker=W.setInterval(()=>{
  if(!host.isConnected||(frame&&!frame.isConnected)||current()!==preset)return dispose()
  if(!$('aside').hidden&&!$('#preset').hidden)refresh()
 },950)
}catch(e){dispose();throw e}
