import {tilt,icons} from './stage.mjs';
const root = document.documentElement, locale=root.lang.split('-')[0];
const lang=locale==='fa'?'fa':locale;
const basic=!['en','fa'].includes(lang), fa=lang==='fa';
const loc=(a,b)=>fa?a:b;
const $=(s,node=document)=>node.querySelector(s);
const $$=(s,node=document)=>[...node.querySelectorAll(s)];
const base='./',media=new URL('../',import.meta.url).href;

// Public Cat exterior viewers, hosted by the manufacturer. Keep each spin set intact.
function equipment(parent,regional=false){
 const sources=["https://s7d2.scene7.com/s7viewers/html5/SpinViewer.html?serverUrl=https://s7d2.scene7.com/is/image/&config=Caterpillar/Catdotcom%20Spin%20Sets&contentRoot=https://s7d2.scene7.com/skins/&asset=Caterpillar/777%2005B%20%2D%20Exterior","https://s7d2.scene7.com/s7viewers/html5/SpinViewer.html?serverUrl=https://s7d2.scene7.com/is/image/&config=Caterpillar/CC%2DSS&contenturl=https://s7d2.scene7.com/skins/&asset=Caterpillar/320NA%20Exterior%20Spin%20Set","https://s7d2.scene7.com/s7viewers/html5/SpinViewer.html?serverUrl=https://s7d2.scene7.com/is/image/&config=Caterpillar/Catdotcom%20Spin%20Sets&contentRoot=https://s7d2.scene7.com/skins/&asset=Caterpillar/MD6250%20Config%201%20Exterior"];
 const labels={
  fa:['دامپتراک','بیل مکانیکی','حفاری','نمای کامل','قطعات کاترپیلار'],
  en:['Haul truck','Excavator','Drill','Full view','Cat parts'],
  ar:['شاحنة','حفارة','مثقاب','عرض كامل','قطع كاتربيلر'],
  tr:['Kamyon','Ekskavatör','Sondaj','Tam görünüm','Cat parçaları'],
  zh:['矿用卡车','挖掘机','钻机','完整视图','卡特彼勒配件']
 }[lang];
 const models=['777','320','MD6250'];
 const recovery={
  fa:['در حال دریافت نمای ۳۶۰ درجه','نمای ۳۶۰ درجه در دسترس نیست','تلاش دوباره','نمای رسمی سازنده'],
  en:['Loading 360° view','360° view unavailable','Retry','Manufacturer’s viewer'],
  ar:['جارٍ تحميل العرض ٣٦٠°','العرض ٣٦٠° غير متاح','إعادة المحاولة','عرض الشركة المصنعة'],
  tr:['360° görünüm yükleniyor','360° görünüm kullanılamıyor','Yeniden dene','Üreticinin görünümü'],
  zh:['正在加载360°视图','360°视图暂不可用','重试','制造商视图']
 }[lang];
 // The spin sets remain hosted by Caterpillar. Each has 36 distinct camera angles.
 const rows=[['777_05B_Off-Highway_Truck_High_',36,2],['320_NA_exterior_',35,3],['MD6250_Mining_Drill_Config1_High_',36,2]];
 const captions={
  fa:['زاویه قبلی','زاویه بعدی','تمام‌صفحه','بستن','تصاویر در دسترس نیستند'],
  en:['Previous angle','Next angle','Full screen','Close','Images unavailable'],
  ar:['الزاوية السابقة','الزاوية التالية','ملء الشاشة','إغلاق','الصور غير متاحة'],
  tr:['Önceki açı','Sonraki açı','Tam ekran','Kapat','Görseller mevcut değil'],
  zh:['上一个角度','下一个角度','全屏','关闭','图片暂不可用']
 }[lang];
 const panel=document.createElement('section');
 panel.className='af-spin '+(regional?'regional-spin':'depth-only');
 panel.setAttribute('aria-label','Caterpillar 360°');
 const glyph=(d)=>'<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
 const expand=glyph('M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5');
 panel.innerHTML='<div class="spin-body"><div class="spin-studio">'+
  '<div class="turn-orbit" aria-hidden="true"><i></i></div>'+
  '<div class="spin-window" role="group" tabindex="0"></div>'+
  '<div class="spin-source"><a target="_blank" rel="noopener noreferrer"></a><a></a></div>'+
  '<button class="spin-expand" type="button" aria-label="'+captions[2]+'">'+expand+'</button>'+
  '<div class="spin-ruler" dir="ltr"><button type="button" aria-label="'+captions[0]+'">'+glyph('M15 5l-7 7 7 7')+'</button><input type="range" min="0" max="35" step="1" value="0" aria-label="360°"><button type="button" aria-label="'+captions[1]+'">'+glyph('M9 5l7 7-7 7')+'</button></div>'+
  '</div><div class="spin-nav"></div></div>';
 const pane=$('.spin-window',panel),nav=$('.spin-nav',panel);
 const [source,parts]=$$('.spin-source a',panel);
 const studio=$('.spin-studio',panel),toggle=$('.spin-expand',panel),range=$('.spin-ruler input',panel);
 const [prev,next]=$$('.spin-ruler button',panel);
 const orbit=$('.turn-orbit i',panel);
 const recoveryBar=document.createElement('div');recoveryBar.className='spin-recovery';
 const status=document.createElement('span');status.setAttribute('role','status');
 const retry=document.createElement('button');retry.type='button';retry.textContent=recovery[2];retry.hidden=true;
 const official=document.createElement('a');official.textContent=recovery[3];official.target='_blank';official.rel='noopener noreferrer';official.hidden=true;
 recoveryBar.append(status);recoveryBar.append(retry);recoveryBar.append(official);studio.append(recoveryBar);
 const magnify=document.createElement('button');
 magnify.className='spin-zoom';magnify.type='button';
 const zoomLabel={fa:'بزرگ‌نمایی',en:'Zoom in',ar:'تكبير',zh:'放大',tr:'Yakınlaştır'}[lang];
 magnify.setAttribute('aria-label',zoomLabel);
 const magnifier=glyph('M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M7 10h6M10 7v6');
 let zoom=1,panX=0,panY=0,coast=0;
 function zoomTo(z,x=0,y=0){
  zoom=z;panX=x;panY=y;
  pane.style.setProperty('--mag',String(z));
  pane.style.setProperty('--pan-x',x+'px');pane.style.setProperty('--pan-y',y+'px');
  magnify.setAttribute('aria-pressed',String(z>1));
  magnify.innerHTML=z>1?glyph('M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M7 10h6'):magnifier;
 }
 magnify.onclick=()=>zoomTo(zoom>1?1:2.1);
 magnify.innerHTML=magnifier;studio.append(magnify);
 pane.ondblclick=()=>{if(dialog.open)magnify.onclick();else toggle.onclick()};

 parts.href=(regional?'../en/':'./')+'products/caterpillar/';parts.textContent=labels[4];
 const dialog=document.createElement('dialog');dialog.className='af-spin-modal';
 dialog.setAttribute('aria-label','Caterpillar 360°');
 panel.append(dialog);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),limited=navigator.connection?.saveData;
 let active=-1,index=0,sequence=0,dragging=null,autoTimer,settleTimer,firstTimer;
 let pictures=new Map(),loads=new Map(),queue=[],pending=0,shown=-1,sharp=false,firstPaint=true,automatic=true;
 const cycle=n=>(n%36+36)%36;
 function frameURL(n,width){
  const [prefix,last,digits]=rows[active];
  return 'https://s7d2.scene7.com/is/image/Caterpillar/'+prefix+String(last-n).padStart(digits,'0')+'?wid='+width+'&fmt=jpg&qlt=92';
 }
 function present(img,n,fine){
  if(index!==n||shown===n&&sharp&&!fine)return;
  clearTimeout(firstTimer);
  pane.replaceChildren(img);pane.removeAttribute('aria-busy');
  studio.classList.remove('unavailable');studio.classList.add('loaded');
  recoveryBar.hidden=true;retry.hidden=true;official.hidden=true;status.textContent='';
  shown=n;sharp=fine;
  if(firstPaint){
   firstPaint=false;
   if(automatic&&!limited&&!reduced.matches){
    // One short introductory turn. A touch, keystroke or click takes over immediately.
    let bounce=false;
    const tick=()=>{
     if(!automatic||document.hidden||reduced.matches||!studio.isConnected)return;
     if(index===cycle(n-4))bounce=true;
     if(bounce&&index===n)return;
     const dest=cycle(index+(bounce?1:-1));
     if(!pictures.has(dest)){request(dest).then(img=>{if(img&&automatic&&firstPaint===false)autoTimer=setTimeout(tick,180)});return}
     select(dest);
     autoTimer=setTimeout(tick,bounce?110:95);
    };
    autoTimer=setTimeout(tick,1600);
   }
  }
 }
 function request(n,fine=false){
  const width=fine?(dialog.open?2000:Math.min(1440,Math.max(960,Math.round(pane.clientWidth*(devicePixelRatio||1)/160)*160))):(limited?480:800);
  const key=n+':'+width;
  if(loads.has(key)){const existing=loads.get(key);if(fine)existing.then(img=>{if(img&&loads.get(key)===existing)present(img,n,true)});return existing}
  const token=sequence;
  const job=new Promise(resolve=>{
   const img=new Image();
   img.alt='Cat '+models[active]+' · '+labels[active];img.draggable=false;img.decoding=firstPaint?'sync':'async';
   img.fetchPriority=(n===index?'high':'low');
   img.onload=()=>{
    if(token===sequence){
     if(!fine){pictures.set(n,img);if(img.decode&&!limited)img.decode().catch(()=>{});}
     else {for(const [id] of loads)if(!id.endsWith(':800')&&!id.endsWith(':480')&&id!==key)loads.delete(id)}
     present(img,n,fine);
    }
    resolve(img);
   };
   img.onerror=()=>{if(token===sequence)loads.delete(key);resolve(false)};
   img.src=frameURL(n,width);
  });
  loads.set(key,job);
  return job;
 }
 function fill(){
  const token=sequence;
  while(pending<3&&queue.length){
   const n=queue.shift();
   if(pictures.has(n))continue;
   pending++;
   request(n).finally(()=>{if(token===sequence){pending--;fill()}});
  }
 }
 function select(n){
  index=cycle(n);range.value=String(index);range.setAttribute('aria-valuetext',index*10+'°');
  range.style.setProperty('--pos',index/35*100+'%');
  orbit.style.setProperty('--azimuth',index*10+'deg');
  if(shown!==index)sharp=false;
  const current=pictures.get(index);
  if(current)present(current,index,false);
  else request(index);
  clearTimeout(settleTimer);
  settleTimer=setTimeout(()=>{if(!dragging&&!coast&&studio.isConnected&&(!limited||dialog.open))request(index,true)},160);
  const count=limited?1:(automatic?5:dragging?12:7);
  queue=[];
  for(let k=1;k<=count;k++)queue.push(cycle(index+k),cycle(index-k));
  fill();
 }
 function takeOver(){
  automatic=false;clearTimeout(autoTimer);
  if(coast){cancelAnimationFrame(coast);coast=0}
 }
 range.onpointerdown=takeOver;pane.onfocus=takeOver;
 function step(d){takeOver();select(index+d)}
 function show(i,force=false){
  if(active===i&&!force)return;
  clearTimeout(autoTimer);clearTimeout(firstTimer);clearTimeout(settleTimer);
  if(active!==-1)takeOver();
  sequence++;active=i;shown=-1;firstPaint=true;sharp=false;
  pictures.clear();loads.clear();queue=[];pending=0;dragging=null;
  studio.classList.remove('loaded','unavailable');
  const name='Cat '+models[i]+' · '+labels[i]+' 360°';
  pane.setAttribute('aria-label',name);range.setAttribute('aria-label',name);
  pane.setAttribute('aria-busy','true');
  const photo=new Image();photo.alt=labels[i];photo.className='spin-local';
  photo.src=media+'photos/'+['afra-cat-800','hero-excavator','drilling-rig-800'][i]+'.webp';
  pane.replaceChildren(photo);recoveryBar.hidden=false;retry.hidden=true;official.hidden=true;
  status.textContent=recovery[0];official.href=sources[i];
  Array.from(nav.children).filter(el=>el.getAttribute('aria-hidden')!=='true').forEach((el,k)=>el.setAttribute('aria-pressed',String(k===i)));
  source.href=sources[i];source.textContent='CAT '+models[i];
  source.setAttribute('aria-label',labels[3]+' Cat '+models[i]+' 360°');
  firstTimer=setTimeout(()=>{
   if(shown!==-1)return;
   // A neighboring angle can still rescue the view when the starting frame fails.
   for(let offset=1;offset<=7;offset++){
    const candidate=[cycle(index+offset),cycle(index-offset)].find(n=>pictures.has(n));
    if(candidate!==undefined){select(candidate);return}
   }
   pane.removeAttribute('aria-busy');studio.classList.add('unavailable');
   status.textContent=recovery[1];retry.hidden=false;official.hidden=false;
  },6500);
  select(i===0?22:4);
 }
 models.forEach((name,i)=>{
  const button=document.createElement('button');button.type='button';
  button.textContent=labels[i];button.onclick=()=>show(i);nav.append(button);
 });
 retry.onclick=()=>{takeOver();show(active,true)};
 prev.onclick=()=>step(-1);next.onclick=()=>step(1);
 range.oninput=()=>{takeOver();select(Number(range.value))};
 pane.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();takeOver();
  select(e.key==='Home'?0:e.key==='End'?35:index+(e.key==='ArrowRight'?1:-1));
 };
 pane.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||studio.classList.contains('unavailable'))return;
  takeOver();
  dragging={id:e.pointerId,x:e.clientX,y:e.clientY,n:index,last:e.clientX,t:e.timeStamp,v:0,px:panX,py:panY};
  pane.setPointerCapture(e.pointerId);
 };
 pane.onpointermove=e=>{
  const d=dragging;if(!d||d.id!==e.pointerId)return;
  const w=pane.clientWidth;
  if(zoom>1){
   const x=w*.42,y=pane.clientHeight*.44;
   panX=Math.max(-x,Math.min(x,d.px+e.clientX-d.x));
   panY=Math.max(-y,Math.min(y,d.py+e.clientY-d.y));
   pane.style.setProperty('--pan-x',panX+'px');pane.style.setProperty('--pan-y',panY+'px');return
  }
  const dt=Math.max(6,e.timeStamp-d.t);
  d.v=d.v*.38+(e.clientX-d.last)*36/w/dt*.62;
  d.t=e.timeStamp;d.last=e.clientX;
  const n=cycle(d.n+Math.round((e.clientX-d.x)*36/w));
  if(n!==index)select(n);
 };
 pane.onpointercancel=()=>{dragging=null;select(index)};
 pane.onlostpointercapture=e=>{
  const d=dragging;dragging=null;
  if(!d||zoom>1||reduced.matches||e.timeStamp-d.t>95||Math.abs(d.v)<.012){select(index);return}
  const velocity=Math.max(-.036,Math.min(.036,d.v));
  const start=performance.now(),from=index;
  function glide(now){
   const dt=now-start;
   const dest=cycle(from+Math.round(velocity*154*(1-Math.exp(-dt/154))));
   if(dest!==index)select(dest);
   if(dt<515)coast=requestAnimationFrame(glide);else{coast=0;select(index)}
  }
  coast=requestAnimationFrame(glide)
 };
 const body=$('.spin-body',panel);
 toggle.onclick=()=>{
  takeOver();
  if(dialog.open){dialog.close();return}
  if(!dialog.showModal){source.click();return}
  dialog.append(studio);dialog.showModal();zoomTo(1);
  toggle.setAttribute('aria-label',captions[3]);toggle.innerHTML=glyph('M5 5l14 14M19 5 5 19');toggle.focus();
  request(index,true);
 };
 dialog.onclose=()=>{
  zoomTo(1);body.prepend(studio);toggle.innerHTML=expand;
  toggle.setAttribute('aria-label',captions[2]);toggle.focus({preventScroll:true});
 };
 if(regional)parent.after(panel);else parent.prepend(panel);
 if(regional&&'IntersectionObserver' in window){
  const near=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){near.disconnect();if(active<0)show(0)}},{rootMargin:'480px'});
  near.observe(panel);
 }else show(0);
}

