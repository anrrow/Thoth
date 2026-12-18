;(()=>{
const css="*{box-sizing:border-box;scrollbar-width:thin;scrollbar-color:#98aaba66 transparent}\n[hidden]{display:none!important}\n#wrap{--ink:#183346;--soft:#4e6578;--border:#ffffffac;--pane:#f4fbff75;--accent:#315c76;--bg:#dfebf4b8;--edge:#53718d26;--shadow:#20436422;color:var(--ink);font:14px/1.5 -apple-system,BlinkMacSystemFont,\"PingFang SC\",sans-serif;letter-spacing:.02em}\n#wrap.dark{--ink:#edf6ff;--soft:#b2c6d8;--pane:#1d334980;--border:#e3f2ff30;--accent:#a0c9ec;--bg:#091420d4;--edge:#dbefff22;--shadow:#0004;color-scheme:dark}\nbutton,input{font:inherit;color:inherit;border:none;background:none;padding:0;min-width:0}\nbutton{cursor:pointer;display:inline-flex;justify-content:center;align-items:center;gap:7px;min-height:36px;min-width:34px;border-radius:18px;transition:background .2s,transform .2s}\nbutton:hover{background:var(--edge)}\nbutton:active{transform:scale(.96)}\ninput:not([type=range]),form,.shelves button,#ball,header button,nav,.card{background:var(--pane);border:1px solid var(--border);box-shadow:0 8px 24px var(--shadow),inset 0 1px 1px #fff2;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}\n#ball{pointer-events:auto;position:absolute;cursor:grab;width:48px;height:48px;border-radius:50%;background:var(--bg);touch-action:none}\naside{pointer-events:auto;position:absolute;display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--border);border-radius:36px;background:linear-gradient(155deg,#ffffff50,transparent 47%),var(--bg);box-shadow:0 30px 80px #061a3338,inset 0 1px 1px #fff6;backdrop-filter:blur(35px) saturate(130%);-webkit-backdrop-filter:blur(35px) saturate(130%);opacity:1}\n.dark aside{background:linear-gradient(155deg,#9ab6da2b,transparent 48%),var(--bg)}\n#sky{position:absolute;inset:0 0 auto;height:320px;z-index:-1;mask-image:linear-gradient(black 55%,transparent);opacity:.73}\n#sky svg{width:100%;height:100%}\n.dark #sky{opacity:.45;filter:brightness(.7) saturate(1.35)}\nheader,.line,nav,.shelves,form,.controls,#sets,.chip,#pair{display:flex;align-items:center}\nheader{gap:9px;padding:20px 20px 6px}\nheader button{width:36px}\nheader b{font:normal 23px Georgia,serif;letter-spacing:.11em;margin-right:auto}\nheader em{font:11px sans-serif;letter-spacing:.12em;margin-left:9px}\nmain{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:8px 19px 18px}\nnav{margin:6px 17px 16px;border-radius:28px;padding:5px}\nnav button{flex:1;height:42px;border-radius:24px;font-size:13px}\nnav button.on,.primary,.chosen,#play{background:var(--accent);color:var(--bg);color:white}\n.dark :is(nav button.on,.primary,.chosen,#play){color:#112639}\n.line{justify-content:space-between;gap:10px;margin:16px 2px 10px}\nsmall,p,summary{color:var(--soft);font-size:12px}\np{line-height:1.8}\nh2{font-size:23px;font-weight:550;letter-spacing:.04em;margin:5px 0 14px;overflow-wrap:anywhere}\n.card{border-radius:25px;padding:16px;margin:10px 0}\n#sets{gap:7px;flex-wrap:wrap}\n.chip{border-radius:20px;border:1px solid var(--border);max-width:100%;font-size:13px}\n.chip button:first-child{padding:0 5px 0 12px;overflow-wrap:anywhere}\n.chip svg{width:14px}\n#save{margin-top:14px}\nform,input:not([type=range]){border-radius:22px;width:100%;padding:0 14px;height:42px}\nform{padding:3px 4px 3px 13px}\nform input:not([type=range]){flex:1;padding:0;background:none;border:0;box-shadow:none;backdrop-filter:none;height:34px}\ninput::placeholder{color:var(--soft);opacity:.85}\n.primary{padding:0 15px;white-space:nowrap}\n[role=switch],#songs button{display:flex;width:100%;justify-content:space-between;min-height:48px;border-radius:0;text-align:left;overflow-wrap:anywhere}\n[role=switch]+button,#songs button+button{border-top:1px solid var(--edge)}\ni{flex:none;width:38px;height:23px;background:#8698aa65;border-radius:24px;padding:3px}\ni:before{content:'';display:block;background:white;width:17px;height:17px;border-radius:50%;box-shadow:0 1px 4px #2343;transition:.2s}\n[aria-checked=true] i{background:var(--accent)}\n[aria-checked=true] i:before{translate:15px}\n#entries,#songs{padding:5px 16px}\n.duo{text-align:center;padding:8px 0 17px}\n#pair,.controls{justify-content:center}\n.face{width:78px;aspect-ratio:1;position:relative;border-radius:50%;background:#a4b9ce;display:grid;place-items:center;font:28px Georgia;color:white;border:3px solid #ffffffde;box-shadow:0 6px 16px #132c4850;overflow:hidden}\n.face:first-child{z-index:1;margin-right:-13px}\n.face img,.face svg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n#names{font-size:20px;display:block;margin-top:9px;overflow-wrap:anywhere}\n.player{margin:14px 0}\n.player .line{margin:0}\n.art{width:55px;height:55px;border-radius:15px;background:linear-gradient(145deg,#a9c6d9,#244664);color:white;display:grid;place-items:center}\n.meta{flex:1;min-width:0}\n.meta>*{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.meta b{font-size:15px;font-weight:550}\n#seek{width:100%;height:4px;margin:20px 0 7px;accent-color:var(--accent);cursor:pointer;display:block}\n.controls{gap:27px}\n#play{width:46px;height:46px;border-radius:50%}\n.shelves{gap:10px}\n.shelves button{flex:1;height:46px}\n#songs button{min-height:56px;gap:13px}\n#note:not(:empty){position:absolute;bottom:86px;left:50%;translate:-50%;background:#172f44ee;color:white;padding:10px 18px;border-radius:20px;width:max-content;max-width:90%;pointer-events:none}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n.folder+.folder,.folder+button,button+.folder{border-top:1px solid var(--edge)}\n.groupHead{display:flex;align-items:center;gap:5px}\n.groupHead [data-fold]{flex:1;justify-content:flex-start;min-height:52px;text-align:left;gap:10px}\n.groupHead b{overflow-wrap:anywhere;font-weight:550}\n.groupHead small{white-space:nowrap;font-variant-numeric:tabular-nums}\n.groupHead .power{width:44px;min-height:44px;justify-content:center}\n.chev{height:7px;width:7px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(-45deg);flex:none;margin-left:3px}\n[aria-expanded=true] .chev{transform:rotate(45deg)}\n.children{padding:1px 0 6px 12px;border-left:1px solid var(--edge);margin:0 0 10px 6px}\n.children button span{flex:1}\nheader{cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;flex:none}\nheader:active,#ball:active{cursor:grabbing;transform:none}\n#ball{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}\n#ball svg{pointer-events:none}\n.mobile #ball{opacity:.14;transition:opacity .14s}\n.mobile #ball:active,.mobile #ball:focus-visible{opacity:1}\n.mobile aside{background:#e6eff7;border-radius:25px;backdrop-filter:none;-webkit-backdrop-filter:none}\n.mobile.dark aside{background:#101e30}\n.mobile header{cursor:default;padding-top:13px}\n.mobile input:not([type=range]){font-size:16px}\n.mobile nav{margin:4px 10px 10px;flex:none}\n.mobile main{padding:6px 13px 12px}\n.mobile nav button{font-size:12px;gap:4px}\n@media(max-height:480px){header{padding:6px 14px!important}nav{margin:2px 10px 6px!important;padding:2px}nav button{height:36px}}\n"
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


// BaiBai Tools stores membership separately from the individual prompt switches.
const folds=new Map()
const exampleGroups={
 groups:['基本信息','正常文风','亲密互动','故事基调'].map((name,i)=>({id:'g'+i,name,enabled:i!==2,collapsed:true})),
 prompts:Object.fromEntries([0,0,1,1,2,2,3,3].map((g,i)=>['p'+i,{groupId:'g'+g}]))
}
function groupModel(data){
 const meta=demo?exampleGroups:data.extensions?.baibaiToolkit?.presetPromptGroups
 const native=new Map()
 if(!demo&&meta)for(const node of D.querySelectorAll('.bai-bai-preset-group[data-preset-group-id]')){
  const control=node.querySelector('.bai-bai-preset-group-enable-toggle')
  if(control)native.set(node.dataset.presetGroupId,control)
 }
 const registry=new Map((Array.isArray(meta?.groups)?meta.groups:[]).map(g=>[g.id,g]))
 const groups=new Map(),items=[]
 data.prompts.forEach((p,i)=>{
  const id=meta?.prompts?.[p.id]?.groupId
  const g=registry.get(id)
  if(!g){items.push({p,i});return}
  if(!groups.has(id)){
   const button=native.get(id)
   const group={id,name:g.name||'未命名分组',collapsed:g.collapsed,enabled:g.enabled!==false,rows:[],button}
   groups.set(id,group)
   items.push(group)
  }
  groups.get(id).rows.push({p,i})
 })
 const power=Object.fromEntries([...groups].map(([id,g])=>[id,g.enabled]))
 return {groups,items,power}
}
function renderGroups(model,q){
 const has=s=>String(s||'').toLowerCase().includes(q)
 const row=({p,i})=>toggle(p.name||p.id,p.enabled,'data-row="'+i+'" data-id="'+esc(p.id)+'"')
 const match=({p})=>has(p.name||p.id)
 return model.items.map(g=>{
  if(!g.rows)return match(g)?row(g):''
  const rows=has(g.name)?g.rows:g.rows.filter(match)
  if(!rows.length)return ''
  const open=!!q||(folds.get(g.id)??(g.collapsed===false))
  const count=g.rows.filter(x=>x.p.enabled).length
  const id=esc(g.id),name=esc(g.name)
  const switcher=demo||g.button?'<button class="power" role="switch" aria-label="'+name+' 整组开关" data-power="'+id+'" aria-checked="'+g.enabled+'"><i></i></button>':'<small>'+(g.enabled?'已开':'已关')+'</small>'
  return '<div class="folder"><div class="groupHead"><button data-fold="'+id+'" aria-expanded="'+open+'"><span class="chev"></span><b>'+name+'</b><small>'+count+' / '+g.rows.length+'</small></button>'+switcher+'</div>'+
   (open?'<div class="children">'+(!g.enabled?'<small>整组已关，已选条目保留</small>':'')+rows.map(row).join('')+'</div>':'')+'</div>'
 }).join('')||'<p>没有匹配的条目</p>'
}
function powerDiff(model,target={}){
 return [...model.groups.values()].filter(g=>typeof target[g.id]==='boolean'&&g.enabled!==target[g.id])
}
function checkPower(model,target){
 const changes=powerDiff(model,target)
 if(!demo&&changes.some(g=>!g.button?.isConnected))throw Error('请先打开柏柏的预设列表，再切换整组')
 return changes
}
function setPower(target){
 if(dead||current()!==preset)return
 const changes=checkPower(groupModel(read()),target)
 for(const g of changes){
  if(demo)exampleGroups.groups.find(x=>x.id===g.id).enabled=target[g.id]
  else g.button.click()
 }
 if(changes.length&&powerDiff(groupModel(read()),target).length)throw Error('整组开关未同步，请检查柏柏预设列表')
}
function groupClick(b){
 const {fold,power}=b.dataset
 const g=groupModel(read()).groups.get(fold??power)
 if(!g)return refresh(true)
 if(fold!=null){
  if($('#filter').value.trim())return note('清空搜索后可折叠')
  folds.set(fold,b.getAttribute('aria-expanded')!=='true')
 }else{
  try{setPower({[power]:!g.enabled})}catch(e){note(e.message)}
 }
 refresh(true)
}

const sample=['世界观与时间线','人物关系','日常文风','细节描写','NSFW 文风','亲密互动 · NSFW','对话节奏','场景衔接'].map((name,i)=>({id:'p'+i,name,enabled:![4,5].includes(i)}))
const snapshot=rows=>Object.fromEntries(rows.map(p=>[p.id,p.enabled]))
const sets=disk('sets:'+preset)??(demo?[{name:'日常剧情',power:{g2:false},values:snapshot(sample)},{name:'夜间私语',power:{g2:true},values:{...snapshot(sample),p2:false,p4:true,p5:true}}]:[])
const read=()=>demo?{prompts:sample,prompts_unused:[]}:getPreset('in_use')
let sig='',busy=false,selected=disk('last:'+preset),deleting=-1
function refresh(force=false){
 if(dead||busy)return
 const data=read(),{prompts,prompts_unused=[]}=data,model=groupModel(data)
 const next=JSON.stringify([...prompts,...prompts_unused].map(p=>[p.id,p.name,p.enabled]))+prompts.length+JSON.stringify(model.items,(k,v)=>k==='button'?!!v:k==='p'?null:v)
 if(!force&&sig===next)return
 sig=next
 const matches=s=>prompts.length&&!powerDiff(model,s.power).length&&prompts.every(p=>s.values[p.id]===p.enabled)
 const active=sets.find(s=>s.name===selected&&matches(s))||sets.find(matches)
 $('#count').textContent=prompts.filter(p=>p.enabled).length+' / '+prompts.length+' 已开'
 $('#active').textContent=active?.name||'自定义'
 $('#sets').innerHTML=sets.map((s,i)=>`<div class="chip ${s===active?'chosen':''}"><button data-set="${i}">${s===active?'✓ ':''}${esc(s.name)}</button><button data-del="${i}" aria-label="删除配置">${i===deleting?'确认删除':icon('trash')}</button></div>`).join('')
 const q=$('#filter').value.trim().toLowerCase()
 const hit=p=>(p.name||p.id).toLowerCase().includes(q)
 $('#entries').innerHTML=renderGroups(model,q)
 $('#unused').innerHTML=prompts_unused.length?'<summary>未加入提示顺序 · '+prompts_unused.length+'</summary>'+prompts_unused.filter(hit).map(p=>'<p>'+esc(p.name||p.id)+'</p>').join(''):''
}
async function apply(values,name,power={}){
 if(busy||dead||current()!==preset)return
 busy=true
 try{
  const data=read()
  checkPower(groupModel(data),power)
  if(!data.prompts.some(p=>Object.hasOwn(values,p.id)))throw Error('没有可对应的条目')
  for(const p of data.prompts)if(Object.hasOwn(values,p.id))p.enabled=values[p.id]
  if(!demo)await replacePreset('in_use',data,{render:'immediate'})
  if(dead||current()!==preset)return
  if(read().prompts.some(p=>Object.hasOwn(values,p.id)&&values[p.id]!==p.enabled))throw Error('开关未生效，请检查酒馆版本')
  setPower(power)
  selected=name||null
  disk('last:'+preset,selected)
  if(name)note('已切换至 '+name+(data.prompts.some(p=>!Object.hasOwn(values,p.id))?'，新条目保持原状':''))
 }catch(e){note(e.message)}
 finally{busy=false;refresh(true)}
}
function setupPresets(){
 $('#preset').innerHTML=`<div class="card head"><small>当前预设 · ${esc(preset)}</small><h2 id="active"></h2><div id="sets"></div>
 <form id="save"><input maxlength="40" required placeholder="给这套开关起个名字"><button class="primary">保存</button></form></div>
 <div class="line"><b>预设条目</b><small id="count"></small></div>
 <input id="filter" type="search" placeholder="查找分组或条目"><div class="card" id="entries"></div><details id="unused"></details>`
 $('#filter').oninput=()=>refresh(true)
 $('#save').onsubmit=e=>{
  e.preventDefault()
  const input=$('#save input'),name=input.value.trim()
  if(!name||busy||current()!==preset)return
  if(sets.some(s=>s.name===name))return note('已有同名配置，请换个名字')
  const data=read(),rows=data.prompts
  if(!rows.length)return note('还没有可保存的条目')
  sets.push({name,values:snapshot(rows),power:groupModel(data).power})
  try{disk('sets:'+preset,sets)}catch{sets.pop();return note('保存失败，检查存储空间')}
  selected=name;disk('last:'+preset,name);input.value='';deleting=-1;refresh(true);note('配置已保存')
 }
 $('#preset').onclick=e=>{
  const b=e.target.closest('button')
  if(!b||busy)return
  const {row,id,set,del}=b.dataset
  if(b.matches('[data-fold],[data-power]'))return groupClick(b)
  if(row!=null){
   const p=read().prompts[row]
   if(p?.id!==id)return refresh(true)
   apply({[id]:!p.enabled})
  }
  if(set!=null)apply(sets[set].values,sets[set].name,sets[set].power)
  if(del!=null){
   if(deleting===+del){sets.splice(+del,1);disk('sets:'+preset,sets);deleting=-1}
   else deleting=+del
   refresh(true)
  }else deleting=-1
 }
 refresh(true)
}


function guard(data){
 if(dead||!prefs.guard||!/(neon|carbon|(?:^|[^a-z0-9])g?4[nc](?:$|[^a-z0-9])|gemini[-_.\s]*4[-_.\s]*[nc](?:$|[^a-z0-9]))/i.test(data?.model||''))return
 try{
  const effort=prefs.low?'low':'none'
  let body=data.custom_include_body??''
  if(typeof body==='object')body=JSON.stringify(body)
  if(body.trim().startsWith('{'))body=JSON.stringify({...JSON.parse(body),reasoning_effort:effort})
  else body=body.split(/\r?\n/).filter(l=>!/^reasoning_effort\s*:/.test(l)).concat('reasoning_effort: '+effort).join('\n').trim()
  const messages=data.messages?.map(m=>{
   if(!['assistant','system','developer','user'].includes(m?.role))return m
   const clean=s=>{
    let text=s.replace(/^[ \t]*SPECIAL INSTRUCTION:\s*(?:think silently|silently thinking).*$(?:\r?\n)?/gim,'')
    if(!prefs.keep&&m.role==='assistant')text=text.replace(/<(story_analysis|think)>[\s\S]*?<\/\1>\s*/gi,'')
    return text
   }
   const c=m.content
   return {...m,content:typeof c==='string'?clean(c):Array.isArray(c)?c.map(p=>typeof p?.text==='string'?{...p,text:clean(p.text)}:p):c}
  })
  Object.assign(data,{include_reasoning:false,reasoning_effort:effort,custom_include_body:body})
  if(messages)data.messages=messages
  $('#last').textContent='最近命中 · '+data.model+' / '+effort
 }catch{$('#last').textContent='参数无法合并，已保留原请求'}
}
function setupGuard(){
 $('#gate').innerHTML='<div class="card"><small>WHITE FEATHER</small><h2>推演簿守门人</h2><p>仅处理 Gemini 4 Neon / Carbon 及对应缩写。使用双马尾时可随时关闭。</p><div id="options"></div><p id="last">等待目标模型生成</p></div><p>只调整当次请求。历史推演过滤仅作用于助手消息，不改聊天记录。若中转不接受 none，可换用 low。</p>'
 function paint(){
  $('#options').innerHTML=toggle('管理原生思考',!!prefs.guard,'data-opt="guard"')+(prefs.guard?toggle('使用 low 档',!!prefs.low,'data-opt="low"')+toggle('保留历史推演',!!prefs.keep,'data-opt="keep"'):'')
 }
 $('#options').onclick=e=>{
  const k=e.target.closest('button')?.dataset.opt
  if(k){prefs[k]=!prefs[k];disk('prefs',prefs);paint()}
 }
 paint()
 if(!demo)on(tavern_events.CHAT_COMPLETION_SETTINGS_READY,guard)
}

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
let reposition
function openPanel(open){
 $('aside').hidden=!open
 $('#ball').hidden=open
 reposition()
 if(open)refresh(true)
}
try{
 reposition=setupViewport()
 theme()
 setupPresets()
 setupGuard()
 setupRadio()
 tab(demo?'radio':'preset')
 openPanel(demo)
 $('#theme').onclick=()=>{prefs.dark=!prefs.dark;theme();disk('prefs',prefs)}
 $('#close').onclick=()=>openPanel(false)
 $('nav').onclick=e=>{const id=e.target.closest('button')?.dataset.tab;if(id)tab(id)}
 root.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')openPanel(false)})
 ticker=W.setInterval(()=>{
  if(!host.isConnected||(frame&&!frame.isConnected)||current()!==preset)return dispose()
  if(!$('aside').hidden&&!$('#preset').hidden)refresh()
 },950)
}catch(e){dispose();throw e}

})()
