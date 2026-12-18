const {chromium}=require('playwright'),assert=require('assert'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox']})
 try{
 const p=await b.newPage({viewport:{width:390,height:844}})
 p.setDefaultTimeout(2800)
 p.on('pageerror',e=>console.log('ERROR',e.message))
 await p.goto('file://'+process.cwd()+'/index.html')
 const click=s=>p.locator(s).click()
 const txt=s=>p.locator(s).textContent()
 console.log('screen',await txt('#names'),await p.locator('aside').boundingBox())
 await click('#play')
 await p.waitForTimeout(1300)
 console.log(await txt('#state'),await txt('#elapsed'))
 await click('#love');await click('#likes');assert.equal(await txt('#amount'),'1 首')
 await click('#theme');await click('[data-tab=preset]');await click('[data-set="1"]')
 assert.equal(await txt('#active'),'夜间私语')
 await click('[data-fold="g0"]');await click('[data-row="1"]');await p.fill('#save input','测试');await click('.primary')
 assert.equal(await txt('#active'),'测试')
 await click('[data-del="2"]');await click('[data-del="2"]')
 await click('#close');await click('#ball')
 console.log('preview ok')
 await p.goto('file://'+process.cwd()+'/shell.js')
 await p.evaluate(()=>{document.body.innerHTML='<iframe></iframe>'})
 const frame=p.frames()[1]
 await frame.evaluate(()=>{
 window.events={};window.tavern_events={OAI_PRESET_CHANGED_AFTER:'switch',CHAT_COMPLETION_SETTINGS_READY:'gen'}
 window.eventOn=(k,f)=>events[k]=f;window.eventRemoveListener=k=>delete events[k]
 window.substitudeMacros=k=>k;window.getLoadedPresetName=()=>'A'
 window.rows=[{id:'1',name:'同名',enabled:true},{id:'2',name:'同名',enabled:false}]
 window.getPreset=()=>({prompts:structuredClone(rows)})
 window.replacePreset=async(k,d)=>window.rows=d.prompts
 })
 const code=JSON.parse(fs.readFileSync('Lune-Local.json')).content
 await frame.addScriptTag({content:code})
 await click('#ball');await p.fill('#save input','A');await click('.primary')
 await click('[data-row="0"]')
 await frame.evaluate(()=>rows.push({id:'3',name:'新增',enabled:true}))
 await p.waitForSelector('[data-row="2"]')
 await click('[data-set="0"]')
 assert.deepEqual(await frame.evaluate(()=>rows.map(x=>x.enabled)),[true,false,true])
 await click('[data-tab=gate]')
 const check=()=>frame.evaluate(()=>{const data={model:'Gemini 4 Neon',messages:[{role:'assistant',content:'<think>a</think>b'}]};events.gen(data);return data.messages[0].content})
 assert.equal(await check(),'<think>a</think>b')
 await click('[data-opt=guard]');assert.equal(await check(),'b')
 await frame.evaluate(()=>events.switch());assert.equal(await p.locator('#lune-companion-v1').count(),0)
 await frame.addScriptTag({content:code})
 await p.evaluate(()=>document.querySelector('iframe').remove())
 await p.waitForTimeout(200)
 assert.equal(await p.locator('#lune-companion-v1').count(),0)
 console.log('integration ok')
 }finally{await b.close()}
})()
