const navMenu=document.querySelector('.menu')
document.addEventListener('click',e=>{if(navMenu&&!navMenu.contains(e.target))navMenu.open=false})
document.addEventListener('keydown',e=>{if(navMenu&&e.key==='Escape')navMenu.open=false})
document.querySelectorAll('.inner [data-gcs-idx]').forEach(btn=>btn.onclick=()=>{
  document.querySelectorAll('[data-gcs-idx]').forEach(b=>b.classList.toggle('active',b===btn))
  document.querySelectorAll('[data-gcs-panel]').forEach(p=>p.classList.toggle('active',p.dataset.gcsPanel===btn.dataset.gcsIdx))
})
document.querySelectorAll('.records video').forEach(v=>v.onplay=()=>document.querySelectorAll('video').forEach(w=>{if(w!==v)w.pause()}))
