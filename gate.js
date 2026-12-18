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
