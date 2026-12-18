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
 $('#count').textContent=prompts.filter(p=>p.enabled).length+' / '+prompts.length+JSON.stringify(model.items,(k,v)=>k==='button'?!!v:k==='p'?null:v)+' 已开'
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

