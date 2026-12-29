(()=>{
 const id='G-FTHLH52GZX', key='ascalon-metrics-v1'
 const lang=document.documentElement.lang
 const [title,body,yes,no,more]=({
 en:['Analytics preferences','May we use Google Analytics cookies to measure visits, campaigns, booking clicks and successful enquiries? We exclude your form entries.','Allow','Decline','Privacy notice'],
 tr:['Analiz tercihleri','Ziyaretleri, kampanyaları, randevu tıklamalarını ve başarılı gönderimleri ölçmek için Google Analytics çerezlerine izin veriyor musunuz? Form alanlarını analize göndermiyoruz.','İzin ver','Reddet','Gizlilik'],
 ar:['تفضيلات التحليلات','هل تسمح باستخدام ملفات تعريف الارتباط من Google Analytics لقياس الزيارات والحملات ونقرات الحجز وإرسال الطلبات؟ لا نرسل محتوى النموذج إلى التحليلات.','أوافق','أرفض','الخصوصية']
 })[lang]
 let choice
 try{choice=localStorage.getItem(key)}catch{}
 const box=document.createElement('aside')
 box.className='metrics-choice'
 box.setAttribute('aria-label',title)
 box.innerHTML='<p>'+body+' <a href="'+(lang==='tr'?'/gizlilik/':'/en/privacy/')+'">'+more+'</a></p><button>'+no+'</button><button>'+yes+'</button>'
 document.body.append(box)
 const settings=document.createElement('button')
 settings.textContent=title
 settings.className='metrics-link'
 document.querySelector('footer.bottom').append(settings)
 box.hidden=!!choice
 settings.onclick=()=>{box.hidden=false;box.querySelector('button').focus()}
 function start(){
   if(window.ascalonMetric)return
   const u=new URL(location.origin+location.pathname)
   for(const [k,v] of new URLSearchParams(location.search)){
     if(/^utm_(source|medium|campaign|content)$/.test(k)&&/^[a-z0-9_-]{1,64}$/i.test(v))u.searchParams.set(k,v)
   }
   window.dataLayer=window.dataLayer||[]
   function gtag(){window.dataLayer.push(arguments)}
   gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
   gtag('js',new Date())
   gtag('config',id,{page_location:u.href,page_referrer:document.referrer?new URL(document.referrer).origin:'',allow_google_signals:false,allow_ad_personalization_signals:false})
   const s=document.createElement('script')
   s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id
   document.head.append(s)
   window.ascalonMetric=name=>gtag('event',name)
   document.addEventListener('click',e=>{if(e.target.closest('a[href^="https://calendar.app.google/"]'))window.ascalonMetric('booking_click')})
 }
 box.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
   const pref=i?'yes':'no'
   try{localStorage.setItem(key,pref)}catch{}
   box.hidden=true
   if(i)start()
   else if(window.ascalonMetric){
     window['ga-disable-'+id]=true
     for(const c of document.cookie.split(';'))if(/^_ga($|_)/.test(c.trim().split('=')[0])){
       for(const suffix of ['',';domain=ascalondynamics.com'])document.cookie=c.trim().split('=')[0]+'=;max-age=0;path=/'+suffix
     }
     location.reload()
   }
 })
 if(choice==='yes')start()
})()
