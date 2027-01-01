/* Real optical navigation and bounded spring transitions; not retail, no data transmission. */
const root=document.documentElement;
root.classList.add('afra-premium');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const svgNS='http://www.w3.org/2000/svg';
const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
const ctx=canvas.getContext('2d');
if(ctx){
 const image=ctx.createImageData(64,64);
 for(let y=0;y<64;y++)for(let x=0;x<64;x++){
  const a=(x-31.5)/31.5,b=(y-31.5)/31.5,r=Math.min(1,Math.max(Math.abs(a),Math.abs(b))),edge=Math.pow(r,5),i=(y*64+x)*4;
  image.data[i]=128+Math.round(104*a*edge);image.data[i+1]=128+Math.round(104*b*edge);image.data[i+2]=128;image.data[i+3]=255;
 }
 ctx.putImageData(image,0,0);
 const svg=document.createElementNS(svgNS,'svg');svg.setAttribute('aria-hidden','true');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.style.cssText='position:absolute;pointer-events:none';
 svg.innerHTML='<defs><filter id="af-optical-refraction" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feImage href="'+canvas.toDataURL()+'" x="0%" y="0%" width="100%" height="100%" preserveAspectRatio="none" result="edge-map"/><feDisplacementMap in="SourceGraphic" in2="edge-map" scale="13" xChannelSelector="R" yChannelSelector="G"/></filter></defs>';
 document.body.prepend(svg);
}
let active=null,timer=0;
function glow(rail){
 if(reduced.matches)return;
 active?.removeAttribute('data-optic-active');active=rail;rail.setAttribute('data-optic-active','');
 clearTimeout(timer);timer=setTimeout(()=>{rail.removeAttribute('data-optic-active');if(active===rail)active=null},650);
}
const seen=new WeakMap();
const selector='.afra-languages,.spin-nav,.af-choices,.afra-dock,#main-nav,.intl-header nav';
function mount(rail){
 if(seen.has(rail))return;
 const lens=document.createElement('span');lens.className='af-optic-lens';lens.setAttribute('aria-hidden','true');lens.hidden=true;
 rail.classList.add('af-optic-rail');rail.prepend(lens);
 let target=null,last=null;
 const children=()=>[...rail.children].filter(e=>e.matches('button,a'));
 const selected=()=>children().find(e=>e.getAttribute('aria-current')==='page'||e.getAttribute('aria-current')==='location'||e.getAttribute('aria-current')==='true'||e.getAttribute('aria-pressed')==='true');
 function move(b,animate=true){
  if(!b||!rail.isConnected||!rail.getClientRects().length){lens.hidden=true;target=null;return}
  const r=rail.getBoundingClientRect(),q=b.getBoundingClientRect();if(!q.width||!q.height)return;
  const next={x:q.left-r.left+1,y:q.top-r.top+1,w:Math.max(1,q.width-2),h:Math.max(1,q.height-2)};
  if(last&&target===b&&Math.abs(last.x-next.x)<.3&&Math.abs(last.y-next.y)<.3&&Math.abs(last.w-next.w)<.3){lens.hidden=false;return}
  lens.hidden=false;const previous=lens.getBoundingClientRect();lens.getAnimations().forEach(a=>a.cancel());
  lens.style.width=next.w+'px';lens.style.height=next.h+'px';
  const transform='translate3d('+next.x+'px,'+next.y+'px,0)';
  lens.style.transform=transform;
  if(animate&&last&&!reduced.matches&&previous.width>2){
   const start={x:previous.left-r.left,y:previous.top-r.top,w:previous.width,h:previous.height},frames=[];
   const damping=.56,omega=22,wd=omega*Math.sqrt(1-damping*damping);
   for(let i=0;i<=32;i++){
    const t=i*.018,k=i===32?1:1-Math.exp(-damping*omega*t)*(Math.cos(wd*t)+damping*omega/wd*Math.sin(wd*t));
    frames.push({transform:'translate3d('+(start.x+(next.x-start.x)*k)+'px,'+(start.y+(next.y-start.y)*k)+'px,0) scale('+((start.w+(next.w-start.w)*k)/next.w)+','+((start.h+(next.h-start.h)*k)/next.h)+')',offset:i/32});
   }
   lens.animate(frames,{duration:576,easing:'linear'});glow(rail);
  }
  last=next;target=b;
 }
 const sync=()=>move(selected(),true);
 new MutationObserver(()=>requestAnimationFrame(sync)).observe(rail,{subtree:true,attributes:true,attributeFilter:['aria-pressed','aria-current','class']});
 new ResizeObserver(()=>move(target||selected(),false)).observe(rail);
 rail.addEventListener('focusin',e=>{if(children().includes(e.target))move(e.target)});
 rail.addEventListener('focusout',e=>{if(!rail.contains(e.relatedTarget))move(selected())});
 rail.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'){const a=e.target.closest('a,button');if(children().includes(a))move(a)}});
 rail.addEventListener('pointerleave',()=>move(selected()));
 rail.addEventListener('click',e=>{const a=e.target.closest('a,button');if(children().includes(a))move(a)});
 seen.set(rail,{move});move(selected(),false);
}
let queued=false;
function discover(){
 queued=false;
 document.querySelectorAll(selector).forEach(mount);
 const hero=document.querySelector('.af-welcome,.intl-hero-copy');
 if(hero&&!hero.dataset.afraAnimated){hero.dataset.afraAnimated='true';if(!reduced.matches)[...hero.children].slice(0,4).forEach((el,i)=>el.animate([{opacity:.55,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:310,delay:48*i,easing:'ease-out',fill:'backwards'}))}
}
new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&!n.classList.contains('af-optic-lens')))&&!queued){queued=true;requestAnimationFrame(discover)}}).observe(document.body,{subtree:true,childList:true});
discover();
window.__afraPremium=true;
// Deliberate motion: native gallery opens naturally; animate actual content only on a real transition.
function wireGallery(){
 document.querySelectorAll('.af-about-details').forEach(details=>{
  if(details.dataset.afV2Gallery)return;details.dataset.afV2Gallery='1';
  const gallery=details.querySelector('[data-gallery]');if(!gallery)return;
  details.addEventListener('toggle',()=>{if(details.open&&!reduced.matches)gallery.animate([{opacity:.65,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'})});
  const slides=gallery.querySelector('[data-gallery-slides]');
  if(slides)new MutationObserver(records=>{if(reduced.matches||!details.open)return;const changed=records.filter(r=>r.target.matches?.('[data-gallery-slide]')&&!r.target.hidden).map(r=>r.target);for(const item of new Set(changed)){item.getAnimations().forEach(a=>a.cancel());item.animate([{opacity:.65,transform:'translateX(8px)'},{opacity:1,transform:'none'}],{duration:210,easing:'ease-out'})}}).observe(slides,{subtree:true,attributes:true,attributeFilter:['hidden','aria-hidden']});
 });
}
wireGallery();
