const {chromium,webkit}=require('playwright'),assert=require('assert')
;(async()=>{
 const safari=process.env.WK
 const browser=await (safari?webkit:chromium).launch(safari?{executablePath:process.env.WEBKIT_PATH}:{executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox']})
 try{
 for(const phone of [true,false]){
 const page=await browser.newPage({viewport:phone?{width:390,height:844}:{width:1280,height:940},hasTouch:phone,isMobile:phone})
 page.setDefaultTimeout(4000)
 page.on('pageerror',e=>console.log('error',e.message))
 await page.goto('file://'+process.cwd()+'/index.html')
 await page.addStyleTag({content:'body{transform:translateX(120%);overflow:hidden;filter:blur(3px)}'})
 const get=s=>page.locator(s)
 const hit=s=>phone?get(s).tap():get(s).click()
 const rect=s=>get(s).boundingBox()
 const inside=async(s,w,h)=>{
  const r=await rect(s)
  assert(r&&r.x>=-1&&r.y>=-1&&r.x+r.width<=w+1&&r.y+r.height<=h+1,JSON.stringify(r))
 }
 const drag=async(s,dx,dy)=>{
  const r=await rect(s)
  const x=r.x+22,y=r.y+22
  await page.mouse.move(x,y);await page.mouse.down()
  await page.mouse.move(x+dx,y+dy,{steps:10});await page.mouse.up()
  const a=await rect(s)
  assert(Math.abs(a.x-r.x-dx)<2&&Math.abs(a.y-r.y-dy)<2,JSON.stringify({r,a}))
 }
 await hit('#close')
 if(phone){
  assert.equal(await get('#ball').evaluate(el=>getComputedStyle(el).opacity),'0.14')
  for(const [w,h] of [[390,844],[320,568],[844,390],[375,360],[430,932]]){
   await page.setViewportSize({width:w,height:h});await page.waitForTimeout(120)
   await inside('#ball',w,h);await hit('#ball')
   await hit('[data-tab=preset]');await inside('aside',w,h);await inside('nav',w,h)
   await hit('[data-fold=g0]');await hit('#close')
  }
  console.log('touch and viewport passed',safari||'chromium')
 }else{
  await drag('#ball',-350,50);await hit('#ball');await drag('header',-220,20)
  await page.setViewportSize({width:820,height:550});await page.waitForTimeout(180)
  await inside('aside',820,550);console.log('drag and clamp passed')
 }
 await page.close()
 }
 }finally{await browser.close()}
})()
