import {mountStage,layerImage,tilt,icons} from './stage.mjs';
const root = document.documentElement, locale=root.lang.split('-')[0];
const lang=locale==='fa'?'fa':locale;
const basic=!['en','fa'].includes(lang), fa=lang==='fa';
const loc=(a,b)=>fa?a:b;
const $=(s,node=document)=>node.querySelector(s);
const $$=(s,node=document)=>[...node.querySelectorAll(s)];
const base='./',media=new URL('../',import.meta.url).href;
function enhance(){
 const bar=$('.afra-languages');
 if(!bar || !('IntersectionObserver' in window) || !('ResizeObserver' in window))return;
 const hero=$('.af-lookup-hero');
 if(!basic && (!hero || $$('.af-lookup-photo img',hero).length<2 || !$('#af-home-query') || !$('#home-categories') || !$('.af-lookup-rfq') || !$('#af-title')))return;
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
 root.dataset.view='depth';
 const note=$('#afra-holiday-greeting');
 if(note&&fa)note.querySelector('strong').textContent='کریسمس و سال نوی میلادی مبارک';
 if(note)import('./winter.mjs?v=20261227-3').then(({decorate})=>{if(note.isConnected)decorate(note,lang)}).catch(()=>{/* Original greeting stays visible. */});
if(!basic){
 const title=$('#af-title');
 $('#af-home-query').addEventListener('input',()=>{
  if(location.hash.startsWith('#find-part='))history.replaceState(null,'',location.pathname+location.search)
 });
 const txt=title.textContent;
 const yellow=loc('معدنی و حفاری','mining and drilling equipment');
 const start=txt.indexOf(yellow);
 if(start>=0){title.textContent=txt.slice(0,start);const em=document.createElement('span');em.textContent=yellow;title.append(em)}
 const rfq=$('.af-lookup-rfq');
 rfq.insertAdjacentHTML('beforebegin','<div class="hero-cta"></div>');
 $('.hero-cta').append(rfq);
 $('.hero-cta').insertAdjacentHTML('beforeend','<a class="explore-model depth-only" href="#piston">'+icons.cube+loc('بررسی سه‌بعدی پیستون','Explore 3D piston')+'</a>');
 const stage=mountStage(hero,lang,base);
 import('./truck.mjs?v=4').then(({install})=>install(stage,lang)).catch(()=>{/* The original linked photograph is the fallback. */});

 const product=$('#home-categories');
 product.insertAdjacentHTML('afterend',
 '<section id="piston" class="depth-only specimen" aria-labelledby="sample-title"><div class="container part-container">'+
 '<div class="part-copy"><img src="'+media+'brand/mahle.png" width="100" alt="MAHLE" loading="lazy">'+
 '<h2 id="sample-title">'+loc('پیستون ماهله برای موتور <bdi>MAN</bdi>','MAHLE piston for MAN engines')+'</h2>'+
 '<dl><div><dt>'+loc('شماره فنی','Part number')+'</dt><dd dir="ltr">229 41 00</dd></div><div><dt>'+loc('قطر پیستون','Diameter')+'</dt><dd>'+loc('۱۲۸ میلی‌متر','128 mm')+'</dd></div></dl>'+
 '<p>'+loc('برای بررسی سازگاری، مدل موتور و شماره فنی قطعه را در درخواست استعلام بنویسید.','Include your engine model and part number so compatibility can be checked.')+'</p>'+
 '<div class="part-actions"><a class="part-rfq" href="'+base+'request-quote/?category=mahle&amp;part=MAHLE%20229%2041%2000">'+loc('استعلام این قطعه','Request a quote')+'</a><a href="'+base+'products/mahle-2294100/">'+loc('عکس و مشخصات اصلی','Photo and specifications')+'</a></div></div>'+
 '<div class="model-bay"><div class="model-stage"><img class="specimen-photo" src="'+media+'photos/mahle-2294100-piston.svg" loading="lazy" alt="'+loc('پیستون ماهله','MAHLE piston')+'">'+
 '<div class="model-grab" tabindex="0" role="group" aria-label="'+loc('برای چرخاندن مدل، آن را بکشید یا از کلیدهای جهت استفاده کنید','Drag the model or use arrow keys to rotate')+'"></div>'+
 '<button class="model-reset" aria-label="'+loc('بازنشانی زاویه','Reset view')+'">'+icons.reset+'</button>'+
 '<div class="model-label">'+icons.rotate+loc('برای چرخاندن بکشید','Drag to rotate')+'</div></div>'+
 '<div class="part-ctrl"><button data-part="0" aria-pressed="true">'+loc('مونتاژشده','Assembled')+'</button><button data-part="1" aria-pressed="false">'+loc('نمای بازشده','Exploded view')+'</button></div>'+
 '<p class="caption">'+loc('مدل سه‌بعدی برای نمایش اجزاست. ابعاد را از روی تصویر نسنجید.','The model illustrates the components and is not to scale.')+'</p></div></div></section>');
 const market=$('.af-bod-markets');
 if(!market || !$('#home-markets-title'))return;
 market.insertAdjacentHTML('beforebegin','<section id="trade-map" class="depth-only globe-band"><div class="container map-layout"><div class="gtext">'+
  '<h2>'+$('#home-markets-title').textContent+'</h2><div class="trade-select" role="group" aria-label="'+loc('انتخاب بازار','Select market')+'"></div>'+
  '<p id="trade-info" aria-live="polite"></p><div class="gcta"><a id="open-market" href="'+base+'markets/">'+loc('اطلاعات بازار','Market details')+'</a><a href="'+base+'how-we-work/">'+loc('نحوهٔ همکاری','How we work')+'</a></div></div>'+
  '<div class="globe-view"><canvas class="map" role="group" tabindex="0" aria-label="'+loc('کرهٔ زمین، برای چرخاندن بکشید یا از کلیدهای جهت استفاده کنید','Globe, drag to rotate or use the arrow keys')+'"></canvas><button class="map-reset" aria-label="'+loc('بازنشانی نقشه','Reset globe')+'">'+icons.reset+'</button><span class="map-note">'+loc('مسیرها شماتیک‌اند','Illustrative routes')+'</span></div></div></section>');
 const gallery=$('.af-bod-about .af-gallery');
 if(gallery){gallery.classList.add('gallery-depth');tilt(gallery)}
 const lazy=(el,fn,immediate=false)=>{
  let loaded=false;
  const load=()=>{if(loaded)return; loaded=true;ob.disconnect();fn()};
  const ob=new IntersectionObserver(entries=>{if(entries[0].isIntersecting)load()},{rootMargin:'350px 0px'});
  ob.observe(el);
  if(immediate)load();
  return load;
 };
 const go=lazy($('#piston'),()=>import('./model.mjs').then(m=>m.mount($('.model-bay'),lang)).catch(()=>$('.model-bay').classList.add('photo-mode')));
 $$('a[href="#piston"]').forEach(a=>a.addEventListener('click',go));
 lazy($('#trade-map'),()=>import('./globe.mjs?v=4').then(m=>m.mount($('#trade-map'),lang,$$('.af-coverage-inner li a',market).map(a=>a.href))).catch(()=>{ $('#trade-map')?.remove() }));
 if(['#piston','#trade-map'].includes(location.hash)&&root.dataset.view==='depth') requestAnimationFrame(()=>$(location.hash).scrollIntoView({behavior:'instant'}));
} else {
 $$('.af-view').forEach((a,i)=>{if(i<2&&$('.af-machine',a))layerImage(a,$('.af-machine',a),i===0?1:0)});
 const truck=$$('.af-view').find(v=>v.querySelector('.af-machine')?.src.includes('/afra-cat.'));
 if(truck)import('./truck.mjs?v=4').then(({install})=>install(truck,lang,true)).catch(()=>{});
 const markets=$('#markets');
 if(markets){
  const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)return;observer.disconnect();
   import('./globe.mjs?v=4').then(m=>m.regional(markets,lang)).catch(()=>{});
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
