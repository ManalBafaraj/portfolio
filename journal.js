const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],root=document.documentElement,art=$('article'),panel=$('dialog'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let en=false,page=0,cat=0,idx=0,af='ArefRuqaa',ef='Caveat',weight=700,timer,cycle
try{const prefs=JSON.parse(localStorage.manalType4);en=!!(Array.isArray(prefs)?prefs[3]:prefs?.en)}catch{}
const T=(a,b)=>en?b:a,gh='https://github.com/ManalBafaraj',mail='mailto:manalBafaraj@outlook.com',ln='https://www.linkedin.com/in/manal-bafaraj-799123264'
const projects=[
['سادن','Saden','img/saden-gallery-dashboard.webp',[1,2],'جمع 316 راصدًا ميدانيًا أكثر من 20,000 استبيان عبر سادن.','Saden supported 316 field observers in collecting more than 20,000 surveys.','ساهمت في بناء منصة ويب وجوال وBackend لمعهد أبحاث الحج والعمرة بجامعة أم القرى، تشمل إدارة الفرق والأدوار والصلاحيات، وتحديد المواقع، والعمل دون اتصال ومزامنة الإجابات، ولوحة مركزية لمتابعة النتائج.','I contributed to a web, mobile and backend platform for the Hajj and Umrah Research Institute at Umm Al-Qura University. It supports teams and roles, location tracking, offline survey sync and centralized analytics.','Flutter · NestJS · PostgreSQL · Prisma · RBAC','', '#dcece4'],
['دفترة','Daftara','img/daftara-showcase-unified.webp',[2,3],'من وصفة بخط اليد إلى مكتبة وصفات قابلة للبحث.','A searchable recipe collection from handwritten notes.','في الهاكاثون عملت مع فريقي على تحويل صورة الوصفة إلى نص عربي قابل للمراجعة قبل حفظه والبحث فيه.','My hackathon team and I turned recipe photos into editable Arabic text that cooks can check, save and search.','React Native · Expo · Supabase · Azure AI','https://daftara-theta.vercel.app/','#fbe2c6'],
['TaskFlow','TaskFlow','img/taskflow-desktop.webp',[1],'منتج لإدارة المهام، قوائم التحقق، الأولويات، المواعيد وجلسات التركيز.','A full-stack task manager for tasks, checklists, priorities, due dates and focus sessions.','بنيت TaskFlow خلال تدريب AppRo8: مصادقة JWT وبيانات مستقلة لكل مستخدم، تقويم وتذكيرات وثيمات، اقتراح Next Move وجلسات تركيز، واختبارات للواجهة والـBackend قبل النشر على Vercel.','Built at AppRo8: JWT authentication, user-specific data, calendar and reminders, themes, Next Move and focus sessions, frontend and backend tests, and deployment to Vercel.','React 19 · TypeScript · TanStack Start/Router/Query · Express 5 · MongoDB · Mongoose · JWT','https://task-manager-fullstack-topaz.vercel.app','#e6def7','task-manager-fullstack'],
['تصنيف المشاعر من الصوت','Speech Emotion Classification','img/Emotion_no_bg.webp',[3],'تصنيف ستة مشاعر من الكلام بدقة وصلت إلى 96.9%.','Six emotions classified from speech with up to 96.9% accuracy.','في مشروع التخرج حلّلنا ٧٬٤٤٢ مقطعًا من CREMA-D واختبرنا خصائص الصوت مع الشبكات الالتفافية.','For our graduation project, we studied 7,442 CREMA-D recordings using audio features and convolutional neural networks.','Python · TensorFlow · Keras · CNN · MFCC · CREMA-D','https://manalbafaraj.github.io/portfolio/assets/documents/Speech_Emotion_Classification.pdf','#d9e7ec'],
['لوحة تحليل البيانات','Brute Force Dashboard','img/BruteForce.webp',[3,1],'لوحة تفاعلية لتحليل محاولات تسجيل الدخول وكشف أنماط هجمات brute-force.','An interactive dashboard for analyzing login attempts and visualizing brute-force patterns.','حوّلت سجلات محاولات الدخول إلى رسوم ومؤشرات بصرية تساعد على قراءة الأنماط المتكررة. قد يستغرق تشغيل المشروع لحظات.','I turned login-attempt logs into charts and summary metrics to make recurring patterns easier to review. The project may take a moment to wake.','Python · Pandas · Streamlit','https://brute-force-dashboard-dmvtp8jvnhwctbwhb8hdan.streamlit.app/','#ded9ea','brute-force-dashboard'],
['منصة الاختبارات','Exam Management','img/exam-start-laptop.webp',[1],'منصة اختبارات إلكترونية للطلاب والمشرفين، مع اختبارات مؤقتة ولوحة إدارة.','An online exam platform with timed tests for students and an administration dashboard.','طوّرت واجهات الاختبار وإدارة الأسئلة وربطتها بقاعدة البيانات.','I connected timed exams and question management to a relational database.','PHP · MySQL · JavaScript','','#f5dddf','Exam-Management-System'],
['AnimeGo','AnimeGo','img/animego-list-laptop.webp',[1],'واجهة ويب لتصفح أعمال الأنمي ضمن تجربة منظمة وواضحة.','A web interface for browsing anime titles in an organized visual layout.','نظّمت المحتوى في بطاقات بصرية لسهولة استكشاف الأعمال والتنقل بينها.','I designed a consistent card layout to make exploring titles easier.','HTML · CSS · JavaScript','','#e0e2f5','AnimeGo-Website'],
['GoSport','GoSport','img/go_sport(2).webp',[4],'تصميم تجربة تطبيق يساعد المستخدمين على إيجاد الأنشطة والمراكز الرياضية بسهولة.','A prototype for finding sports activities and venues.','صممت رحلة المستخدم من استكشاف الأنشطة إلى عرض تفاصيل المركز في نموذج تفاعلي.','I prototyped the journey from discovering activities to viewing a venue.','Figma · UI/UX',sport,'#dcebdd'],["Task Management REST API","Task Management REST API","img/journal/task-api.svg",[1],"REST API لإدارة المهام، بُنيت خلال تدريب AppRo8.","A REST API for task management, built during AppRo8 training.","بنيت الخدمة باستخدام Node.js وExpress وMongoDB وMongoose، مع مصادقة JWT وتوثيق Swagger/OpenAPI والتحقق من المدخلات ومعالجة الأخطاء. نُشرت على Render.","I built the service with Node.js, Express, MongoDB and Mongoose, adding JWT authentication, Swagger/OpenAPI documentation, input validation and error handling. Deployed on Render.","Node.js · Express · MongoDB · Mongoose · JWT · Swagger/OpenAPI","","#e6def7","task-api"],['MELORA','MELORA','img/melora-cover.webp',[1],'موقع تفاعلي لعلامة شوكولاتة فاخرة، يجمع بين الهوية البصرية والسرد السينمائي والمؤثرات البصرية وتجربة تسوق تفاعلية.','An interactive luxury chocolate website combining visual identity, cinematic storytelling, WebGL effects, scroll-driven animations, and an interactive shopping experience.','تطوير الواجهات الإبداعية','Creative Frontend Development','Next.js · React · TypeScript · Tailwind CSS · GSAP · ScrollTrigger · WebGL','https://melora-interactive-website.vercel.app/','#24140F','melora-interactive-website']]
const title=p=>p[+en],link=(url,name,cl='outline')=>`<a class="${cl}" href="${url}" target="_blank" rel="noopener">${name} ↗</a>`
const tabs=()=>T(['الرئيسية','عنّي','أعمالي','رحلتي','أدواتي','تواصل'],['Home','About','Work','Journey','Tools','Contact'])
$('.wire').innerHTML='<i></i>'.repeat(13)
function save(){try{localStorage.manalType4=JSON.stringify([af,ef,weight,en])}catch{}}
function font(){
 root.style.setProperty('--ar',af);root.style.setProperty('--en',ef);root.style.setProperty('--w',en&&ef==='OoohBaby'?400:weight);save()
}
function go(n){
 clearInterval(timer);let prev=$('#orb')?.getBoundingClientRect();page=n;root.lang=en?'en':'ar';root.dir=en?'ltr':'rtl';font()
 $('#lang').textContent=T('EN','عربي')
 ;['nav','#tabs'].forEach((sel,k)=>{$(sel).innerHTML=tabs().map((name,i)=>`<button data-p="${i}" aria-label="${name}" title="${name}" class="${i===n?'on':''}" style="--tab:${['#d7bde9','#efbc63','#eeafc7','#a6d4cd','#e9c6a9','#c8b8de'][i]}">${k?'0'+(i+1):name}${k&&i===n&&n!==0?'<i id="orb"></i>':''}</button>`).join('')})
 $('#label').textContent='0'+(page+1)+' / '+tabs()[page];$('#number').textContent=`0${page+1} / 06`
 $('#prev').disabled=!n;$('#next').disabled=n===5;$('#prev').textContent=T('→ السابق','← Back');$('#next').textContent=(tabs()[n+1]||'')+T(' ←',' →')
 art.classList.remove('enter');void art.offsetWidth;art.classList.add('enter')
 ;[home,about,work,journey,tools,contact][n]()
 let o=$('#orb'),r=o.getBoundingClientRect()
 if(n&&prev&&!reduce)o.animate([{transform:`translate(${prev.left-r.left}px,${prev.top-r.top}px)`},{transform:`translate(-9px,${(prev.top-r.top)*.45}px)`},{transform:'translateY(-4px)'},{transform:'none'}],{duration:550,easing:'ease-out'})
 if(scrollY>65)scrollTo({top:0,behavior:reduce?'instant':'smooth'})
}
function home(){
 art.innerHTML=`<div class="hero"><div class="copy"><span class="kicker">${T('مرحبًا، أنا منال','Hello, I’m Manal')}</span><h1><span class="line">${T('أطوّر منتجات رقمية،','I build digital products,')}</span><br><em>${T('من الفكرة إلى الإطلاق.','from idea to launch.')}</em></h1><p class="role"><i class="available" aria-hidden="true"></i>${T('مهندسة برمجيات Full-Stack','Full-Stack Software Engineer')}</p><div class="row"><button class="primary" data-p="2">${T('تصفّح أعمالي ←','Explore my work →')}</button><button class="under" data-p="5">${T('تواصل معي','Get in touch')}</button></div></div>
<div class="stack"><i class="glint" aria-hidden="true">✦</i><i class="glint mini" aria-hidden="true">✧</i>${[0,2,1].map((v,i)=>`<button class="folder" data-work="${v}" aria-label="${title(projects[v])}" style="--f:${['#b6cebf','#cbb4dd','#efb8c7'][i]};--x:${[1,5,0][i]}%;--y:${[47,24,0][i]}%"><img alt="" src="${projects[v][2]}"><b>${projects[v][1]}</b>${i===2?'<span class="sticker">MB<small>EST. 2026</small></span><i class="clip"></i>':''}</button>`).join('')}<button class="bounce" aria-label="${T('إعادة حركة الكتابة','Replay writing')}"><i id="orb"></i></button><span class="sig">${T('اختر ملفًا','Pick a folder')}<svg viewBox="0 0 55 36" aria-hidden="true"><path d="M3 32Q51 34 42 4M34 15L42 3 52 11"/></svg></span></div></div>`
 $('.bounce').onclick=()=>go(0)
 $('.stack').onpointermove=e=>{
  if(e.pointerType!=='mouse')return
  const r=e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.rotate=((e.clientX-r.left)/r.width-.5)*7+'deg'
 }
 $('.stack').onpointerleave=e=>e.currentTarget.style.rotate='0deg'
 const hero=$('.hero')
 fitInk(hero)
 if(!reduce){
  hero.classList.add('waiting')
  setTimeout(async()=>{
   await document.fonts.ready
   if(!hero.isConnected)return
   fitInk(hero)
   hero.classList.remove('waiting')
   writeIntro(hero)
  },root.classList.contains('intro-running')?2850:460)
 }
}
function fitInk(hero){
 if(!hero?.isConnected)return
 const title=hero.querySelector('h1')
 title.style.fontSize=''
 const size=parseFloat(getComputedStyle(title).fontSize)
 const ratio=(title.clientWidth-4)/Math.max(...Array.from(title.children,e=>e.offsetWidth))
 if(ratio<1)title.style.fontSize=size*ratio+'px'
}
window.addEventListener('resize',()=>fitInk($('.hero')))
panel.addEventListener('close',()=>document.fonts.ready.then(()=>fitInk($('.hero'))))
// Follow the shaped glyphs without splitting Arabic joins. Sample the centre of ink in each column.
function inkTrace(el){
 const cs=getComputedStyle(el),w=el.offsetWidth,h=el.offsetHeight,c=document.createElement('canvas')
 c.width=w;c.height=h
 const ctx=c.getContext('2d',{willReadFrequently:true})
 ctx.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily
 ctx.direction=root.dir;ctx.textAlign='center'
 const metrics=ctx.measureText(el.textContent)
 const baseline=(parseFloat(cs.lineHeight)+(metrics.fontBoundingBoxAscent||parseFloat(cs.fontSize))-(metrics.fontBoundingBoxDescent||0))/2
 ctx.fillText(el.textContent,w/2,baseline,w)
 const px=ctx.getImageData(0,0,w,h).data
 let curve=[]
 for(let x=0;x<w;x++){
  let sum=0,count=0
  for(let y=0;y<h;y++)if(px[(y*w+x)*4+3]>65){sum+=y;count++}
  curve.push(count?sum/count:h*.34)
 }
 return x=>{
  const j=Math.max(0,Math.min(w-1,Math.round(x)))
  const a=curve.slice(Math.max(0,j-3),j+4)
  return a.reduce((n,v)=>n+v,0)/a.length
 }
}
function writeIntro(hero){
 const rows=all('.kicker,h1 .line,h1 em')
 const nib=document.createElement('div')
 nib.className='nib';nib.setAttribute('aria-hidden','true')
 nib.innerHTML='<svg viewBox="0 0 54 38"><g stroke="#ae3664" stroke-width="2.6" fill="#ffde8b" stroke-linejoin="round"><path d="M2 19 27 4 42 11V27L27 34Z"/><path d="M2 19H24"/><circle cx="26" cy="19" r="3.6" fill="#fff8d9"/><rect x="41" y="8" width="10" height="22" rx="2"/></g></svg>'
 hero.append(nib)
 const rect=hero.getBoundingClientRect()
 const tracks=rows.map(el=>{
  const r=el.getBoundingClientRect()
  el.style.opacity=0
  return {el,x:r.left-rect.left,y:r.top-rect.top,w:r.width,h:r.height,sample:inkTrace(el)}
 })
 const end=tracks[2],orb=$('#orb'),base=orb.getBoundingClientRect()
 const underline=document.createElementNS('http://www.w3.org/2000/svg','svg')
 underline.setAttribute('class','stroke')
 underline.setAttribute('viewBox','0 0 100 10')
 underline.setAttribute('preserveAspectRatio','none')
 underline.innerHTML='<path pathLength="1" d="M1 8 Q42 0 99 5"/>'
 end.el.append(underline)
 const path=underline.firstChild
 path.style.strokeDasharray="1 1";path.style.strokeDashoffset="1"
 const times=[[0,690],[845,990],[1990,1070],[3180,520]]
 const start=performance.now()
 const at=(i,t)=>{
  const a=tracks[Math.min(i,2)],k=en?t:1-t
  return [a.x+a.w*k,a.y+(i===3?a.h-10+8*(1-k)**2+5*k*k:a.sample(a.w*k))]
 }
 function frame(now){
  if(!hero.isConnected)return
  const ms=now-start
  let i=times.filter(([s])=>ms>=s).length-1
  if(i<0)i=0
  const [s,len]=times[i],t=Math.min(1,Math.max(0,(ms-s)/len)),k=t*t*(3-2*t)*.3+t*.7
  for(let j=0;j<3;j++)if(j<i){tracks[j].el.style.opacity=1;tracks[j].el.style.clipPath='none'}
  let [x,y]=at(i,k)
  if(i<3){
   const a=tracks[i],u=(en?k:1-k)*(a.w+14)-7,side=en?'-10%':'110%'
   a.el.style.opacity=1
   a.el.style.clipPath=t===1?'none':`polygon(${side} -30%,${u+4}px -30%,${u}px 52%,${u-4}px 130%,${side} 130%)`
   if(t===1){
    const q=(ms-s-len)/(times[i+1][0]-s-len),[nx,ny]=at(i+1,0)
    x+=(nx-x)*q;y+=(ny-y)*q-Math.sin(q*Math.PI)*22
   }
  }else path.style.strokeDashoffset=(en?1:-1)*(1-k)
  nib.style.transform=`translate(${x}px,${y}px) rotate(${(en?-28:14)+4*Math.sin(ms/95)}deg)`
  if(ms<3700)requestAnimationFrame(frame)
  else{
   path.style.strokeDasharray="none"
   nib.animate([{opacity:1},{opacity:0,translate:'0 -12px'}],{duration:210,fill:'forwards'}).onfinish=()=>nib.remove()
   const dx=x+rect.left-base.left-15,dy=y+rect.top-base.top-15
   orb.style.visibility='visible'
   orb.animate([{opacity:0,transform:`translate(${dx}px,${dy}px) scale(.35)`},{opacity:1,transform:`translate(${dx*.55}px,${dy*.6-64}px)`},{transform:'none',offset:.73},{transform:'translateY(-15px)',offset:.88},{transform:'none'}],{duration:820,easing:'ease-in-out'})
  }
 }
 orb.style.visibility='hidden'
 all('.folder').forEach((f,i)=>f.animate([{translate:'0 48px',opacity:0},{translate:'0 -6px',opacity:1},{translate:'0 0',opacity:1}],{delay:2300+i*160,duration:610,fill:'backwards',easing:'ease-out'}))
 requestAnimationFrame(frame)
}

function about(){
 let str=T('أنا منال بافرج، خريجة علوم الحاسب من جامعة أم القرى بمرتبة الشرف. أحب أفهم كيف الناس يستخدمون المنتج، وأحوّل احتياجهم إلى واجهة واضحة ونظام يشتغل مع بعضه.','I’m Manal Bafaraj, a Computer Science graduate with honors from Umm Al-Qura University. I start with how people work, then build the interface and services they need.')
 art.innerHTML=`<div class="about"><div><h2>${T('أهلًا، أنا منال.','Hi, I’m Manal.')}</h2><p id="bio" aria-label="${str}"></p><button class="under" id="skip">${T('إظهار النص كاملًا','Show full text')}</button></div><div><div class="memo"><i class="doodle" aria-hidden="true">&lt;/&gt;</i><span class="hand">${T('أفهم، أصمّم، أبني.','Understand. Design. Build.')}</span><p style="min-height:0;margin-top:15px">${T('في سادن، كان السؤال كيف نحفظ إجابات الراصد حتى لو انقطع الإنترنت؟ من هنا بدأت فكرة المزامنة.','In Saden, one question shaped the design. How could field teams keep their answers when the network dropped?')}</p></div><div class="signature">Manal Bafaraj</div></div></div>`
 let i=0;function finish(){clearInterval(timer);$('#bio').textContent=str;$('#skip').textContent=T('إعادة الكتابة ↻','Replay ↻');$('#skip').onclick=start}function start(){i=0;$('#skip').textContent=T('إظهار النص كاملًا','Show full text');$('#skip').onclick=finish;timer=setInterval(()=>{if(i>=str.length)finish();else $('#bio').textContent=str.slice(0,++i)},29)}reduce?finish():start()
}
const list=()=>projects.filter(p=>!cat||p[3].includes(cat)).sort((a,b)=>a[0]==='MELORA'?-1:b[0]==='MELORA'?1:0)
function work(){
 art.innerHTML=`<div class="mid"><h2>${T('من أعمالي','Selected work')}</h2><div class="switch">${T(['الكل','الويب','التطبيقات','الذكاء والبيانات','UI/UX'],['All','Web','Apps','AI & Data','UI/UX']).map((s,i)=>`<button class="${cat===i?'on':''}" data-filter="${i}">${s}</button>`).join('')}</div><div class="deck">${list().map((p,i)=>`<button class="card" style="--bg:${p[10]}" aria-label="${title(p)}" data-card="${i}"><img draggable="false" src="${p[2]}" alt="">${p===projects[2]?'<img class="phone" src="img/taskflow-mobile.webp" alt="">':''}</button>`).join('')}</div><div id="caption" aria-live="polite"></div><div class="controls" dir="ltr"><button id="left" aria-label="Left">←</button><b id="count"></b><button id="right" aria-label="Right">→</button></div></div>`
 draw();let x,y,block=false;let deck=$('.deck')
 deck.onpointerdown=e=>{x=e.clientX;y=e.clientY;e.target.setPointerCapture(e.pointerId)}
 deck.onpointerup=e=>{let d=e.clientX-x;if(Math.abs(d)>32&&Math.abs(d)>Math.abs(e.clientY-y)){block=true;move(d>0?-1:1);setTimeout(()=>block=false,360)}}
 deck.onclick=e=>{let a=e.target.closest('.card');if(a&&!block){let i=+a.dataset.card;if(idx===i)detail(list()[i]);else{idx=i;draw()}}}
 $('#left').onclick=()=>move(-1);$('#right').onclick=()=>move(1)
}
function move(d){idx=(idx+d+list().length)%list().length;draw()}
function draw(){
 let ps=list(),p=ps[idx];all('.card').forEach((c,i)=>{let d=i-idx;if(ps.length>2&&Math.abs(d)>ps.length/2)d-=Math.sign(d)*ps.length;let a=Math.abs(d);c.style.setProperty('--dx',Math.sign(d)*(a?57+32*(a-1):0)+'%');c.style.setProperty('--ry',-Math.sign(d)*31+'deg');c.style.setProperty('--s',1-a*.125);c.style.setProperty('--o',a>2?0:1);c.style.zIndex=6-a;c.style.pointerEvents=a>2?'none':'';c.tabIndex=a>2?-1:0})
 $('#caption').innerHTML=`<h3 class="cardTitle">${title(p)}</h3><p>${p[4+Number(en)]}</p><button class="thumb" id="more">${T('تفاصيل المشروع','View project')} ↗</button>`
 $('#more').onclick=()=>detail(p);$('#count').textContent=`${String(idx+1).padStart(2,'0')} / ${String(ps.length).padStart(2,'0')}`;$('.controls').style.display=ps.length<2?'none':'flex'
}
function modal(html){$('#inside').innerHTML=html;if(!panel.open)panel.showModal();panel.scrollTop=0}
function detail(p){
 const saden=p===projects[0],images=[
  {src:'img/saden-gallery-dashboard.webp',ar:'لوحة التحكم',en:'Dashboard'},
  {src:'img/saden-gallery-map.webp',ar:'الخريطة',en:'Map'},
  {src:'img/saden-gallery-poster.webp',ar:'بوستر المشروع',en:'Project poster'}
 ];
 const gallery=saden?`<section class="saden-detail-gallery" id="sadenGallery" aria-label="${T('معرض صور سادن','Saden image gallery')}"><button class="saden-gallery-main" id="sadenGalleryOpen" type="button" aria-label="${T('تكبير الصورة الحالية','Enlarge current image')}"><img id="sadenGalleryMain" src="${images[0].src}" alt="${T(images[0].ar,images[0].en)}"><span aria-hidden="true">↗</span></button><div class="saden-gallery-thumbs" role="group" aria-label="${T('اختيار صورة','Choose an image')}">${images.map((im,i)=>`<button type="button" class="saden-gallery-thumb" data-saden-image="${i}" aria-pressed="${i===0}" aria-label="${T(im.ar,im.en)}"><img src="${im.src}" alt=""><span>${T(im.ar,im.en)}</span></button>`).join('')}</div><p id="sadenGalleryCaption" aria-live="polite">${T(images[0].ar,images[0].en)}</p><div class="saden-zoom-overlay" id="sadenZoomOverlay" hidden><button class="saden-zoom-close" id="sadenZoomClose" type="button" aria-label="${T('إغلاق التكبير','Close enlarged image')}">×</button><img id="sadenZoomImage" src="${images[0].src}" alt="${T(images[0].ar,images[0].en)}"><p id="sadenZoomCaption">${T(images[0].ar,images[0].en)}</p></div></section>`:'';
 const image=saden?gallery:`<img src="${p[2]}" alt="${title(p)}">`;
 modal(`<h2>${title(p)}</h2><p>${p[4+Number(en)]}</p>${image}<p>${p[6+Number(en)]}</p><b dir="ltr">${p[8]}</b><div class="row">${p[9]?link(p[9],p===projects[3]?T('الورقة البحثية','Research paper'):T('زيارة المشروع','Visit project'),'primary'):''}${p[11]?link(gh+'/'+p[11],'GitHub'):''}</div>${p===projects[2]?`<img src="img/taskflow-mobile.webp" alt="${T('TaskFlow على الهاتف','TaskFlow on mobile')}">`:''}`);
 if(saden){
  const state={index:0,images};
  const select=i=>{state.index=(i+images.length)%images.length;const x=images[state.index],main=$('#sadenGalleryMain'),zoom=$('#sadenZoomImage');main.src=x.src;main.alt=T(x.ar,x.en);$('#sadenGalleryCaption').textContent=T(x.ar,x.en);all('.saden-gallery-thumb').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===state.index)));if(zoom){zoom.src=x.src;zoom.alt=T(x.ar,x.en);$('#sadenZoomCaption').textContent=T(x.ar,x.en)}};
  all('.saden-gallery-thumb').forEach(b=>b.onclick=()=>select(+b.dataset.sadenImage));
  $('#sadenGalleryOpen').onclick=()=>$('#sadenZoomOverlay').hidden=false;
  $('#sadenZoomClose').onclick=()=>$('#sadenZoomOverlay').hidden=true;
  $('#sadenZoomOverlay').onclick=e=>{if(e.target.id==='sadenZoomOverlay')e.currentTarget.hidden=true};
  let startX=0,startY=0;const main=$('#sadenGalleryMain');main.onpointerdown=e=>{startX=e.clientX;startY=e.clientY};main.onpointerup=e=>{const dx=e.clientX-startX,dy=e.clientY-startY;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)){select(state.index+(dx<0?1:-1));e.preventDefault()}};
  $('#sadenGallery')._select=select;$('#sadenGallery')._next=dir=>select(state.index+dir);
 }
}
function journey(){
 const items=[
 ['10 — 11 / 2026','AppRo8',T('بنيت واجهة برمجية لإدارة المهام، ثم طوّرتها إلى TaskFlow مع تسجيل دخول وفلاتر واختبارات ونشر على الويب.','I built a task API and expanded it into TaskFlow, with authentication, filters, tests and a live deployment.'),2],
 ['10 / 2025 — 04 / 2026',T('معهد أبحاث الحج والعمرة','Hajj and Umrah Research Institute'),T('خلال تمهير عملت على منصة سادن من تصميم قاعدة البيانات إلى تطبيق الراصد ولوحة التحكم.','During Tamheer I worked on Saden, from database design to the field app and dashboard.'),0],
 ['07 — 10 / 2025',T('معسكر تصميم تجربة المستخدم','Advanced UI/UX camp'),T('من أبحاث المستخدمين إلى نموذج تفاعلي لتطبيق GoSport.','User research, interface design and an interactive GoSport prototype.'),7],
 ['06 — 09 / 2025',T('معسكر تطوير الويب المتكامل','Full-stack web bootcamp'),T('تدريب عملي في معهد خبراء الخبر على بناء الواجهات المتجاوبة وربطها بالخدمات.','Built responsive interfaces and connected them to services at Al-Khobar Experts Training Institute.')],
 ['07 — 08 / 2024','Digital Upgrade ME',T('ساهمت في تطوير تطبيقات ويب واختبارها باستخدام JavaScript وPython وPHP.','I helped develop and test web applications with JavaScript, Python and PHP.')]]
 art.innerHTML=`<div class="mid"><h2>${T('رحلتي في التطوير','My journey')}</h2><div class="flow">${items.map(([date,name,desc,i],j)=>`<details ${j===0?'open':''}><summary><small><bdi dir="ltr">${date}</bdi></small>${name}</summary><p>${desc}</p>${i!=null?`<button class="thumb" data-work="${i}">${title(projects[i])} ↗</button>`:''}</details>`).join('')}</div></div>`
}
const skills=[['Figma','Fi','#c34466','UI/UX · Prototyping · Accessibility',7],['React','⚛','#2685af','React 19 · TypeScript · JavaScript · TanStack · HTML/CSS · Tailwind CSS · Bootstrap · Radix UI',2],['Flutter','Fl','#147ac3','Flutter · Offline sync · Geolocation',0],['Node.js','JS','#47843a','Node.js · Express · NestJS · PHP · JWT · Swagger/OpenAPI · MongoDB · Mongoose · Bun',2],['SQL','SQL','#425793','PostgreSQL · Prisma · MySQL · Supabase · RBAC',0],['Python','Py','#3e699b','Python · Pandas · TensorFlow · Keras · Streamlit · C++ · Java · Azure AI · CNN',3],['Git','Git','#d34c34','GitHub · Vitest · Vercel · Render',2],['Next.js','N','#251f26','',9],['GSAP','G','#88ce02','',9],['Supabase','S','#3ecf8e','',1]]
function tools(){
 art.innerHTML=`<div class="mid"><h2>${T('صندوق أدواتي','My toolbox')}</h2><div class="stage"><button class="box" aria-expanded="false" aria-label="${T('فتح وإغلاق الصندوق','Toggle toolbox')}"><strong dir="ltr">Manal's tools</strong><span class="lid"></span></button>${skills.map(([n,s,c],i)=>`<button class="token" data-i="${i}" style="--c:${c};--r:${i%2?5:-5}deg"><img alt="" src="img/${i<7?'journal':'tech'}/${['figma','react','flutter','nodejs','postgresql','python','git','nextdotjs','gsap','supabase'][i]}.svg"><small>${n}</small></button>`).join('')}</div><div id="readout"></div></div>`
 const stage=$('.stage'),box=$('.box'),info=$('#readout')
 let prompt=()=>info.textContent=T('اضغط على القفل لفتح الصندوق','Tap the lock to open')
 prompt();layout()
 const auto=setTimeout(()=>{if(stage.isConnected)box.click()},650)
 box.onclick=async()=>{
 clearTimeout(auto);
 let on=!stage.classList.contains('open')
 if(on&&!reduce){
   if(stage.dataset.busy)return
   stage.dataset.busy='1'
   const orb=$('#orb'),a=orb.getBoundingClientRect(),b=box.getBoundingClientRect(),x=b.left+b.width/2-a.left-a.width/2,y=b.top+35-a.top
   orb.animate([{transform:'none'},{transform:`translate(${x*.56}px,${y*.5-87}px)`},{transform:`translate(${x}px,${y}px)`},{transform:`translate(${x*.5}px,${y*.5-95}px)`},{transform:'none'}],{duration:840})
   await new Promise(resolve=>setTimeout(resolve,410))
   delete stage.dataset.busy
   if(!stage.isConnected)return
 }
 stage.classList.toggle('open',on);box.setAttribute('aria-expanded',on)
 all('.token').forEach(b=>b.classList.remove('on'))
 if(!on){prompt();return}
 info.textContent=T('اختر أداة لاكتشاف دورها في مشاريعي','Pick a tool to see it at work')
 }
 all('.token').forEach((b,i)=>b.onclick=()=>{all('.token').forEach(a=>a.classList.toggle('on',a===b));let [name,,,tech,id]=skills[i];tech+=['',' \u00b7 HTML \u00b7 CSS \u00b7 JavaScript \u00b7 Bootstrap',' \u00b7 React Native \u00b7 Expo',' \u00b7 PHP \u00b7 Bun',' \u00b7 MySQL \u00b7 Supabase',' \u00b7 Pandas \u00b7 Streamlit \u00b7 Azure AI \u00b7 C++ \u00b7 Java',''][i]||'';if(i===7)tech=T('\u0625\u0637\u0627\u0631 React \u0644\u0628\u0646\u0627\u0621 \u0648\u0627\u062c\u0647\u0627\u062a MELORA \u0627\u0644\u062a\u0641\u0627\u0639\u0644\u064a\u0629.','A React framework for building MELORA\'s interactive website.');if(i===8)tech=T('\u062a\u0646\u0633\u064a\u0642 \u0627\u0644\u062d\u0631\u0643\u0627\u062a \u0648\u0627\u0644\u0627\u0646\u062a\u0642\u0627\u0644\u0627\u062a \u0641\u064a MELORA.','Coordinating motion and transitions in MELORA.');if(i===9)tech=T('\u062e\u062f\u0645\u0627\u062a \u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0648\u0627\u0644\u062e\u0644\u0641\u064a\u0629 \u0641\u064a \u062f\u0641\u062a\u0631\u0629.','Database and backend services for Daftara.');info.innerHTML=`<b>${name}</b><div dir="ltr">${tech}</div><button class="thumb" data-work="${id}">${title(projects[id])} \u2197</button>`})

}
function layout(){const stage=$('.stage');if(!stage)return;let w=stage.clientWidth/2-28,small=innerWidth<=730,cols=[-.9,-.45,0,.45,.9],row=small?[-135,-68]:[-145,-68];all('.token').forEach((b,i)=>{let r=i<5?0:1,j=i%5;b.style.setProperty('--x',cols[j]*w+'px');b.style.setProperty('--y',row[r]+'px')})}
window.addEventListener('resize',layout)
function contact(){art.innerHTML=`<div class="mid"><h2>${T('لنصنع منتجًا مفيدًا.','Let’s build something useful.')}</h2><a class="envelope" href="${mail}"><span>${T('أهلًا وسهلًا','Say hello!')}</span><i class="flap"></i><img src="img/journal/mark-color.svg" alt=""></a><a class="under" href="${mail}">${mail.slice(7)}</a><div class="center">${link(ln,'LinkedIn')}${link(gh,'GitHub')}</div></div>`}
$('.x').onclick=()=>panel.close();panel.onclick=e=>{if(e.target===panel&&e.target.getBoundingClientRect().left>e.clientX)panel.close()}
$('#lang').onclick=()=>{en=!en;go(page)}
$('#prev').onclick=()=>go(page-1);$('#next').onclick=()=>go(page+1)
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;let d=b.dataset
 if(d.p!=null)go(+d.p)
 if(d.work!=null){if(page===0){cat=0;idx=+d.work;go(2)}else detail(projects[d.work])}
 if(d.filter!=null){cat=+d.filter;idx=0;work()}

})
document.addEventListener('keydown',e=>{const g=$('#sadenGallery'),z=$('#sadenZoomOverlay');if(panel.open&&g&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();g._next(e.key==='ArrowLeft'?-1:1)}if(panel.open&&z&&!z.hidden&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();z.hidden=true;return}if(page===2&&!panel.open&&['ArrowLeft','ArrowRight'].includes(e.key))move(e.key==='ArrowLeft'?-1:1)})
function splash(){if(reduce)return;root.classList.add('intro-pending','intro-running');clearTimeout(cycle);cycle=setTimeout(()=>root.classList.remove('intro-pending','intro-running'),2950)}
$('#brand').onclick=()=>{splash();go(0)}
if(!reduce){
 const halo=$('#halo')
 function follow(e,touch=false){
  halo.classList.toggle('touch',touch)
  halo.style.left=e.clientX+'px'
  halo.style.top=e.clientY+'px'
  halo.style.opacity=1
 }
 const hide=()=>halo.style.opacity=0
 document.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')follow(e)},{passive:true})
 document.addEventListener('touchmove',e=>{if(e.touches.length===1)follow(e.touches[0],true);else hide()},{passive:true})
 for(const key of ['touchend','touchcancel','pointercancel','mouseleave'])document.addEventListener(key,hide,{passive:true})
 window.addEventListener('blur',hide)
 document.addEventListener('pointerdown',e=>{
  follow(e,e.pointerType==='touch')
  const p=document.createElement('i')
  p.className='pulse'
  p.style.cssText=`left:${e.clientX-12}px;top:${e.clientY-12}px`
  ;(panel.open?panel:document.body).append(p)
  setTimeout(()=>p.remove(),710)
 },{passive:true})
}
splash();go(0)
