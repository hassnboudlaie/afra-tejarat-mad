const strip=document.querySelector('[data-latest-news]');
if(strip){
 const story=strip.querySelector('[data-latest-story]'), title=strip.querySelector('[data-latest-title]'), image=strip.querySelector('img'), toggle=strip.querySelector('.af-latest-toggle');
 const archive=new URL(strip.dataset.archive,location.href), fa=document.documentElement.lang==='fa';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=reduced.matches, fetching=false,lastChecked=0;
 image.addEventListener('error',()=>{image.hidden=true});
 function setMotion(){
  strip.dataset.motion=paused||reduced.matches?'off':'on';
  toggle.hidden=reduced.matches;
  toggle.setAttribute('aria-label',paused?(fa?'از سرگیری حرکت تیتر':'Resume headline motion'):(fa?'توقف حرکت تیتر':'Pause headline motion'));
  toggle.querySelector('span').textContent=paused?'▶':'Ⅱ';
 }
 toggle.addEventListener('click',()=>{paused=!paused;setMotion()});
 reduced.addEventListener?.('change',()=>{paused=reduced.matches;setMotion()});
 setMotion();
 async function refresh(){
  if(fetching||document.hidden)return;
  fetching=true;
  const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),6000);
  try{
   const response=await fetch(archive.href,{cache:'no-cache',signal:controller.signal});
   if(!response.ok)throw Error('archive');
   const doc=new DOMParser().parseFromString(await response.text(),'text/html');
   const first=doc.querySelector('.af-news-list .af-story')||doc.querySelector('.af-news-list .af-headline');
   const label=first?.querySelector('.af-story-title')?.textContent?.trim()||first?.textContent?.trim();
   const href=first?.getAttribute('href');
   if(!href||!label)return;
   const destination=new URL(href,archive);
   if(destination.origin!==location.origin&&destination.protocol!=='https:')return;
   const picture=first.querySelector('img'),src=picture?.getAttribute('src');
   if(src){
    const url=new URL(src,archive);
    if(url.origin===location.origin){if(image.src!==url.href)image.src=url.href;image.alt=picture.alt||'';image.hidden=false;}
    else image.hidden=true;
   } else image.hidden=true;
   const changed=story.href!==destination.href||title.textContent.trim()!==label;
   if(changed){
    story.href=destination.href;title.textContent=label;
    title.animate?.([{opacity:0.6,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:reduced.matches||paused?0:380,easing:'ease-out'});
   }
   lastChecked=Date.now();
  }catch{ /* The approved, prerendered headline remains if the archive is unavailable. */ }
  finally{clearTimeout(timer);fetching=false;}
 }
 refresh();
 const ticker=setInterval(refresh,180000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastChecked>180000)refresh()});
 window.addEventListener('pagehide',()=>clearInterval(ticker),{once:true});
}
