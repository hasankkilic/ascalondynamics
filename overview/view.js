const deck=document.querySelector('.showcase')
const frame=deck.querySelector('img'), statusLine=deck.querySelector('output')
const slides=['Ascalon Dynamics','UMAY','Modular UAVs','Swarm flight','Ground control','Partnerships']
let index=0,startX
function show(n){
 index=(n+slides.length)%slides.length
 frame.src='/overview/'+(index+1)+'.jpg'
 frame.alt=slides[index]
 statusLine.textContent='0'+(index+1)+' / 06'
 const next=new Image();next.src='/overview/'+((index+1)%slides.length+1)+'.jpg'
}
deck.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>show(index+Number(b.dataset.turn)))
deck.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}
}
frame.ontouchstart=e=>{startX=e.touches[0].clientX}
frame.ontouchend=e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>50)show(index+(dx<0?1:-1))}
const popup=deck.querySelector('dialog')
popup.onclose=()=>{deck.appendChild(popup.firstElementChild);deck.querySelector("[data-expand]").focus()}
deck.showModal=()=>{
 popup.appendChild(deck.querySelector('.slides'))
 popup.showModal()
 popup.querySelector('[data-expand]').focus()
}
deck.querySelector('[data-expand]').onclick=()=>popup.open?popup.close():deck.showModal()
popup.onclick=e=>{if(e.target===popup)popup.close()}
show(0)
