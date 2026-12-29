const navMenu=document.querySelector('.menu')
document.addEventListener('click',e=>{if(navMenu&&!navMenu.contains(e.target))navMenu.open=false})
document.addEventListener('keydown',e=>{if(navMenu&&e.key==='Escape')navMenu.open=false})
document.querySelectorAll('.inner [data-gcs-idx]').forEach(btn=>btn.onclick=()=>{
  document.querySelectorAll('[data-gcs-idx]').forEach(b=>b.classList.toggle('active',b===btn))
  document.querySelectorAll('[data-gcs-panel]').forEach(p=>p.classList.toggle('active',p.dataset.gcsPanel===btn.dataset.gcsIdx))
})
document.querySelectorAll('.records video').forEach(v=>v.onplay=()=>document.querySelectorAll('video').forEach(w=>{if(w!==v)w.pause()}))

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
