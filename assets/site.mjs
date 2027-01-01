import {renderSite,getLabels,routes,d65Reference,normalizeSearch} from './site-render.mjs?v=afra-customer-20270101';
const body=document.body,lang=document.documentElement.lang==='en'?'en':'fa',page=body.dataset.page,root=body.dataset.root||'./';
const l=getLabels(lang),query=new URLSearchParams(location.search),categoryId=body.dataset.category||query.get('id')||'';
const storage={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}},remove:k=>{try{localStorage.removeItem(k)}catch{}}};
const requestedLang=query.get('lang');
if(requestedLang&&['fa','en'].includes(requestedLang)&&requestedLang!==lang){query.delete('lang');const q=query.toString();location.replace(root+(requestedLang==='en'?'en/':'')+(page==='detail'&&categoryId?'products/categories/'+encodeURIComponent(categoryId)+'/':routes[page])+(q?'?'+q:''));}
storage.set('afra-language',lang);
let site;
// A category URL can render immediately from the embedded snapshot while fresh content loads.
if(page==='detail'&&categoryId&&!body.dataset.category){
 const snapshot=JSON.parse(document.getElementById('site-fallback').textContent);
 const initial=renderSite(snapshot,lang,page,root,[],categoryId);
 document.getElementById('site').innerHTML=initial.html;
 document.title=initial.title;
}
const cmsAbort=new AbortController();
const cmsTimeout=setTimeout(()=>cmsAbort.abort(),4500);
try{
 const [response,creditResponse]=await Promise.all([fetch(root+'content/site.json',{cache:'no-cache',signal:cmsAbort.signal}),fetch(root+'assets/photo-credits.json',{cache:'no-cache',signal:cmsAbort.signal})]);
 if(!response.ok||!creditResponse.ok)throw Error('Content unavailable');
 site=await response.json(); const credits=await creditResponse.json();
 const result=renderSite(site,lang,page,root,credits.photos,categoryId);
 // Keep the prerendered DOM when CMS data produces the same markup. This avoids
 // reloading hero images, losing focus, and re-triggering LCP on slow links.
 const mount=document.getElementById('site'), comparison=document.createElement('template');
 comparison.innerHTML=result.html;
 const changed=mount.innerHTML!==comparison.innerHTML;
 if(changed)mount.innerHTML=result.html;
 body.dataset.renderRefresh=changed?'changed':'unchanged';
 document.title=result.title; document.querySelector('meta[name=description]').content=result.description;
}catch(e){console.warn('Using the pre-rendered website.',e.message);site=JSON.parse(document.getElementById('site-fallback').textContent);}finally{clearTimeout(cmsTimeout);}
if(page==='home')import('./home-latest-news.mjs?v=3').catch(()=>{});

