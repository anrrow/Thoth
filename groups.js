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
