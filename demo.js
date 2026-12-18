window.__LUNE_PREVIEW__=true
function portrait(i){
 const h=i?'#f6f4ff':'#614954',b=i?'#8191ad':'#cab9c2'
 return `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="${b}"/><g transform="${i?'translate(80 0)scale(-1 1)':''}"><path fill="${h}" d="M9 80L13 38Q12 5 40 5T69 36L76 80"/><path fill="#ffebdf" d="M19 36Q19 10 44 16T63 46Q59 57 48 59L48 70H35V57Q19 51 19 36"/><path fill="${h}" d="M14 44Q4 9 40 6Q66 6 69 38Q58 33 50 19L52 34L40 25L38 34L35 26Q29 39 14 44"/><path fill="#394157" d="M12 80Q14 60 33 59L43 68L51 59Q68 62 71 80"/><path stroke="#544755" stroke-width="2" fill="none" d="M32 40q4 4 8 0m11 0q4 4 8 0"/><path stroke="#b4797e" fill="none" d="M43 50q3 2 6-1"/><path fill="white" d="M15 21l-6-6 2 9-4 6 9-4 7 4-2-8 5-7z"/></g></svg>`
}
function demoSongs(){
 return ['雾蓝时刻','月光来信','松林落雪'].map((title,k)=>{
  const n=16000*16,a=new ArrayBuffer(n*2+44),v=new DataView(a)
  for(const [p,t] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']])for(let i=0;i<t.length;i++)v.setUint8(p+i,t.charCodeAt(i))
  for(const [p,x] of [[4,n*2+36],[16,16],[24,16000],[28,32000],[40,n*2]])v.setUint32(p,x,true)
  for(const [p,x] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(p,x,true)
  for(let j=0;j<32;j++){
   const hz=220*2**(([0,7,12,16,19,16,12,7,5,12,16,19,21,19,16,12][(j+k*3)%16]+k*2)/12)
   for(let i=0;i<32000&&j*8000+i<n;i++){
    const t=i/16000,p=44+(j*8000+i)*2
    v.setInt16(p,v.getInt16(p,true)+5700*Math.sin(6.283185*hz*t)*Math.min(1,t*30)*Math.exp(-3*t),true)
   }
  }
  const url=URL.createObjectURL(new Blob([a],{type:'audio/wav'}))
  return {title,artist:'Lune Studio',from:'示例',url}
 })
}