const menuButton=document.querySelector('.menu-toggle'),nav=document.getElementById('main-nav'),menuHeader=menuButton?.closest('.site-header');
const compactMenu=matchMedia('(max-width:1120px)');
const menuOpen=()=>menuButton?.getAttribute('aria-expanded')==='true';
function sizeMenu(){
 if(!menuOpen()||!menuHeader)return;
 const bottom=Math.max(0,menuHeader.getBoundingClientRect().bottom);
 const available=Math.max(72,Math.floor((window.visualViewport?.height||innerHeight)-bottom-12));
 nav.style.setProperty('--af-menu-room',`${available}px`);
}
function setMenu(open){
 if(!nav||!menuButton||!menuHeader)return;
 open=Boolean(open&&compactMenu.matches);
 nav.classList.toggle('is-open',open);menuHeader.classList.toggle('af-menu-active',open);
 document.documentElement.classList.toggle('afra-menu-open',open);
 menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?l.close:l.menu);
 if(open){nav.scrollTop=0;sizeMenu();}else nav.style.removeProperty('--af-menu-room');
}
menuButton?.addEventListener('click',e=>{
 const open=!menuOpen();setMenu(open);
 if(open&&e.detail===0)nav.querySelector('a[href]')?.focus();
});
nav?.addEventListener('click',e=>{if(menuOpen()&&e.target.closest('a[href]'))setMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuOpen()){setMenu(false);menuButton.focus();}});
document.addEventListener('pointerdown',e=>{if(menuOpen()&&!nav.contains(e.target)&&!menuButton.contains(e.target))setMenu(false);});
document.addEventListener('focusin',e=>{if(menuOpen()&&!menuHeader.contains(e.target))setMenu(false);});
compactMenu.addEventListener('change',()=>{if(!compactMenu.matches)setMenu(false);});
window.addEventListener('resize',sizeMenu,{passive:true});window.visualViewport?.addEventListener('resize',sizeMenu,{passive:true});
window.addEventListener('pageshow',e=>{if(e.persisted)setMenu(false);});
document.querySelector('[data-language-switch]')?.addEventListener('click',e=>{storage.set('afra-language',lang==='fa'?'en':'fa');const q=new URLSearchParams(location.search);q.delete('lang');if(q.size)e.currentTarget.search=q.toString();});
const gallery=document.querySelector('[data-gallery]');
if(gallery){
 const box=gallery.querySelector('[data-gallery-slides]'), slides=[...gallery.querySelectorAll('[data-gallery-slide]')];
 const pause=gallery.querySelector('[data-gallery-action="pause"]'), counter=gallery.querySelector('[data-gallery-count]');
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const local=lang==='fa'; let index=0, playing=false, hovering=false, timer;
 const disclosure=gallery.closest('details');
 pause.hidden=false; gallery.querySelector('[data-gallery-controls]').hidden=false;
 function show(next){
  index=(next+slides.length)%slides.length;
  slides.forEach((slide,i)=>{slide.hidden=i!==index;});
  counter.textContent=String(index+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
 }
 function synchronize(){
  clearInterval(timer);
  pause.dataset.playing=String(playing);
  pause.setAttribute('aria-label',playing?(local?'توقف نمایش خودکار':'Pause automatic rotation'):(local?'شروع نمایش خودکار':'Start automatic rotation'));
  box.setAttribute('aria-live',playing?'off':'polite');
  if(playing&&!hovering&&!document.hidden&&(!disclosure||disclosure.open))timer=setInterval(()=>show(index+1),7000);
 }
 function stop(){if(playing){playing=false;synchronize();}}
 disclosure?.addEventListener('toggle',()=>{if(!disclosure.open)stop();else synchronize()});
 // Remember playback state on press, before the button can receive focus.
 let wasPlaying;
 pause.addEventListener('pointerdown',()=>{wasPlaying=playing;});
 pause.addEventListener('pointercancel',()=>{wasPlaying=undefined;});
 gallery.addEventListener('focusin',stop);
 gallery.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovering=true;synchronize();}});
 gallery.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hovering=false;synchronize();}});
 pause.addEventListener('click',e=>{playing=!(e.detail>0&&wasPlaying!==undefined?wasPlaying:playing);wasPlaying=undefined;synchronize();});
 gallery.querySelector('[data-gallery-action="prev"]').addEventListener('click',()=>{stop();show(index-1);});
 gallery.querySelector('[data-gallery-action="next"]').addEventListener('click',()=>{stop();show(index+1);});
 gallery.addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  e.preventDefault();
  stop();
  show(index+(e.key===(local?'ArrowLeft':'ArrowRight')?1:-1));
 });
 motion.addEventListener?.('change',()=>{if(motion.matches)stop();});
 document.addEventListener('visibilitychange',synchronize);
 synchronize();
}
const newsList=document.querySelector('[data-news-list]');
if(newsList&&newsList.children.length>1){
 const area=newsList.closest('.af-news'), ctrl=area.querySelector('[data-news-controls]'), pause=area.querySelector('[data-news-pause]');
 const local=lang==='fa', motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let enabled=!motion.matches,hover=false,id;
 ctrl.hidden=false;
 function advance(){newsList.append(newsList.firstElementChild);}
 function retreat(){newsList.prepend(newsList.lastElementChild);}
 function sync(){
  clearInterval(id); pause.dataset.playing=String(enabled);
  pause.setAttribute('aria-label',enabled?(local?'توقف نمایش خودکار اخبار':'Pause news rotation'):(local?'پخش خودکار اخبار':'Play news rotation'));
  if(enabled&&!hover&&!document.hidden)id=setInterval(advance,8500);
 }
 function stop(){if(enabled){enabled=false;sync();}}
 let wasEnabled;
 pause.addEventListener('pointerdown',()=>{wasEnabled=enabled;});
 pause.addEventListener('pointercancel',()=>{wasEnabled=undefined;});
 area.addEventListener('focusin',stop);
 area.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;sync();}});
 area.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hover=false;sync();}});
 pause.addEventListener('click',e=>{enabled=!(e.detail>0&&wasEnabled!==undefined?wasEnabled:enabled);wasEnabled=undefined;sync();});
 area.querySelector('[data-news-next]').addEventListener('click',()=>{stop();advance();});
 area.querySelector('[data-news-prev]').addEventListener('click',()=>{stop();retreat();});
 motion.addEventListener?.('change',()=>{if(motion.matches)stop();});
 document.addEventListener('visibilitychange',sync);sync();
}
const matchesQuery=(value,term)=>{
 const text=normalizeSearch(value);
 return term.split(/\s+/).every(word=>text.includes(word));
};

