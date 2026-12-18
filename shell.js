const demo = typeof getLoadedPresetName !== 'function' && window.__LUNE_PREVIEW__ === true
const W = demo ? window : window.parent, D=W.document
const frame=window.frameElement, key='lune-companion-v1'
const current=()=>demo?'月下叙事 · 示例':getLoadedPresetName()
const preset=current()
const old=D.getElementById(key)
old?.dispatchEvent(new W.Event('lune-exit'))
old?.remove()
const host=D.createElement('div')
host.id=key
host.style.cssText='all:initial!important;display:block!important;position:fixed!important;inset:0!important;pointer-events:none!important;z-index:2147483000!important;overflow:visible!important;transform:none!important'
const root=host.attachShadow({mode:'open'})
D.documentElement.append(host)
const $=s=>root.querySelector(s)
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const scope=demo?'demo':'site'
const storage=(()=>{
 try{return W.SillyTavern?.getContext()?.accountStorage??W.localStorage}
 catch{if(!demo)throw Error('月汐无法读取存储');const m=new Map();return {getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)}}
})()
function disk(k,value){
 const name=key+scope+k
 if(value!==undefined) storage.setItem(name,JSON.stringify(value))
 return JSON.parse(storage.getItem(name)||'null')
}
const prefs=disk('prefs')||{dark:W.matchMedia('(prefers-color-scheme:dark)').matches}
const cleanups=[]
let dead=false, ticker, toastTimer
function dispose(){
 if(dead)return
 dead=true
 W.clearInterval(ticker)
 W.clearTimeout(toastTimer)
 host.remove()
 for(const fn of cleanups.splice(0))try{fn()}catch{}
}
host.addEventListener('lune-exit',dispose)
for(const type of ['pagehide','unload']){
 window.addEventListener(type,dispose,{once:true})
 cleanups.push(()=>window.removeEventListener(type,dispose))
}
if(frame){
 const observer=new W.MutationObserver(()=>{if(!frame.isConnected)dispose()})
 observer.observe(D.documentElement,{subtree:true,childList:true})
 cleanups.push(()=>observer.disconnect())
}
function on(type,fn){
 if(!demo&&type){
  eventOn(type,fn)
  cleanups.push(()=>eventRemoveListener(type,fn))
 }
}
if(!demo){
 on(tavern_events.OAI_PRESET_CHANGED_AFTER,dispose)
 on(tavern_events.PRESET_CHANGED,d=>{if(d?.apiId==='openai'||current()!==preset)dispose()})
}
function note(t){
 $('#note').textContent=t
 W.clearTimeout(toastTimer)
 toastTimer=W.setTimeout(()=>$('#note').textContent='',3000)
}
const paths={
 close:'M6 6L18 18M6 18L18 6',sun:'M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 moon:'M21 14A9 9 0 0 1 10 3A9 9 0 1 0 21 14Z',
 wave:'M3 10v4M7 6v12M11 3v18M15 8v8M19 5v14M23 11v2',
 stack:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 shield:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8 11l3 3 5-5',
 heart:'M12 21L3 12C-3 4 8 0 12 7C16 0 27 4 21 12Z',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M16 16l5 5',
 play:'M7 4L20 12 7 20Z',pause:'M7 5v14h3V5zM15 5v14h3V5z',
 next:'M5 5l11 7-11 7zM19 5v14',prev:'M19 5L8 12l11 7zM5 5v14',
 trash:'M3 6h18M9 3h6M6 6l1 15h10l1-15M10 10v7M14 10v7'
}
function icon(k,fill=false){return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" fill="'+(fill?'currentColor':'none')+'"><path d="'+paths[k]+'"/></svg>'}
function btn(id,k,label){return '<button id="'+id+'" aria-label="'+label+'" title="'+label+'">'+icon(k)+'</button>'}
function toggle(label,checked,attr){return '<button role="switch" aria-checked="'+checked+'" '+attr+'><span>'+esc(label)+'</span><i></i></button>'}

