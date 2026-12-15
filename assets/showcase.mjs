for(const box of document.querySelectorAll('[data-showcase]')){
 const stage=box.querySelector('.af-stage'), views=[...box.querySelectorAll('.af-view')], keys=[...box.querySelectorAll('.af-choices a')], play=box.querySelector('.af-play'), quote=box.querySelector('.af-brand-quote');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'), rtl=getComputedStyle(box).direction==='rtl';
 let active=0,auto=!reduce.matches,timer,start,skipUntil=0,hover=false,inView=true;
 function sync(){
  clearInterval(timer);
  play.hidden=false;play.textContent=auto?'Ⅱ':'▶';play.setAttribute('aria-label',auto?play.dataset.pause:play.dataset.play);
  if(auto&&!document.hidden&&!hover&&inView)timer=setInterval(()=>show(active+1),6000);
 }
 function show(i,manual=false){
  active=(i+views.length)%views.length;
  views.forEach((v,n)=>{v.setAttribute('aria-hidden',n!==active);v.tabIndex=n===active?0:-1;keys[n].setAttribute('aria-current',n===active)});
  quote.href=views[active].dataset.quote;quote.textContent=views[active].dataset.action;
  if(manual){auto=false;sync()}
 }
 keys.forEach((a,i)=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();show(i,true)}));
 play.onclick=()=>{auto=!auto;sync()};
 box.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();show(active+((e.key==='ArrowLeft')===rtl?1:-1),true);keys[active].focus()});
 box.addEventListener('focusin',e=>{if(e.target!==play){auto=false;sync()}});
 box.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;sync()}});
 box.addEventListener('pointerleave',()=>{hover=false;sync()});
 stage.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 stage.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches[0],dx=t.clientX-start.clientX,dy=t.clientY-start.clientY;start=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3){skipUntil=Date.now()+400;show(active+((dx>0)===rtl?1:-1),true)}},{passive:true});
 stage.addEventListener('click',e=>{if(Date.now()<skipUntil){e.preventDefault();e.stopPropagation()}},true);
 document.addEventListener('visibilitychange',sync);
 reduce.addEventListener('change',()=>{if(reduce.matches){auto=false;sync()}});
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()}).observe(box);
 sync();
}
