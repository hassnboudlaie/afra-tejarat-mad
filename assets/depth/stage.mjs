const vectors={
 cube:'M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
 phone:'M7 3H4Q2 3 3 7q3 10 13 14 5 1 5-2v-3l-5-3-2 2c-2-1-4-3-5-5l2-2-3-5Z',
 reset:'M4 10a8.4 8.4 0 1 1 .8 6M4 4v6h6',
 rotate:'M5 8Q1 9 1 12t4 4q8 3 15-1 6-4-1-7M15 13l4 2-2 4M9 9l2-6 2 6M11 3v9',
 plus:'M5 12h14M12 5v14',
 search:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 6 6'
};
export const icons=Object.fromEntries(Object.entries(vectors).map(([k,p])=>[k,'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+p+'"/></svg>']));
export const reduced=matchMedia('(prefers-reduced-motion: reduce)');
export function drag(el,down,move,up=()=>{}){
 let x=0,y=0,id,first,slid=false;
 el.addEventListener('pointerdown',e=>{
  if(id!=null||!e.isPrimary||e.button!==0||e.target.closest('button,a'))return;
  id=e.pointerId;x=e.clientX;y=e.clientY;first={x,y};slid=false;
  el.setPointerCapture?.(id);el.classList.add('grabbing');down?.(e);
 });
 el.addEventListener('pointermove',e=>{
  if(e.pointerId!==id)return;
  if(Math.abs(e.clientX-first.x)+Math.abs(e.clientY-first.y)>4)slid=true;
  move(e.clientX-x,e.clientY-y,e); x=e.clientX;y=e.clientY;
 });
 const stop=e=>{if(e.pointerId===id){id=null;el.classList.remove('grabbing');up(slid,e)}};
 ['pointercancel','lostpointercapture','pointerup'].forEach(k=>el.addEventListener(k,stop));
}
function coordinates(el,e){
 const b=el.getBoundingClientRect();
 return [Math.max(-1,Math.min(1,2*(e.clientX-b.left)/b.width-1)),Math.max(-1,Math.min(1,2*(e.clientY-b.top)/b.height-1))];
}
const active=()=>!reduced.matches&&document.documentElement.dataset.view==='depth';
export function tilt(card){
 let raf;
 card.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!active())return;
  cancelAnimationFrame(raf);
  raf=requestAnimationFrame(()=>{
    const [x,y]=coordinates(card,e);
    card.style.setProperty('--tilt-x',(-y*3.2)+'deg');
    card.style.setProperty('--tilt-y',x*4+'deg');
    card.style.setProperty('--shine',((x+1)*50)+'%');
  });
 });
 card.addEventListener('pointerleave',()=>{cancelAnimationFrame(raf);['--tilt-x','--tilt-y','--shine'].forEach(k=>card.style.removeProperty(k))});
}
// Coordinates on the two original 1100 × 733 photographs, used as CSS visibility masks.
// The bench, vehicle, and distant terrain use different view-plane offsets.
const silhouettes=[
 ['79,236 88,199 116,171 249,112 265,90 326,69 354,56 686,105 712,120 712,145 664,153 671,177 722,189 722,258 708,259 706,292 679,293 677,319 699,341 705,397 696,436 680,454 661,466 560,474 540,464 524,433 471,434 457,453 393,461 380,480 330,490 274,487 250,470 241,447 227,459 199,469 126,467 104,454 90,408 94,348 112,299 142,279 187,281 191,271',
 '448,733 448,555 576,530 568,515 570,485 582,462 595,454 659,458 684,466 695,476 700,492 726,505 769,514 787,513 804,507 809,484 844,471 855,459 961,462 993,477 1007,485 1010,509 1100,522 1100,733'],
 ['160,407 167,356 186,313 197,281 202,212 230,106 222,97 235,88 247,93 255,22 270,8 284,10 288,32 309,42 304,68 299,76 297,181 312,252 329,319 369,335 378,308 371,294 393,282 473,270 490,276 503,307 596,313 625,319 630,340 669,348 679,374 681,442 642,461 607,461 588,486 559,502 404,508 316,499 293,482 278,477 272,496 286,507 221,512 227,484 210,465 213,440 185,435 167,424',
 '655,733 656,531 766,510 751,492 751,473 763,465 767,448 803,441 839,453 875,467 897,474 903,487 921,481 1016,472 1035,480 1047,505 1100,519 1100,733']
];
const clip=pts=>'polygon('+pts.split(' ').map(p=>p.split(',').map((n,i)=>(n/(i?733:1100)*100).toFixed(3)+'%').join(' ')).join(',')+')';
function planes(node,pic,i){
 const group=document.createElement('div');group.className='planes';
 for(const [j,cls] of ['pit','machine','bench'].entries()){
  const copy=document.createElement('img');
  if(pic.srcset){copy.sizes=pic.sizes;copy.srcset=pic.srcset}
  copy.src=pic.getAttribute('src');copy.draggable=false;copy.className='layer '+cls;copy.alt=j?'':pic.alt;
  if(j)copy.setAttribute('aria-hidden','true');
  if(j>0)copy.style.clipPath=clip(silhouettes[i][j-1]);
  group.append(copy);
 }
 node.prepend(group);return group;
}
function rig(el,surface,independent=false){
 let x=0,y=0,tx=0,ty=0,moved=false,raf=0,sy=0,on=false;
 const run=()=>{
  raf=0;
  if(!active()||!on){surface.style.removeProperty('--dx');surface.style.removeProperty('--dy');return}
  x+=(tx-x)*.095; y+=((ty+sy)-y)*.10;
  surface.style.setProperty('--dx',x.toFixed(3));
  surface.style.setProperty('--dy',y.toFixed(3));
  if(Math.abs(x-tx)+Math.abs(y-ty-sy)>.006)raf=requestAnimationFrame(run);
 };
 const request=()=>{if(!raf)raf=requestAnimationFrame(run)};
 function reset(){tx=ty=0;request()}
 function scroll(){
  if(!on||!active())return;
  sy=Math.min(.85,Math.max(-.55,-el.getBoundingClientRect().top/Math.max(1,el.clientHeight)));request();
 }
 if(!independent)window.addEventListener('scroll',scroll,{passive:true});
 el.addEventListener('pointermove',e=>{
  if(!active()||!on||e.pointerType==='touch'&&!e.buttons)return;
  [tx,ty]=coordinates(el,e);moved=true;request();
 });
 el.addEventListener('pointerleave',reset);
 el.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')reset()});
 el.addEventListener('pointercancel',reset);
 el.addEventListener('pointerdown',e=>{if(active()){[tx,ty]=coordinates(el,e);moved=true;request()}});
 const intro=()=>{
  if(!on||!active()||moved)return;
  x=-1.55;y=.93;tx=.93;ty=-.23;request();
  setTimeout(()=>{if(!moved)reset()},870);
 };
 new IntersectionObserver(([entry])=>{on=entry.isIntersecting;if(on){if(!moved)intro();scroll()}else{cancelAnimationFrame(raf);raf=0}}).observe(el);
 reduced.addEventListener('change',reset);
}
export function layerImage(node,img,i){
 const layer=planes(node,img,i);layer.classList.add('depth-only');
 node.classList.add('with-planes');rig(node,layer,true);
}
export function mountStage(hero,lang,base){
 const fa=lang==='fa',en=!fa, pick=(a,b)=>fa?a:b;
 const stage=document.createElement('div');stage.className='quarry depth-only';
 stage.setAttribute('role','group');stage.setAttribute('aria-label',pick('نمای تعاملی معدن','Interactive mine view'));
 const captions=[pick('دامپتراک','Haul truck'),pick('دستگاه حفاری','Drill rig')];
 const links=[['products/caterpillar/',pick('قطعات کاترپیلار','Caterpillar parts'),'#piston',pick('پیستون سه‌بعدی','3D piston')],['products/epiroc/',pick('قطعات اپیراک','Epiroc parts'),'products/smartroc-d65/',pick('قطعات حفاری D65','D65 parts')]];
 const images=hero.querySelectorAll('.af-lookup-photo img');
 const surface=document.createElement('div');surface.className='vista';stage.append(surface);
 for(let i=0;i<2;i++){
  const photo=document.createElement('div');photo.className='pit-frame scene-'+i;
  const group=planes(photo,images[i],i);
  const marker=(n)=>{
   const a=document.createElement('a');a.className='marker poi-'+n;
   const dest=links[i][2*n];a.href=dest.startsWith('#')?dest:base+dest;
   a.innerHTML='<i>'+icons.plus+'</i><span>'+links[i][2*n+1]+'</span>';return a;
  };
  group.append(marker(0),marker(1));
  photo.setAttribute('aria-hidden',i===0?'false':'true');photo.inert=!!i;
  surface.append(photo)
 }
 const controls=document.createElement('div');controls.className='stage-control';
 controls.setAttribute('role','group');controls.setAttribute('aria-label',pick('انتخاب دستگاه','Choose machinery'));
 controls.innerHTML=captions.map((t,i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+t+'</button>').join('');
 const choose=(i)=>{
  Array.from(surface.children).forEach((frame,k)=>{frame.inert=k!==i;frame.setAttribute('aria-hidden',k!==i);controls.children[k].setAttribute('aria-pressed',i===k)});
  surface.dataset.active=i;stage.dataset.choice=i;
 };
 [...controls.children].forEach((el,i)=>el.onclick=()=>choose(i));
 stage.append(controls);hero.prepend(stage);
 rig(hero,stage);
 return stage;
}

