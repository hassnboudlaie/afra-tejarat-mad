const strip=document.querySelector('[data-afra-ticker]');
if(strip){
 const viewport=strip.querySelector('.af-ticker-viewport'), track=strip.querySelector('.af-ticker-track'), group=strip.querySelector('[data-ticker-original]'), toggle=strip.querySelector('.af-ticker-toggle');
 const archive=new URL(strip.dataset.archive,location.href), fa=document.documentElement.lang==='fa', reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=reduced.matches, fetching=false,lastChecked=0;
 function setMotion(){
  const moving=!paused&&!reduced.matches&&group.scrollWidth>viewport.clientWidth;
  strip.dataset.motion=moving?'on':'off';
  toggle.hidden=reduced.matches||group.scrollWidth<=viewport.clientWidth;
  toggle.setAttribute('aria-label',paused?(fa?'ادامه حرکت خبرها':'Resume headlines'):(fa?'توقف حرکت خبرها':'Pause headlines'));
  toggle.querySelector('span').textContent=paused?'▶':'Ⅱ';
  const dup=track.querySelector('[data-ticker-copy]');
  if(dup)dup.hidden=!moving;
 }
 function rebuildCopy(){
  track.querySelector('[data-ticker-copy]')?.remove();
  const copy=group.cloneNode(true);copy.removeAttribute('data-ticker-original');copy.setAttribute('data-ticker-copy','');copy.setAttribute('aria-hidden','true');
  copy.querySelectorAll('a').forEach(a=>a.tabIndex=-1);track.append(copy);
  track.style.setProperty('--af-ticker-duration',Math.max(28,group.scrollWidth/38)+'s');setMotion();
 }
 toggle.addEventListener('click',()=>{paused=!paused;viewport.scrollLeft=0;setMotion()});
 viewport.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){paused=true;setMotion()}});
 viewport.addEventListener('focusin',()=>{paused=true;setMotion()});
 reduced.addEventListener?.('change',()=>{paused=reduced.matches;setMotion()});
 rebuildCopy();
 if(document.fonts?.ready)document.fonts.ready.then(rebuildCopy);
 const observer=new ResizeObserver(()=>{track.style.setProperty('--af-ticker-duration',Math.max(28,group.scrollWidth/38)+'s');setMotion()});observer.observe(viewport);
 async function refresh(){
  if(fetching||document.hidden)return;
  fetching=true;
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6000);
  try{
   const response=await fetch(archive.href,{cache:'no-cache',signal:controller.signal});
   if(!response.ok)throw Error('archive');
   const doc=new DOMParser().parseFromString(await response.text(),'text/html'), items=[...doc.querySelectorAll('.af-news-list > li,.af-more > ul > li')].slice(0,4);
   const fresh=[];
   for(const li of items){
    const headline=li.querySelector('.af-story-title,.af-headline'), link=li.querySelector('a.af-story,a.af-headline,a.af-primary'),href=link?.getAttribute('href');
    if(!headline||!href)continue;
    const url=new URL(href,archive);
    if(url.origin!==location.origin&&url.protocol!=='https:')continue;
    const title=headline.textContent.trim(),topic=li.dataset.newsTopic||'';
    if(title&&!fresh.some(x=>x.href===url.href))fresh.push({title,topic,href:url.href});
   }
   if(!fresh.length)return;
   const existing=[...group.querySelectorAll('a')].map(a=>[a.href,a.querySelector('.af-ticker-title').textContent.trim()]);
   if(JSON.stringify(existing)!==JSON.stringify(fresh.map(a=>[a.href,a.title]))){
    // Never disturb a headline that the visitor is currently reading or focusing.
    if(strip.matches(':focus-within')||strip.matches(':hover'))return;
    const nodes=fresh.map(item=>{
     const a=document.createElement('a');a.className='af-ticker-card';a.href=item.href;
     const c=document.createElement('span');c.className='af-ticker-topic';c.textContent=item.topic;
     const h=document.createElement('span');h.className='af-ticker-title';h.textContent=item.title;
     a.append(c,h);return a;
    });
    group.replaceChildren(...nodes);viewport.scrollLeft=0;rebuildCopy();
   }
   lastChecked=Date.now();
  }catch{ /* Always retain the approved static headlines if fetching fails. */ }
  finally{clearTimeout(timer);fetching=false;}
 }
 refresh();
 const ticker=setInterval(refresh,180000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastChecked>180000)refresh()});
 window.addEventListener('pagehide',()=>{clearInterval(ticker);observer.disconnect()},{once:true});
}