const displayQuery=value=>String(value??'').replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,'').trim().slice(0,160);
if(page==='news'){
 const filters=document.querySelector('[data-news-filters]');
 const disclosure=document.querySelector('[data-news-disclosure]');
 const reset=filters.querySelector('[data-news-reset]');
 // Shared archive links should reveal the article, even after a filter change.
 const revealNews=()=>{
  const item=document.getElementById(location.hash.slice(1));
  const reader=item?.querySelector(':scope > details.af-reader');
  if(!reader)return;
  if(item.hidden){filters.reset();update()}
  reader.open=true;
  requestAnimationFrame(()=>reader.scrollIntoView({block:'start'}));
 };
 window.addEventListener('hashchange',revealNews);
 const stories=[...document.querySelectorAll('[data-news-topic]')];
 const status=document.querySelector('[data-news-status]');
 const search=filters.querySelector('#news-search');
 const topic=filters.querySelector('#news-topic');
 const month=filters.querySelector('#news-month');
 filters.hidden=false;
 if(disclosure)disclosure.hidden=false;
 const update=()=>{
  const term=normalizeSearch(search.value);
  const active=Boolean(term||topic.value||month.value);
  if(reset)reset.hidden=!active;
  status.hidden=!active;
  let count=0;
  for(const story of stories){
   const topicMatches=!topic.value||story.dataset.newsTopic===topic.value;
   const monthMatches=!month.value||story.dataset.newsMonth===month.value;
   story.hidden=!(topicMatches&&monthMatches&&matchesQuery(story.dataset.newsText,term));
   if(!story.hidden)count++;
  }
  const number=new Intl.NumberFormat(lang).format(count);
  status.textContent=lang==='fa'?(count?`${number} خبر`:'خبری مطابق فیلترها پیدا نشد.'):(count?`${number} ${count===1?'story':'stories'}`:'No stories match these filters.');
 };
 filters.addEventListener('input',update);
 filters.addEventListener('submit',e=>e.preventDefault());
 filters.addEventListener('reset',()=>setTimeout(update,0));
 update();
 revealNews();
}
if(page==='contact'){
 const form=document.getElementById('af-contact-form');
 document.querySelector('.af-contact-fallback').hidden=true;
 form.hidden=false;
 const requiredKeys=['name','subject','message'];
 const check=key=>{
  const field=form.elements.namedItem(key);
  field.setCustomValidity(field.value.trim()?'':l.valid);
 };
 for(const key of requiredKeys)form.elements.namedItem(key).addEventListener('input',()=>check(key));
 form.addEventListener('submit',e=>{
  e.preventDefault();
  requiredKeys.forEach(check);
  if(!form.reportValidity())return;
  const fields=Object.fromEntries(new FormData(form));
  const local=lang==='fa';
  const lines=[
   `${l.name}: ${fields.name.trim()}`,
   `${l.contactEmail}: ${fields.email}`,
   ...(fields.phone.trim()?[`${local?'شماره تماس':'Phone'}: ${fields.phone.trim()}`]:[]),
   '',fields.message.trim()
  ];
  location.href=`mailto:${site.company.email}?subject=${encodeURIComponent(fields.subject.trim())}&body=${encodeURIComponent(lines.join('\n'))}`;
 });
}
if(page==='quote'){
 const form=document.getElementById('rfq-form'),review=document.getElementById('rfq-review'),summary=document.getElementById('rfq-summary'),status=document.getElementById('form-status');
 let text='';
 const keys=['name','company','email','category','item','part','qty','notes','machine','serial','contact'];
 const reference=query.get('reference')===d65Reference.id?d65Reference:null;
 const photoHelp=document.getElementById('rfq-d65-photo');
 const tip=document.getElementById('rfq-d65-tip');
 if(tip)tip.hidden=!reference||query.get('service')==='trade';
 if(photoHelp)photoHelp.hidden=!reference||query.get('service')==='trade';
 const brand=reference?null:({epiroc:'Epiroc',cat:'Caterpillar',komatsu:'Komatsu'})[query.get('brand')];
 const makerName=typeof brand==='string'?brand:'';
 const draftKey=makerName?'afra-rfq-draft-'+makerName:reference?`afra-rfq-draft-${reference.id}`:'afra-rfq-draft';
 function applyReference(){
  if(!reference)return;
  form.elements.namedItem('category').value=reference.category;
  form.elements.namedItem('item').value=reference.title[lang];
 }
 function getDraft(){try{return JSON.parse(storage.get(draftKey)||'{}')}catch{return {}}}
 function persist(){const data=Object.fromEntries(keys.map(k=>[k,form.elements.namedItem(k).value]));storage.set(draftKey,JSON.stringify(data));}
 const draft=getDraft();for(const k of keys)if(typeof draft[k]==='string')form.elements.namedItem(k).value=draft[k];
 const restored=keys.some(k=>typeof draft[k]==='string'&&draft[k].trim());
 if(restored)status.textContent=lang==='en'?
  'Your previous draft was restored on this device. Nothing has been submitted.':
  'پیش‌نویس قبلی از همین دستگاه بازیابی شد؛ هنوز درخواستی ارسال نشده است.';
 const cat=makerName?(makerName==='Epiroc'?'mining':'heavy-equipment'):query.get('category');
 if(makerName){
  const heading=form.querySelector('h2');
  heading.textContent+=(lang==='fa'?' برای ':' for ')+makerName;
  const label=form.querySelector('label[for="rfq-machine"]');
  label.textContent=lang==='fa'?'برند و مدل دستگاه':'Brand and model';
  if(!restored)form.elements.namedItem('machine').value=makerName+' ';
 }
 if(reference&&!restored)applyReference();
 if(!reference&&!restored&&query.get('item')==='meiller')form.elements.namedItem('item').value=lang==='fa'?'قطعات یدکی بنز مایلر':'Mercedes-Benz Meiller parts';
 const searchedPart=displayQuery(query.get('part')||new URLSearchParams((location.hash||'').slice(1)).get('part-search'));
 if(searchedPart&&!reference&&!brand&&query.get('service')!=='trade'){
  const item=form.elements.namedItem('item');
  const apply=()=>{item.value=searchedPart;item.setCustomValidity('');item.focus();};
  if(restored&&item.value.trim()&&item.value.trim()!==searchedPart){
   const use=document.createElement('button');
   use.type='button';use.className='text-button';
   use.textContent=lang==='en'?'Use the new search term':'جایگزینی با عبارت جست‌وجوی جدید';
   use.addEventListener('click',()=>{apply();use.remove();},{once:true});
   item.after(use);
  }else if(!item.value.trim())item.value=searchedPart;
 }
 const tradeMode=query.get('service')==='trade';
 const trade=document.getElementById('trade-inquiry');
 if(tradeMode&&trade){
  document.getElementById('parts-inquiry').hidden=true;trade.hidden=false;
  document.getElementById('af-quote-title').textContent=lang==='fa'?'درخواست خدمات بازرگانی':'Trade services enquiry';
  document.querySelector('[data-inquiry="parts"]').removeAttribute('aria-current');
  document.querySelector('[data-inquiry="trade"]').setAttribute('aria-current','page');
  const tf=document.getElementById('trade-form'),tr=document.getElementById('trade-review');
  const fields=['goods','origin','route','contact'];
  const required=fields.filter(key=>tf.elements.namedItem(key).required);
  for(const key of fields)tf.elements.namedItem(key).addEventListener('input',e=>e.target.setCustomValidity(''));
  tf.addEventListener('submit',e=>{
   e.preventDefault();
   for(const key of required){const field=tf.elements.namedItem(key);field.value=field.value.trim();field.setCustomValidity(field.value?'':l.valid);}
   if(!tf.reportValidity())return;
   const values=Object.fromEntries(new FormData(tf));const fa=lang==='fa';
   const subject=fa?'درخواست خدمات بازرگانی':'Trade services enquiry';
   const fieldLabels=fa?['کالا یا خدمت','کشور مبدأ','مسیر حمل یا مقصد','راه تماس','توضیحات']:['Goods or services','Origin country','Shipping route or destination','Contact','Notes'];
   const lines=[subject,'',...[...fields,'notes'].flatMap((key,i)=>values[key].trim()?[fieldLabels[i]+': '+values[key].trim()]:[])];
   const message=lines.join('\n');
   document.getElementById('trade-summary').textContent=message;
   document.getElementById('trade-whatsapp').href='https://wa.me/'+site.company.whatsapp+'?text='+encodeURIComponent(message);
   document.getElementById('trade-email').href='mailto:'+site.company.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message);
   tf.hidden=true;tr.hidden=false;tr.focus();
  });
  document.getElementById('trade-edit').addEventListener('click',()=>{tf.hidden=false;tr.hidden=true;tf.elements.namedItem('goods').focus();});
 }

 if(!reference&&site.categories.some(x=>x.id===cat))form.elements.namedItem('category').value=cat;
 form.addEventListener('input',persist);form.addEventListener('change',persist);
 const extra=document.getElementById('rfq-extra');
 if(draft.name||draft.company||draft.email||draft.notes)extra.open=true;
 form.addEventListener('invalid',e=>{if(e.target.name==='email')extra.open=true;},true);
 form.addEventListener('submit',e=>{
  e.preventDefault();for(const k of ['name','company','qty']){const field=form.elements.namedItem(k);field.value=field.value.trim();field.setCustomValidity(k!=='qty'||field.value?'':l.valid);}
  const item=form.elements.namedItem('item'),part=form.elements.namedItem('part');
  item.value=item.value.trim();part.value=part.value.trim();
  item.setCustomValidity(item.value||part.value?'':lang==='fa'?'نام کالا یا شمارهٔ فنی را وارد کنید.':'Enter the item name or part number.');
  const contact=form.elements.namedItem('contact'),email=form.elements.namedItem('email');
  contact.setCustomValidity(contact.value.trim()||email.value.trim()?'':lang==='fa'?'یک شمارهٔ تماس یا ایمیل وارد کنید.':'Enter a phone number or email.');
  if(!form.reportValidity())return;
  persist();const f=Object.fromEntries(new FormData(form));const c=site.categories.find(x=>x.id===f.category);
  text=[l.quoteSubject,'',...(f.name?[`${l.name}: ${f.name}`]:[]),...(f.company?[`${l.company}: ${f.company}`]:[]),...(f.email.trim()?[`${l.contactEmail}: ${f.email.trim()}`]:[]),...(f.category?[`${l.category}: ${c?.title[lang]||f.category}`]:[]),...(f.item?[`${l.item}: ${f.item}`]:[]),`${l.part}: ${f.part||'—'}`, `${l.qty}: ${f.qty}`,...((makerName||f.machine.trim())?[(lang==='fa'?'برند و مدل دستگاه':'Brand and model')+': '+(makerName&&!f.machine.toLowerCase().includes(makerName.toLowerCase())?makerName+' ':'')+f.machine.trim()]:[]),...(f.serial.trim()?[(lang==='fa'?'شمارهٔ سریال یا توضیح پلاک':'Serial or plate details')+': '+f.serial.trim()]:[]),...(f.contact.trim()?[(lang==='fa'?'راه تماس':'Contact')+': '+f.contact.trim()]:[]),`${l.notes}: ${f.notes||'—'}`].join('\n');
  summary.textContent=text;
  const wa=document.getElementById('send-whatsapp');wa.href=`https://wa.me/${site.company.whatsapp}?text=${encodeURIComponent(text)}`;
  document.getElementById('send-email').href=`mailto:${site.company.email}?subject=${encodeURIComponent(l.quoteSubject+' — '+(f.item||f.part))}&body=${encodeURIComponent(text)}`;
  form.hidden=true;review.hidden=false;review.focus();review.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
 });
 for(const k of ['name','company','item','part','qty'])form.elements.namedItem(k).addEventListener('input',()=>form.elements.namedItem(k==='part'?'item':k).setCustomValidity(''));
 for(const key of ['contact','email'])form.elements.namedItem(key).addEventListener('input',()=>form.elements.namedItem('contact').setCustomValidity(''));
 document.getElementById('rfq-preview').disabled=false;
 document.getElementById('edit-rfq').addEventListener('click',()=>{review.hidden=true;form.hidden=false;form.elements.namedItem('category').focus();});
 document.getElementById('clear-draft').addEventListener('click',()=>{form.reset();if(makerName)form.elements.namedItem('machine').value=makerName+' ';for(const k of keys)form.elements.namedItem(k).setCustomValidity('');applyReference();if(!reference&&query.get('item')==='meiller')form.elements.namedItem('item').value=lang==='fa'?'قطعات یدکی بنز مایلر':'Mercedes-Benz Meiller parts';if(!reference&&site.categories.some(x=>x.id===cat))form.elements.namedItem('category').value=cat;extra.open=false;storage.remove(draftKey);status.textContent=l.draftCleared;});
 document.getElementById('copy-rfq').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);document.getElementById('copy-status').textContent=l.copied;}catch{document.getElementById('copy-status').textContent=l.copyFailed;}});
 document.getElementById('download-rfq').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='Afra-RFQ-'+new Date().toISOString().slice(0,10)+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);});
}

