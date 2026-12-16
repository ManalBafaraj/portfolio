(() => {
  "use strict";
  const pages = ["home","about","projects","experience","tools","contact"];
  const labels = {
    ar: {
      "tabs.label":"التنقل بين صفحات الدفتر","tab.home":"الرئيسية","tab.about":"عنّي","tab.projects":"أعمالي","tab.experience":"رحلتي","tab.tools":"أدواتي","tab.contact":"تواصل",
      "book.title":"دفتر منال · 2026","book.of":"من 06","page.previous":"الصفحة السابقة","page.next":"الصفحة التالية",
      "folder.hint":"حرّك المؤشر واختر ملفًا","folder.open":"اكتشف المشروع","folder.sadenAlt":"لوحة سادن لإدارة الدراسات الميدانية","folder.taskflowAlt":"لوحة مشروع TaskFlow","folder.daftaraAlt":"شاشات تطبيق دفترة",
      "about.noteLabel":"ملاحظة شخصية","about.note":"أنا منال، مهندسة برمجيات Full-Stack وخريجة علوم الحاسب من جامعة أم القرى. أستمتع بتحويل الاحتياجات إلى تجارب واضحة ومنتجات رقمية متكاملة.",
      "projects.filters":"تصفية المشاريع","projects.coverflow":"معاينة تفاعلية للمشاريع","projects.prev":"المشروع السابق","projects.next":"المشروع التالي",
      "filter.all":"كل المشاريع","filter.web":"تطوير الويب","filter.mobile":"تطبيقات الجوال","filter.data":"الذكاء الاصطناعي والبيانات","filter.ux":"UI/UX","filter.api":"الخلفية وواجهات API",
      "api.type":"الخلفية وواجهات API","api.title":"Task Management REST API","api.description":"واجهة REST لإدارة المهام، بُنيت خلال تدريب AppRo8.",
      "toolbox.tap":"اضغط لفتح الصندوق","toolbox.label":"أدوات وتقنيات مستخدمة","toolbox.choose":"اختر أداة لعرض نبذة عنها.","toolbox.open":"إغلاق الصندوق","toolbox.closed":"اضغط لفتح الصندوق","toolbox.project":"مشروع مرتبط",
      "aria.prev":"الصفحة السابقة","aria.next":"الصفحة التالية","folder.aria":"معاينة مشروع"
    },
    en: {
      "tabs.label":"Journal page navigation","tab.home":"Home","tab.about":"About","tab.projects":"Projects","tab.experience":"Journey","tab.tools":"Toolkit","tab.contact":"Contact",
      "book.title":"Manal’s Journal · 2026","book.of":"of 06","page.previous":"Previous page","page.next":"Next page",
      "folder.hint":"Choose a project folder","folder.open":"Explore project","folder.sadenAlt":"Saden field studies dashboard","folder.taskflowAlt":"TaskFlow project dashboard","folder.daftaraAlt":"Daftara app screens",
      "about.noteLabel":"A note about me","about.note":"I’m Manal, a Full-Stack Software Engineer and Computer Science graduate from Umm Al-Qura University. I enjoy turning needs into clear experiences and complete digital products.",
      "projects.filters":"Filter projects","projects.coverflow":"Interactive project preview","projects.prev":"Previous project","projects.next":"Next project",
      "filter.all":"All projects","filter.web":"Web development","filter.mobile":"Mobile apps","filter.data":"AI & data","filter.ux":"UI/UX","filter.api":"Backend & APIs",
      "api.type":"Backend & APIs","api.title":"Task Management REST API","api.description":"A task management REST API built during the AppRo8 training program.",
      "toolbox.tap":"Tap to open the toolbox","toolbox.label":"Tools and technologies","toolbox.choose":"Choose a tool to see a short note.","toolbox.open":"Close the toolbox","toolbox.closed":"Tap to open the toolbox","toolbox.project":"Related project",
      "aria.prev":"Previous page","aria.next":"Next page","folder.aria":"Project preview"
    }
  };
  const lang = () => document.documentElement.lang === "en" ? "en" : "ar";
  const localized = (node, key) => {
    const value = labels[lang()][key];
    if (value != null) node.textContent = value;
  };
  function applyCopy() {
    document.querySelectorAll("[data-journal-copy]").forEach(el => localized(el, el.dataset.journalCopy));
    document.querySelectorAll("[data-journal-copy-aria]").forEach(el => {
      const value = labels[lang()][el.dataset.journalCopyAria];
      if (value) el.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-journal-alt]").forEach(el => {
      const value = labels[lang()][el.dataset.journalAlt];
      if (value) el.alt = value;
    });
    document.querySelectorAll(".toolbox-title").forEach(el => el.textContent = lang() === "en" ? "Manal’s tools" : "أدوات منال");
    document.querySelectorAll("#toolboxToggle").forEach(el => {
      const open = el.getAttribute("aria-expanded") === "true";
      el.querySelector(".toolbox-hint").textContent = open ? labels[lang()]["toolbox.open"] : labels[lang()]["toolbox.closed"];
    });
    document.documentElement.dir = lang() === "ar" ? "rtl" : "ltr";
    renderDots();
  }
  const pageNodes = pages.map(key => document.querySelector('.journal-page[data-journal-page="'+key+'"]')).filter(Boolean);
  let current = "home";
  const setPage = (key, opts = {}) => {
    if (!pages.includes(key)) key = "home";
    current = key;
    document.body.classList.add("has-journal");
    pageNodes.forEach(page => {
      const active = page.dataset.journalPage === key;
      page.classList.toggle("is-active", active);
      page.hidden = !active;
      page.setAttribute("aria-hidden", String(!active));
      if (active) page.removeAttribute("inert"); else page.setAttribute("inert", "");
    });
    const tabRail=document.getElementById("navPanel");
    if(tabRail){const index=pages.indexOf(key);const step=matchMedia("(max-width: 900px)").matches?71:81;tabRail.style.setProperty("--indicator-y",(15+index*step)+"px");tabRail.style.setProperty("--indicator-x",(((index+.5)/pages.length)*100)+"%");}
    document.querySelectorAll(".journal-tab").forEach((tab, index) => {
      const active = tab.dataset.journalPage === key;
      if (active) tab.setAttribute("aria-current","page"); else tab.removeAttribute("aria-current");
      tab.style.setProperty("--tab-index", index);
    });
    const number = String(pages.indexOf(key)+1).padStart(2,"0");
    const count = document.getElementById("journalPageNumber");
    if (count) count.textContent = number;
    const book = document.getElementById("journalBook");
    if(book) book.style.setProperty("--active-page", pages.indexOf(key));
    renderDots();
    if(opts.hash !== false && location.hash !== "#"+key) history.pushState({journalPage:key},"","#"+key);
    if(opts.scroll !== false) {
      const target = document.getElementById("journalBook");
      target?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
    }
    if(key === "tools") { prepareToolbox(); openToolbox(); }
    if(key === "contact") openEnvelope();
    applyCopy();
  };
  window.updatePageIndex = () => {
    const hash = location.hash.slice(1);
    if (pages.includes(hash)) {
      const target = document.getElementById(hash);
      const owningPage = target?.closest(".journal-page");
      if (owningPage && owningPage.dataset.journalPage !== current) setPage(owningPage.dataset.journalPage,{hash:false,scroll:false});
    }
  };
  function renderDots(){
    const host=document.getElementById("journalPageDots"); if(!host)return;
    host.replaceChildren(...pages.map((key,i)=>{
      const b=document.createElement("button");b.type="button";b.setAttribute("aria-label",labels[lang()]["tab."+key]);b.setAttribute("aria-current",String(current===key));b.addEventListener("click",()=>setPage(key));return b;
    }));
  }
  const resolvePageForTarget = target => {
    const owner = target?.closest?.(".journal-page");
    return owner?.dataset.journalPage || (target?.id==="top"||target?.id==="home"?"home":null);
  };
  document.addEventListener("click", event => {
    const anchor = event.target.closest("a[href^='#']");
    if(!anchor)return;
    const id=decodeURIComponent(anchor.getAttribute("href").slice(1));
    const target=document.getElementById(id);
    const key=resolvePageForTarget(target);
    if(!key)return;
    event.preventDefault();
    setPage(key);
    if(key==="projects" && target?.id && !["featured","projects"].includes(target.id)){
      window.setTimeout(()=>document.getElementById(target.id)?.scrollIntoView({behavior:"smooth",block:"center"}),80);
    }
  },true);
  window.addEventListener("resize",()=>{const rail=document.getElementById("navPanel");if(!rail)return;const index=pages.indexOf(current);const step=matchMedia("(max-width: 900px)").matches?71:81;rail.style.setProperty("--indicator-y",(15+index*step)+"px");rail.style.setProperty("--indicator-x",(((index+.5)/pages.length)*100)+"%");},{passive:true});
  window.addEventListener("popstate",()=>{const key=pages.includes(location.hash.slice(1))?location.hash.slice(1):"home";setPage(key,{hash:false,scroll:false});});
  document.getElementById("journalPrevious")?.addEventListener("click",()=>setPage(pages[Math.max(0,pages.indexOf(current)-1)]));
  document.getElementById("journalNext")?.addEventListener("click",()=>setPage(pages[Math.min(pages.length-1,pages.indexOf(current)+1)]));
  document.addEventListener("keydown",event=>{
    if(event.altKey||event.ctrlKey||event.metaKey)return;
    const active=document.activeElement;
    if(active?.matches("input,textarea,select,[contenteditable=true],[role=dialog] *")||active?.closest("dialog"))return;
    if(active?.closest(".saden-gallery,.lightbox,dialog"))return;
    if(event.key==="PageDown"||event.key==="ArrowDown"&&event.altKey){event.preventDefault();setPage(pages[Math.min(5,pages.indexOf(current)+1)]);}
    if(event.key==="PageUp"||event.key==="ArrowUp"&&event.altKey){event.preventDefault();setPage(pages[Math.max(0,pages.indexOf(current)-1)]);}
    if(active?.closest(".journal-tabs")&&(event.key==="ArrowLeft"||event.key==="ArrowRight")){event.preventDefault();const forward=(lang()==="ar"?event.key==="ArrowLeft":event.key==="ArrowRight");setPage(pages[Math.max(0,Math.min(5,pages.indexOf(current)+(forward?1:-1)))]);}
    if(event.key==="Home"&&event.altKey){event.preventDefault();setPage("home");}
    if(event.key==="End"&&event.altKey){event.preventDefault();setPage("contact");}
  });
  const langButton=document.getElementById("langToggle");
  langButton?.addEventListener("click",()=>setTimeout(applyCopy,0));
  new MutationObserver(applyCopy).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  document.querySelectorAll("[data-project-filter]").forEach(button=>button.addEventListener("click",()=>{
    const category=button.dataset.projectFilter;
    document.querySelectorAll("[data-project-filter]").forEach(b=>{const on=b===button;b.classList.toggle("is-active",on);b.setAttribute("aria-pressed",String(on));});
    document.querySelectorAll("[data-project-item]").forEach(item=>{
      const kinds=(item.dataset.projectKinds||"").split(/\s+/);
      item.classList.toggle("is-filtered-out",category!=="all"&&!kinds.includes(category));
    });
    buildCoverflow(category);
  }));
  const projectOrder=["daftara","saden","taskflow","task-api","emotion-project","brute-dashboard","exam-project","gosport-project","anime-project"];
  const projectData=()=>projectOrder.map(id=>document.getElementById(id)).filter(Boolean);
  let carouselItems=[],carouselIndex=0;
  function buildCoverflow(filter="all"){
    const host=document.getElementById("coverflowStage");if(!host)return;
    carouselItems=projectData().filter(item=>filter==="all"||(item.dataset.projectKinds||"").split(/\s+/).includes(filter));
    carouselIndex=Math.min(carouselIndex,Math.max(0,carouselItems.length-1));
    host.replaceChildren();
    carouselItems.forEach((article,index)=>{
      const b=document.createElement("button");b.className="coverflow-card";b.type="button";
      const img=article.querySelector(".project-media img,.daftara-artwork img,img");
      const title=article.querySelector("h3")?.textContent.trim()||article.id;
      if(img){const clone=img.cloneNode();clone.loading="lazy";clone.alt=title;b.append(clone);}
      const name=document.createElement("strong");name.textContent=title;b.append(name);
      b.addEventListener("click",()=>{if(index!==carouselIndex){carouselIndex=index;updateCoverflow();return;}setPage("projects");setTimeout(()=>article.scrollIntoView({behavior:"smooth",block:"center"}),70);});
      host.append(b);
    });
    updateCoverflow();
  }
  function updateCoverflow(){
    const host=document.getElementById("coverflowStage");if(!host)return;
    [...host.children].forEach((card,index)=>{
      const delta=index-carouselIndex;card.dataset.offset=Math.abs(delta)>1?"far":String(delta);
      card.setAttribute("aria-current",String(delta===0));card.tabIndex=Math.abs(delta)>1?-1:0;
    });
    const currentNode=document.getElementById("coverflowCurrent"),totalNode=document.getElementById("coverflowTotal");
    if(currentNode)currentNode.textContent=String(carouselIndex+1).padStart(2,"0");
    if(totalNode)totalNode.textContent=String(carouselItems.length).padStart(2,"0");
  }
  const shiftCarousel=delta=>{if(!carouselItems.length)return;carouselIndex=(carouselIndex+delta+carouselItems.length)%carouselItems.length;updateCoverflow();};
  document.querySelector(".coverflow-prev")?.addEventListener("click",()=>shiftCarousel(-1));
  document.querySelector(".coverflow-next")?.addEventListener("click",()=>shiftCarousel(1));
  document.getElementById("coverflowStage")?.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")shiftCarousel(-1);if(e.key==="ArrowRight")shiftCarousel(1);});
  document.querySelectorAll(".project-folder").forEach(folder=>folder.addEventListener("click",()=>{const key=folder.getAttribute("href").slice(1);}));
  const toolInfo={
    figma:{en:"Product flows and interface prototypes.",ar:"لتخطيط تدفق المنتج ونماذج الواجهات.",project:"gosport-project"},
    react:{en:"Interactive interfaces for TaskFlow.",ar:"لبناء واجهة TaskFlow التفاعلية.",project:"taskflow"},
    typescript:{en:"Typed application logic.",ar:"لتنظيم منطق التطبيق بالأنواع.",project:"taskflow"},
    javascript:{en:"Browser interactions and product behavior.",ar:"للتفاعلات وسلوك المنتج.",project:"taskflow"},
    nodedotjs:{en:"Server-side application logic.",ar:"لمنطق التطبيق في الخادم.",project:"task-api"},
    express:{en:"REST API routes and middleware.",ar:"لمسارات REST API والوسائط.",project:"task-api"},
    flutter:{en:"Cross-platform mobile applications.",ar:"لبناء تطبيقات جوال متعددة المنصات.",project:"saden"},
    python:{en:"Data analysis and machine-learning work.",ar:"لتحليل البيانات ومشاريع تعلم الآلة.",project:"emotion-project"},
    pandas:{en:"Working with structured datasets.",ar:"للتعامل مع مجموعات البيانات.",project:"emotion-project"},
    tensorflow:{en:"Training and evaluating audio models.",ar:"لتدريب نماذج الصوت وتقييمها.",project:"emotion-project"},
    streamlit:{en:"Interactive data dashboards.",ar:"لبناء لوحات بيانات تفاعلية.",project:"brute-dashboard"},
    mongodb:{en:"Document storage for application data.",ar:"لحفظ بيانات التطبيق في قاعدة وثائق.",project:"task-api"},
    github:{en:"Source control and project repositories.",ar:"لإدارة الشفرة ومستودعات المشاريع.",project:"taskflow"},
    vercel:{en:"Deploying the TaskFlow application.",ar:"لنشر تطبيق TaskFlow.",project:"taskflow"},
    render:{en:"Hosting backend services.",ar:"لاستضافة خدمات الخلفية.",project:"task-api"}
  };
  function prepareToolbox(){
    const host=document.getElementById("toolboxIcons"),toggle=document.getElementById("toolboxToggle");
    if(!host||host.dataset.ready)return;
    const cards=[...document.querySelectorAll(".stack-card:not(.stack-card-practices)")];
    cards.forEach(card=>card.querySelectorAll(".stack-tools li").forEach(li=>{
      const icon=li.dataset.techIcon;if(!icon)return;
      const name=li.querySelector(".tech-name")?.textContent.trim()||li.textContent.trim().replace(/\s+/g," ");
      const chip=document.createElement("button");chip.type="button";chip.className="toolbox-chip";chip.setAttribute("aria-label",name);
      const img=document.createElement("img");img.src="img/tech/"+icon+".svg";img.alt="";img.loading="lazy";img.onerror=()=>img.remove();
      const text=document.createElement("span");text.dir="auto";text.textContent=name;chip.append(img,text);
      chip.addEventListener("click",()=>{
        const info=toolInfo[icon],detail=document.getElementById("toolboxDetail");
        detail.replaceChildren();
        const p=document.createElement("span");p.textContent=info?(lang()==="en"?info.en:info.ar):name;detail.append(p);
        if(info?.project){const link=document.createElement("a");link.href="#"+info.project;link.className="tool-related-link";link.textContent=(lang()==="en"?" · Related project: ":" · مشروع مرتبط: ")+(document.getElementById(info.project)?.querySelector("h3")?.textContent.trim()||"");detail.append(link);}
      });
      host.append(chip);
    }));
    host.dataset.ready="true";
    const practice=document.querySelector(".stack-card-practices");
    if(practice)document.querySelector(".toolbox-stage")?.after(practice);
    document.querySelector(".stack-grid")?.remove();
    toggle?.addEventListener("click",()=>{
      const open=toggle.getAttribute("aria-expanded")!=="true";
      toggle.setAttribute("aria-expanded",String(open));
      const hint=toggle.querySelector(".toolbox-hint");if(hint)hint.textContent=open?(lang()==="en"?"Close the toolbox":"إغلاق الصندوق"):(lang()==="en"?"Tap to open the toolbox":"اضغط لفتح الصندوق");
      if(open)document.getElementById("toolboxDetail").textContent=labels[lang()]["toolbox.choose"];
      else document.getElementById("toolboxDetail").textContent="";
    });
  }
  function openToolbox(){const t=document.getElementById("toolboxToggle");if(t&&t.getAttribute("aria-expanded")!=="true")t.setAttribute("aria-expanded","true");}
  function openEnvelope(){
    const envelope=document.querySelector(".contact-envelope");if(!envelope||envelope.dataset.opened)return;
    envelope.dataset.opened="true";
    if(matchMedia("(prefers-reduced-motion: reduce)").matches){envelope.classList.add("is-open");return;}
    requestAnimationFrame(()=>envelope.classList.add("is-open"));
  }
  let startX=0,startY=0;
  document.getElementById("journalBook")?.addEventListener("touchstart",e=>{if(e.target.closest("a,button,.project-coverflow,.saden-gallery"))return;startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY;},{passive:true});
  document.getElementById("journalBook")?.addEventListener("touchend",e=>{
    if(!startX||e.target.closest("a,button,.project-coverflow,.saden-gallery"))return;
    const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;
    if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.25){const forward=lang()==="ar"?dx<0:dx>0;setPage(pages[Math.max(0,Math.min(5,pages.indexOf(current)+(forward?1:-1)))]);}
    startX=0;startY=0;
  },{passive:true});
  const cursor=document.getElementById("journalCursor"),ripples=document.getElementById("journalRipples");
  const finePointer=matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(finePointer&&cursor){
    document.addEventListener("pointermove",e=>{cursor.style.left=e.clientX+"px";cursor.style.top=e.clientY+"px";cursor.classList.add("is-visible");});
    document.addEventListener("pointerover",e=>cursor.classList.toggle("is-hover",!!e.target.closest("a,button,[role=button]")));
    document.addEventListener("pointerdown",e=>{const dot=document.createElement("i");dot.className="journal-ripple";dot.style.left=e.clientX+"px";dot.style.top=e.clientY+"px";ripples.append(dot);setTimeout(()=>dot.remove(),600);});
  }
  document.querySelectorAll(".journal-page").forEach(page=>{
    const paths=page.querySelectorAll(".idea-underline-path,.about-sketch path[stroke],.stack-trail-path");
    if(paths.length){page.classList.add("has-draw-path");}
  });
  buildCoverflow();
  if(current === "tools") prepareToolbox();
  applyCopy();
  document.body.classList.add("has-journal");
  const hash=location.hash.slice(1);
  const initialTarget=document.getElementById(hash);
  const initialPage=resolvePageForTarget(initialTarget)|| (pages.includes(hash)?hash:"home");
  setPage(initialPage,{hash:false,scroll:false});
  if(initialTarget&&initialTarget.id!=="home")requestAnimationFrame(()=>initialTarget.scrollIntoView({block:"start"}));
  const dialog=document.querySelector(".lightbox");
  if(dialog)dialog.addEventListener("keydown",()=>{});
})();