function enhance(){
 const bar=$('.afra-languages');
 if(!bar || $('.af-spin'))return;
 const hero=$('.af-display');
 if(!basic && (!hero || !$('#home-categories') || !$('#af-title')))return;
 const contacts=document.createElement('div');
 contacts.className='af-direct';contacts.dir='ltr';
 for(const key of ['tel:','mailto:']){
  const link=$('.utility a[href^="'+key+'"]')||$('footer a[href^="'+key+'"]')||$('a[href^="'+key+'"]');
  if(!link)continue;
  const a=document.createElement('a');a.href=link.href;
  if(key==='tel:')a.innerHTML=icons.phone;
  a.append(link.textContent.trim() || link.href.slice(key.length));
  contacts.append(a);
 }
 if(contacts.childElementCount)bar.append(contacts);

 const note=$('#afra-holiday-greeting');
 if(note&&fa)note.querySelector('strong').textContent='کریسمس و سال نوی میلادی مبارک';
 if(note)import('./winter.mjs?v=20261227-3').then(({decorate})=>{if(note.isConnected)decorate(note,lang)}).catch(()=>{/* Original greeting stays visible. */});
if(!basic){
 equipment(hero);
 root.dataset.view='depth';

 const product=$('#home-categories');
 product.insertAdjacentHTML('afterend',
 '<section id="piston" class="depth-only specimen" aria-labelledby="sample-title"><div class="container part-container">'+
 '<div class="part-copy"><img src="'+media+'brand/mahle.png" width="100" alt="MAHLE" loading="lazy">'+
 '<h2 id="sample-title">'+loc('مدل پیستون ماهله برای موتور <bdi>MAN</bdi>','MAHLE piston model for MAN engines')+'</h2>'+
 '<dl><div><dt>'+loc('شماره فنی','Part number')+'</dt><dd dir="ltr">229 41 00</dd></div><div><dt>'+loc('قطر پیستون','Diameter')+'</dt><dd>'+loc('۱۲۸ میلی‌متر','128 mm')+'</dd></div></dl>'+
 '<p>'+loc('سازگاری قطعه به مدل موتور و شماره فنی آن بستگی دارد.','Compatibility depends on the engine model and part number.')+'</p>'+
 '<div class="part-actions"><a href="'+base+'products/mahle-2294100/">'+loc('عکس و مشخصات اصلی','Photo and specifications')+'</a></div></div>'+
 '<div class="model-bay"><div class="model-stage"><img class="specimen-photo" src="'+media+'photos/mahle-2294100-piston.svg" loading="lazy" alt="'+loc('پیستون ماهله','MAHLE piston')+'">'+
 '<div class="model-grab" tabindex="0" role="group" aria-label="'+loc('برای چرخاندن مدل، آن را بکشید یا از کلیدهای جهت استفاده کنید','Drag the model or use arrow keys to rotate')+'"></div>'+
 '<button class="model-reset" aria-label="'+loc('بازنشانی زاویه','Reset view')+'">'+icons.reset+'</button>'+
 '</div>'+
 '<div class="part-ctrl"><button data-part="0" aria-pressed="true">'+loc('مونتاژشده','Assembled')+'</button><button data-part="1" aria-pressed="false">'+loc('نمای بازشده','Exploded view')+'</button></div>'+
 '</div></div></section>');
 const market=$('.af-bod-markets');
 if(!market || !$('#home-markets-title'))return;
 market.insertAdjacentHTML('beforebegin','<section id="trade-map" class="depth-only globe-band"><div class="container map-layout"><div class="gtext">'+
  '<h2>'+$('#home-markets-title').textContent+'</h2><div class="trade-select" role="group" aria-label="'+loc('انتخاب بازار','Select market')+'"></div>'+
  '<p id="trade-info" aria-live="polite"></p><div class="gcta"><a id="open-market" href="'+base+'markets/">'+loc('اطلاعات بازار','Market details')+'</a><a href="'+base+'how-we-work/">'+loc('نحوهٔ همکاری','How we work')+'</a></div></div>'+
  '<div class="globe-view"><canvas class="map" role="group" tabindex="0" aria-label="'+loc('کرهٔ زمین، برای چرخاندن بکشید یا از کلیدهای جهت استفاده کنید','Globe, drag to rotate or use the arrow keys')+'"></canvas><button class="map-reset" aria-label="'+loc('بازنشانی نقشه','Reset globe')+'">'+icons.reset+'</button></div></div></section>');
 const gallery=$('.af-bod-about .af-gallery');
 if(gallery && 'ResizeObserver' in window){gallery.classList.add('gallery-depth');tilt(gallery)}
 const lazy=(el,fn,immediate=false)=>{
  if(!('IntersectionObserver' in window)){fn();return ()=>{}}
  let loaded=false;
  const load=()=>{if(loaded)return; loaded=true;ob.disconnect();fn()};
  const ob=new IntersectionObserver(entries=>{if(entries[0].isIntersecting)load()},{rootMargin:'350px 0px'});
  ob.observe(el);
  if(immediate)load();
  return load;
 };
 const go=lazy($('#piston'),()=>import('./model.mjs?v=studio2').then(m=>m.mount($('.model-bay'),lang)).catch(()=>$('.model-bay').classList.add('photo-mode')));
 $$('a[href="#piston"]').forEach(a=>a.addEventListener('click',go));
 lazy($('#trade-map'),()=>import('./globe.mjs?v=studio1').then(m=>m.mount($('#trade-map'),lang,$$('.af-coverage-inner li a',market).map(a=>a.href))).catch(()=>{ $('#trade-map')?.remove() }));
 if(['#piston','#trade-map'].includes(location.hash)&&root.dataset.view==='depth') requestAnimationFrame(()=>$(location.hash).scrollIntoView({behavior:'instant'}));
} else {
 const links=$$('.afra-dock a');
 function syncDock(){
  const current=links.find(a=>a.hash&&a.hash===location.hash)||links[0];
  for(const a of links){
   if(a===current)a.setAttribute('aria-current',a.hash?'location':'page');
   else a.removeAttribute('aria-current');
  }
 }
 syncDock();window.addEventListener('hashchange',syncDock);
 const intro=$('.intl-hero');
 if(intro){equipment(intro,true);root.dataset.view='depth';}
 const markets=$('#markets');
 if(markets && !('IntersectionObserver' in window)){import('./globe.mjs?v=studio1').then(m=>m.regional(markets,lang)).catch(()=>{});}
 else if(markets){
  const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)return;observer.disconnect();
   import('./globe.mjs?v=studio1').then(m=>m.regional(markets,lang)).catch(()=>{});
  },{rootMargin:'260px'});observer.observe(markets);
 }

}
}
if(basic || document.body.dataset.ready==='true')enhance();
else {
 // Wait for the CMS to reconcile its static snapshot before mounting any components.
 const ready=new MutationObserver(()=>{
  if(document.body.dataset.ready==='true'){ready.disconnect();enhance()}
 });
 ready.observe(document.body,{attributes:true,attributeFilter:['data-ready']});
}