document.body.dataset.ready="true";

// About stays a regular link without JavaScript.
for(const entry of document.querySelectorAll('.afra-dock a,#main-nav a')){
 if(entry.getAttribute('href')!==root+(lang==='en'?'en/':'')+routes.about)continue;
 entry.setAttribute('aria-haspopup','dialog');
 entry.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||!globalThis.HTMLDialogElement)return;
  event.preventDefault();
  const fa=lang==='fa',panel=document.createElement('dialog');
  panel.className='atm-panel';panel.setAttribute('aria-labelledby','atm-title');
  panel.innerHTML=`<div><form method="dialog"><button aria-label="${fa?'بستن':'Close'}">×</button></form><h2 id="atm-title">${l.about}</h2></div><a href="${entry.href}">${fa?'معرفی شرکت':'Company overview'}</a><a href="${entry.href}#management">${fa?'مدیران':'Management and business development'}</a><a href="${root+(fa?'':'en/')+routes.capabilities}">${l.capabilities}</a><a href="${root+(fa?'':'en/')+routes.contact}">${l.contact}</a>`;
  const mobileMenu=menuButton?.getAttribute('aria-expanded')==='true';
  if(mobileMenu)setMenu(false);
  document.body.append(panel);
  panel.addEventListener('close',()=>{panel.remove();(mobileMenu?menuButton:entry).focus()},{once:true});
  panel.addEventListener('click',e=>{if(e.target.closest('a'))panel.close();else if(e.target===panel){const b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right)panel.close()}});
  panel.showModal();
 });
}

// Seasonal homepage greeting: Iran local time, only the Persian home page.
if(page==='home'&&document.documentElement.lang==='fa'&&Date.now()>=Date.parse('2026-12-22T18:00:00+03:30')&&Date.now()<Date.parse('2026-12-24T00:00:00+03:30')){
 import('./seasonal-fathers-day-1405.mjs').then(({mountSeasonalGreeting})=>mountSeasonalGreeting()).catch(()=>{});
}
