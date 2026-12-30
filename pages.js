const navMenu=document.querySelector('.menu')
document.addEventListener('click',e=>{if(navMenu&&!navMenu.contains(e.target))navMenu.open=false})
document.addEventListener('keydown',e=>{if(navMenu&&e.key==='Escape')navMenu.open=false})
document.querySelectorAll('.inner [data-gcs-idx]').forEach(btn=>btn.onclick=()=>{
  document.querySelectorAll('[data-gcs-idx]').forEach(b=>b.classList.toggle('active',b===btn))
  document.querySelectorAll('[data-gcs-panel]').forEach(p=>p.classList.toggle('active',p.dataset.gcsPanel===btn.dataset.gcsIdx))
})

const enquiry=document.querySelector('.enquiry')
if(enquiry){
 const receipt=document.querySelector('#receipt')
 const message=enquiry.querySelector('textarea')
 message.addEventListener('input',()=>message.setCustomValidity(message.value.trim()?'':'Please enter your message'))
 const submit=enquiry.querySelector('button')
 enquiry.addEventListener('submit',async event=>{
   event.preventDefault()
   if(submit.disabled)return
   submit.disabled=true
   receipt.textContent='Sending your enquiry…'
   const controller=new AbortController()
   const timeout=setTimeout(()=>controller.abort(),25000)
   try{
     const response=await fetch(enquiry.action,{
       method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
       body:new URLSearchParams(new FormData(enquiry)),signal:controller.signal
     })
     if(!response.ok)throw new Error()
     const data=await response.json()
     if(data.ok===true){
       window.ascalonMetric?.('generate_lead')
       enquiry.reset()
       receipt.textContent='Thank you. Your enquiry has been sent to the Ascalon Dynamics team.'
     }else if(data.error==='invalid'){
       receipt.textContent='Please check your name, work email and message, then try again.'
     }else if(data.error==='busy'){
       receipt.textContent='Please wait a minute before sending another enquiry, or email izzetahmet@ascalondynamics.com.'
     }else throw new Error()
   }catch{
     receipt.textContent='We could not confirm delivery. Please email izzetahmet@ascalondynamics.com.'
   }finally{
     clearTimeout(timeout)
     submit.disabled=false
   }
 })
}
const locale=document.querySelector('.locale')
document.addEventListener('click',e=>{if(locale&&!locale.contains(e.target))locale.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&locale?.open){locale.open=false;locale.querySelector('summary').focus()}})
locale?.addEventListener('focusout',e=>{if(e.relatedTarget&&!locale.contains(e.relatedTarget))locale.open=false})

