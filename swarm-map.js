// Approximate image coordinates sampled from the 66 s recording every two
// seconds (300 × 152 frame). These describe the camera view, not GPS fixes.
const formation = [
 [126,22,218,84,261,126], [95,80,231,50,205,123],
 [78,98,235,36,182,119], [87,72,260,41,178,110],
 [94,45,259,57,147,106], [116,29,244,72,121,102],
 [154,27,229,91,102,102], [162,42,214,108,91,112],
 [114,67,188,116,72,126], [126,46,214,71,121,91],
 [127,23,216,47,124,69], [129,19,217,46,123,67],
 [139,35,227,60,132,81], [138,35,200,54,130,69],
 [133,29,181,43,127,55], [131,17,184,33,124,45],
 [126,19,177,35,119,51], [117,12,168,30,110,48],
 [121,23,172,44,112,61], [107,1,157,25,96,46],
 [121,29,164,51,111,74], [132,33,169,55,120,78],
 [135,42,171,66,121,88], [136,43,174,69,124,83],
 [148,33,188,56,139,77], [148,36,187,57,142,79],
 [129,45,181,49,146,86], [122,53,176,47,147,93],
 [128,76,172,75,148,107], [130,108,170,104,149,132],
 [134,118,169,109,151,139], [127,98,168,85,145,113],
 [129,69,171,49,147,79], [128,52,163,40,151,47]
]
const [title,description] = {
 en:['Formation','Approximate positions in the recording'],
 tr:['Formasyon','Kayıttaki yaklaşık konumlar'],
 ar:['التشكيل','المواقع التقريبية في التسجيل']
}[document.documentElement.lang] || ['Formation','Approximate positions in the recording']

function addMap(video) {
 const panel=document.createElement('div')
 panel.className='swarm-map'
 panel.setAttribute('role','img')
 panel.setAttribute('aria-label',description)
 panel.innerHTML='<div><strong></strong><time dir="ltr"></time></div><canvas width="480" height="244"></canvas>'
 panel.querySelector('strong').textContent=title
 const clock=panel.querySelector('time')
 const ctx=panel.querySelector('canvas').getContext('2d')
 ctx.scale(1.6,1.6)
 video.after(panel)
 const modal=video.closest('dialog')
 let callback, lastTime=-1
 function draw(t){
  const i=Math.min(formation.length-2,Math.floor(t/2))
  const xy=formation[i].map((n,k)=>n+(formation[i+1][k]-n)*(t/2-i))
  ctx.clearRect(0,0,300,153)
  ctx.beginPath()
  for(let k=0;k<6;k+=2)ctx.lineTo(xy[k],12+xy[k+1]*.84)
  ctx.closePath()
  ctx.strokeStyle='#ff995d'
  ctx.lineWidth=1.8
  ctx.setLineDash([5,4])
  ctx.fillStyle='#ff704823'
  ctx.fill()
  ctx.stroke()
  ctx.setLineDash([])
  for(let k=0;k<6;k+=2){
   ctx.beginPath()
   ctx.arc(xy[k],12+xy[k+1]*.84,7,0,2*Math.PI)
   ctx.fillStyle='#ff7048'
   ctx.fill()
   ctx.strokeStyle='#fff0dc'
   ctx.stroke()
  }
  if(Math.floor(t)!==Math.floor(lastTime))clock.textContent=new Date(t*1000).toISOString().slice(14,19)
  lastTime=t
 }
 function update(){
  clearTimeout(callback)
  panel.hidden=!!modal && (!modal.open || !video.src.includes('/Swarm-v1.mp4'))
  if(panel.hidden)return
  // The poster is the frame at 00:04. Keep the markers aligned before playback.
  const time=video.poster && video.readyState<2 ? 4 : Math.min(66,video.currentTime)
  if(time!==lastTime)draw(time)
  if(!video.paused && document.visibilityState==='visible')callback=setTimeout(update,80)
 }
 for(const event of ['play','pause','seeked','loadeddata','emptied'])video.addEventListener(event,update)
 document.addEventListener('visibilitychange',update)
 if(modal)new MutationObserver(update).observe(modal,{attributes:true,attributeFilter:['open']})
 update()
}

for(const video of document.querySelectorAll('video')){
 const src=video.dataset.src||video.src
 if(!src.includes('/Swarm-v1.mp4')&&!video.closest('#video-modal'))continue
 if(video.closest('figure')){
  const frame=document.createElement('div')
  frame.className='swarm-frame'
  video.before(frame)
  frame.append(video)
 }
 addMap(video)
}
