const fs=require('fs')
const read=f=>fs.readFileSync(f,'utf8')
const write=(f,s)=>fs.writeFileSync(f,s+'\n')
const css=JSON.stringify(read('glass.css'))
const js=['shell','groups','presets','gate','sources','radio','viewport','mount'].map(x=>read(x+'.js')).join('\n')
const script=';(()=>{\nconst css='+css+'\n'+js+'\n})()'
new Function(script)
write('lune.js',script)
const config={type:'script',enabled:true,name:'月汐 · LUNE',id:'856cf32f-c34c-4db8-b20e-9b7e2eaed548',button:{enabled:false,buttons:[]},data:{},export_with:{data:true,button:true},info:'预设抽屉 · 音悦台 · 白羽守门人。请在酒馆助手的预设脚本中启用。切换预设后自动卸载，配置保存在此浏览器。'}
write('Lune-Local.json',JSON.stringify({...config,content:script},null,2))
if(process.argv[2]){
 const base=process.argv[2]
 write('Lune-GitHub.json',JSON.stringify({...config,content:"import '"+base+"/lune.js';"},null,2))
}
write('index.html',`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>月汐 · LUNE</title>
<style>
body{margin:0;min-height:100dvh;background:radial-gradient(ellipse at 16% 7%,#f9fcff 0%,#d0dfea 37%,transparent 38%),radial-gradient(ellipse at 79% 110%,#e7eef5 10%,#a7bfd3 61%,#728da9);font-family:system-ui;color:#264662}
body.night{background:radial-gradient(ellipse at 16% 7%,#354662 0%,#172238 37%,transparent 38%),radial-gradient(ellipse at 79% 110%,#1b314a 10%,#080f1b 61%,#27364b);color:#d5e6f9}
article{position:fixed;top:44%;left:11%;transform:translateY(-50%);width:32%}
h1{font:normal clamp(45px,7vw,104px) Georgia;margin:16px 0;letter-spacing:.09em}
p{line-height:2;letter-spacing:.08em;font-size:14px}
small{letter-spacing:.26em}
@media(max-width:860px){article{display:none}}
</style><body><article><small>月 汐　 /　 INTERACTIVE PREVIEW</small><h1>LUNE</h1><p>预设抽屉　·　音悦台　·　守门人</p><p>点月亮切换夜色，点 × 收回悬浮球。<br>预览使用示例人物与条目，不连接酒馆。</p></article>
<script>${read('demo.js')}
${script}</script></body></html>`)