const language=document.documentElement.lang
const pick=(en,tr,ar)=>({en,tr,ar})[language]
const copy=document.querySelector('.parts-copy')
const parts=[
 ['UMAY',pick('Camera','Kamera','الكاميرا'),pick('Visor','Vizör','شاشة العرض'),pick('Mask','Maske','القناع'),pick('Headset','Kulaklık','السماعة')],
 ['UMAY','OPTICS','HUD','VOICE','AUDIO']
]
const icons=[
 'M2 9h4l5-4v14l-5-4H2z M16 9l6 6m0-6l-6 6',
 'M4 10h16v11H4z M7 10V7a5 5 0 0 1 10 0v3 M12 14v3',
 'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0z M5 11a7 7 0 0 0 14 0M12 18v4',
 'M12 2a10 10 0 1 0 .01 0 M8 16l3-6 6-3-3 6z',
 'M2 11v2m4-6v10m4-15v20m4-16v12m4-9v6m4-4v2',
 'M3 4h18v16H3z M7 4v6h10V4 M8 20v-6h8v6'
]
const objectives=[
 pick('Limit sound leakage during team conversations','Ekip içi konuşmalarda sesin dışarı yayılmasını azaltma','الحد من تسرّب الصوت أثناء التواصل الداخلي'),
 pick('Keep team communications private with encryption','Şifreli ve gizli ekip iletişimi','اتصال خاص ومشفّر بين أعضاء الفريق'),
 pick('Control unmanned vehicles by voice','İnsansız araçları sesle kontrol','التحكم الصوتي بالمركبات غير المأهولة'),
 pick('Locate the direction of a sound','Sesin geldiği yönü algılama','تحديد اتجاه مصدر الصوت'),
 pick('Separate voices from background sounds','Konuşmaları ortam seslerinden ayırma','تمييز الكلام عن الأصوات المحيطة'),
 pick('Record audio for playback','Sesleri kaydetme ve yeniden dinleme','تسجيل الأصوات وإعادة تشغيلها')
]
function schematic(headset){
 const wave=Array.from({length:55},(_,i)=>{
   const h=3+Math.abs(34*Math.sin(i*.25)*Math.cos(i*.59)*Math.sin(i*.088))
   return '<path style="--d:-'+i*73+'ms" d="M'+(6+i*6)+' '+(40-h)+'v'+2*h+'"/>'
 }).join('')
 return '<svg class="signal" aria-hidden="true" viewBox="0 0 420 80" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><g>'+wave+'</g><g transform="translate(345 3)" stroke-width="1"><circle cx="37" cy="37" r="35"/><circle opacity=".4" cx="37" cy="37" r="24"/><path d="M0 37h74M37 0v74" opacity=".4"/><g transform="translate(22 22) scale(1.25)" stroke-width="2"><path d="'+icons[headset?3:1]+'"/></g></g></svg>'
}
function featurePanel(idx){
 const ids=idx===3?[0,1,2]:[3,4,5,1]
 return '<small>'+pick('Design goals','Tasarım hedefleri','أهداف التصميم')+'</small><ul>'+ids.map(i=>'<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg>'+objectives[i]+'</li>').join('')+'</ul>'+schematic(idx===4)
}
function cameraPanel(){
 const labels=[pick('Original','Orijinal','الأصل'),pick('Night filter','Gece filtresi','مرشح ليلي'),pick('Thermal demo','Termal örnek','محاكاة حرارية')]
 return `<svg aria-hidden="true" class="color-map" width="0" height="0"><defs><filter id="heat-map" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="table" tableValues="0 .08 .23 .56 .94 1 1 1 1"/><feFuncG type="table" tableValues="0 .02 .04 .05 .18 .42 .74 .98 1"/><feFuncB type="table" tableValues=".05 .24 .49 .52 .27 .06 .1 .56 1"/></feComponentTransfer></filter></defs></svg><div class="compare">`+labels.map((label,i)=>`
   <figure>
    <div class="camera-frame">
     <img alt="" src="/previews/field-26-1024.webp">
     ${i===2?'<span class="heat-person heat-left" aria-hidden="true"></span><span class="heat-person heat-right" aria-hidden="true"></span>':''}
    </div>
    <figcaption>${label}</figcaption>
   </figure>`).join('')+'</div><small>'+pick('UMAY 02 · 00:26 · Simulated filters and human silhouettes. No live detection.','UMAY 02 · 00:26 · Filtreler ve insan silüetleri temsilidir. Gerçek tespit değildir.','UMAY 02 · 00:26 · المرشحات والأشخاص للمحاكاة فقط، وليست نتائج رصد حقيقية.')+'</small>'
}
let lastPart=-1
function displayPart(idx){
 if(!copy||lastPart===idx)return
 lastPart=idx
 copy.dataset.view=idx
 copy.querySelector('#p-code').textContent='0'+idx+' / '+parts[1][idx]
 copy.querySelector('#p-title').textContent=parts[0][idx]
 copy.querySelector('.instrument').innerHTML=idx===0?'<div class="modules">'+parts[0].slice(1).map((t,i)=>'<button data-index="'+(i+1)+'"><i></i>'+t+'</button>').join('')+'</div>':idx===1?cameraPanel():idx===2?'<img class="large-hud" src="/previews/umay-v2-hud-1280.webp" alt="'+pick('UMAY operator view','UMAY operatör görüntüsü','منظور مشغّل الخوذة')+'">':featurePanel(idx)
}
if(copy){
 copy.addEventListener('click',e=>{const b=e.target.closest('[data-index]');if(b)copy.querySelector('[data-part-step="'+b.dataset.index+'"]').click()})
 displayPart(0)
}
const dialog=document.querySelector('#video-modal')
const previews=[...document.querySelectorAll('video')].filter(v=>!dialog?.contains(v))
const manual=new Set()
const cover=document.querySelector('.hero-img')
let previewReady=!cover
function syncPreviews(){
 if(!previewReady)return
 for(const v of previews){
  if(document.hidden||dialog?.open||document.body.classList.contains('still')){
   v.pause()
  }else if(v.paused&&!manual.has(v)){
   v.play().catch(()=>{})
  }
 }
}
for(const video of document.querySelectorAll('video')){
 video.loop=true
 video.addEventListener('error',()=>{
  const src=video.getAttribute('src')||''
  if(!src.startsWith('/uhd/')&&!src.startsWith('/previews/'))return
  video.src=src.replace(/^\/(uhd|previews)\//,'/hd/')
  if(dialog?.open&&dialog.contains(video))video.play().catch(()=>{})
  else syncPreviews()
 })
}
for(const v of previews){
 v.muted=true
 v.playsInline=true
 const full=v.dataset.src||v.getAttribute('src')
 if(full?.startsWith('/uhd/'))v.src=full.replace('/uhd/','/previews/')
 function fullQuality(){
  if(!v.getAttribute('src')?.startsWith('/previews/'))return
  v.src=full
  v.play().catch(()=>{})
 }
 v.addEventListener('pause',()=>{
  if(v.paused&&!document.hidden&&!dialog?.open&&!document.body.classList.contains('still'))manual.add(v)
 })
 v.addEventListener('play',()=>manual.delete(v))
 v.addEventListener('volumechange',()=>{if(!v.muted){fullQuality();for(const w of previews)if(w!==v)w.muted=true}})
 // Native controls retain their own play, pause and seek actions.
 if(v.controls)v.addEventListener('click',e=>{
  if(e.clientY>=v.getBoundingClientRect().bottom-48)return
  e.preventDefault()
  fullQuality()
  v.currentTime=0
  v.play().catch(()=>{})
 })
}
document.addEventListener('visibilitychange',syncPreviews)
if(dialog)new MutationObserver(syncPreviews).observe(dialog,{attributes:true,attributeFilter:['open']})
new MutationObserver(syncPreviews).observe(document.body,{attributes:true,attributeFilter:['class']})
// Prioritise the first paint and stills over the six looping streams.
if(cover){
 const ready=[...document.images].map(img=>img.decode().catch(()=>{}))
 Promise.race([Promise.all(ready),new Promise(resolve=>setTimeout(resolve,1800))])
  .then(()=>{previewReady=true;syncPreviews()})
}else syncPreviews()
if(copy){
 for(const src of ['/previews/field-26-1024.webp','/previews/umay-v2-hud-1280.webp','/uhd/thermal-overlay.webp']){
  const image=new Image()
  image.fetchPriority='low'
  image.src=src
  image.decode().catch(()=>{})
 }
}
