import {mapping} from './finish.mjs?v=5';
import {hauler} from './hauler.mjs?v=5';
import {equipment} from './equipment.mjs?v=5';
import {camera,ground,hardware,software} from './turntable.mjs?v=5';

const text={
 fa:['دامپتراک','دستگاه حفاری','بیل مکانیکی','قطعات کاترپیلار','قطعات اپیراک','قطعات کوماتسو','بستن','سه‌بعدی'],
 en:['Haul truck','Drill rig','Excavator','Caterpillar parts','Epiroc parts','Komatsu parts','Close','3D'],
 ar:['شاحنة تعدين','جهاز حفر','حفارة','قطع غيار كاتربيلر','قطع غيار إبيروك','قطع غيار كوماتسو','إغلاق','ثلاثية الأبعاد'],
 zh:['矿用自卸卡车','钻机','挖掘机','卡特彼勒配件','安百拓配件','小松配件','关闭','三维视图'],
 tr:['Maden kamyonu','Sondaj makinesi','Ekskavatör','Caterpillar parçaları','Epiroc parçaları','Komatsu parçaları','Kapat','3D']
};
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),tau=2*Math.PI;
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
const el=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls});
const glyph=(d,w=24)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
const close=glyph('M5 5l14 14m0-14L5 19',26);
const expand=glyph('M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6',19);
const arrow=glyph('M5 19 19 5M6 5h13v13',17);
const ids=['truck','rig','excavator'];

// One shared WebGL surface blits each image into its own canvas. Hidden views keep only their last frame.
const offscreen=el('canvas',''),pool=new Map();
let gl=null;
try{gl=offscreen.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'})}catch{}
const state=new Set();
let current=null,hover=null,modal=null,pending=0;
function reset(){
 for(const {draw} of pool.values())draw.release?.();
 pool.clear();gl=null;
 for(const item of state)item.resize();
}
offscreen.addEventListener('webglcontextlost',reset);
function renderer(id){
 if(pool.has(id)){
  const entry=pool.get(id);pool.delete(id);pool.set(id,entry);return entry;
 }
 if(pool.size>=3){
  const first=pool.keys().next().value;
  pool.get(first).draw.release?.();pool.delete(first);
 }
 const mesh=id==='truck'?hauler():equipment(id);
 const finish=mesh.finish=mapping(mesh,id);
 const surface=gl?offscreen:el('canvas','');
 const draw=gl?hardware(gl,mesh):software(surface.getContext('2d'),mesh);
 const entry={mesh,draw,surface};pool.set(id,entry);
 // One greyscale light map per product. Keep the photograph if an asset cannot load.
 const image=new Image();image.decoding='async';
 const repaint=()=>{
  if(pool.get(id)!==entry)return;
  finish.done=true;
  for(const item of state)if(item.id===id&&item.visible())item.repaint();
 };
 image.onerror=repaint;
 image.onload=()=>{
  if(pool.get(id)!==entry)return;
  try{
   if(image.naturalWidth!==finish.w||image.naturalHeight!==finish.h)return;
   if(gl)finish.image=image;
   else{
    const preview=el('canvas','');preview.width=finish.w;preview.height=finish.h;
    const c=preview.getContext('2d');c.drawImage(image,0,0);
    const bytes=c.getImageData(0,0,finish.w,finish.h).data;
    const pixels=new Uint8Array(finish.w*finish.h);
    for(let i=0;i<pixels.length;i++)pixels[i]=bytes[4*i];
    finish.pixels=pixels;
   }
  }catch{/* The underlying mesh still has direct lighting. */}finally{repaint()}
 };
 image.src=new URL('./light/'+id+'.webp?v=5',import.meta.url).href;
 return entry;
}
function choose(){
 pending=0;
 let next=null,best=Infinity;
 for(const item of state){
  if(!item.visible())continue;
  const r=item.element.getBoundingClientRect();
  const distance=Math.abs((r.top+r.bottom-innerHeight)/2);
  if(distance<best){next=item;best=distance}
 }
 if(hover?.visible())next=hover;
 if(modal)next=modal;
 if(document.hidden||document.querySelector('.ice-window[open]'))next=null;
 if(current!==next){
  const prev=current;current=next;prev?.rest();current?.activate();
 }
}
function select(){if(!pending)pending=requestAnimationFrame(choose)}
window.addEventListener('scroll',select,{passive:true});
document.addEventListener('visibilitychange',select);
document.addEventListener('close',select,true);
const loading=[];
function nextFrame(){
 const create=loading.shift();if(!create)return;
 try{create()}catch{/* A linked photo remains when rendering is unavailable. */}
 if(loading.length)requestAnimationFrame(nextFrame);
}
function enqueue(create){if(loading.push(create)===1)requestAnimationFrame(nextFrame)}

function mount(host,lang,id,mode,caption,url,title,source=host){
 if(!host||!host.isConnected||!window.HTMLDialogElement)return;
 const tile=mode==='tile',intl=mode==='intl',hero=mode==='hero';
 const words=text[lang],cancel=words[6];
 const name=lang==='en'||lang==='tr'?words[7]+' '+title:title+' '+words[7];
 const shell=el('div','haul-scene'),holder=el('div','haul-space'),view=el('div','haul-object');
 shell.dataset.model=id;
 const floor=el('canvas','haul-shadow'),model=el('canvas','haul-vehicle');
 const shadow=floor.getContext('2d'),ctx=model.getContext('2d');
 if(!shadow||!ctx)return;
 floor.setAttribute('aria-hidden','true');model.setAttribute('aria-hidden','true');
 view.append(floor,model);holder.append(view);shell.append(holder);
 const parts=el('a','haul-parts');parts.href=url;parts.textContent=caption;parts.setAttribute('aria-label',caption);
 parts.insertAdjacentHTML('beforeend',arrow);
 if(!intl){
  holder.setAttribute('role','button');holder.setAttribute('aria-label',name);
  holder.setAttribute('aria-haspopup','dialog');holder.tabIndex=0;
 }
 if(hero)shell.append(parts);
 if(tile)holder.insertAdjacentHTML('beforeend',expand);
 const panel=el('dialog','haul-full'),exit=el('button','haul-close'),stage=el('div','haul-podium');
 panel.dataset.model=id;
 panel.setAttribute('aria-label',name);exit.setAttribute('aria-label',cancel);exit.type='button';exit.innerHTML=close;
 stage.setAttribute('role','group');stage.setAttribute('aria-label',name);stage.tabIndex=0;
 panel.append(exit,stage,parts.cloneNode(true));
 let visible=false,selected=source.getAttribute('aria-hidden')!=='true';
 let paused=reduce.matches,dragging=null,raf=0,previous=0,vx=0,until=0,time=0;
 let angle,tilt,initial,pitch,zoom=1,dirty=true;
 let width=0,height=0,pinch=null,ready=false;
 const isPhotoTile=tile&&!!host.querySelector('img');
 if(isPhotoTile)shell.classList.add('photographic');
 const item={id,wake,resize,element:holder,visible:()=>visible&&selected,
  repaint(){dirty=true;wake()},
  activate(){dirty=true;wake()},
  rest(){vx=0;if(isPhotoTile)shell.classList.remove('inspecting')}};

 function paint(){
  if(!width||!height)return;
  if(isPhotoTile&&current!==item&&!panel.open&&!dragging){
   shell.style.visibility='';dirty=false;return;
  }
  const {mesh,draw,surface}=renderer(id);
  if(initial===undefined){
   initial=lang==='en'&&!tile?Math.PI-mesh.yaw:mesh.yaw;
   pitch=mesh.pitch+(tile?.054:0);angle=initial;tilt=pitch;
  }
  if(isPhotoTile&&!panel.open&&!dragging&&!mesh.finish.done){
   shell.style.visibility='';dirty=false;return;
  }
  if(surface.width!==width)surface.width=width;
  if(surface.height!==height)surface.height=height;
  mesh.animate?.(time);
  const cam=camera(width,height,angle,tilt,mesh.positions,zoom*(tile&&!panel.open?.946:1),mesh.fit);
  ground(shadow,cam,mesh.foot);draw(cam);
  ctx.clearRect(0,0,width,height);ctx.drawImage(surface,0,0);
  dirty=false;
  if(isPhotoTile)shell.classList.toggle('inspecting',current===item&&!panel.open);
  if(mesh.finish.image||mesh.finish.pixels)shell.dataset.finish='ready';
  if(!ready){
   ready=true;shell.style.visibility='';host.classList.add('truck-ready');
   if(hero)host.classList.add('has-haul');
  }
 }
 function render(){
  try{paint()}catch{
   if(gl){reset();return}
   selected=false;shell.hidden=true;
   if(panel.open)panel.close();
   if(tile)host.querySelector('img')?.removeAttribute('aria-hidden');
   if(!hero)host.classList.remove('truck-ready');
   else host.classList.remove('has-haul','truck-ready');
  }
 }
 function resize(){
  const w=view.clientWidth,h=view.clientHeight;
  if(!w||!h||!selected)return;
  if(!visible&&!panel.open){width=0;return}
  const preview=tile&&!panel.open;
  const limit=gl?(preview?820:panel.open?1760:1380):(preview?510:panel.open?922:690);
  const scale=Math.min(Math.max(1.35,devicePixelRatio||1),gl?2.45:1.55,limit/w,limit*.794/h);
  width=Math.round(w*scale);height=Math.round(h*scale);
  if(!width||!height)return;
  if(width!==model.width||height!==model.height){model.width=floor.width=width;model.height=floor.height=height}
  dirty=true;render();
 }
 function tick(stamp){
  raf=0;
  if(document.hidden||!panel.open&&(!selected||!visible))return;
  const live=current===item,dt=clamp((stamp-previous)/1000,0,.135);
  if(dirty||dt>=(gl?.031:.059)){
   previous=stamp;
   if(!dragging&&live&&initial!==undefined){
    if(Math.abs(vx)>.012){angle+=vx*dt;vx*=Math.exp(-5.3*dt);dirty=true}
    else if(!paused&&stamp>until){time+=dt;angle-=dt*tau/(panel.open?21:tile?19:15);dirty=true}
   }
   if(dirty)render();
  }
  if(live&&!dragging&&(!paused||Math.abs(vx)>.012))raf=requestAnimationFrame(tick);
 }
 function wake(){
  if(!raf){previous=performance.now();raf=requestAnimationFrame(tick)}
 }
 function display(){
  selected=source.getAttribute('aria-hidden')!=='true';
  shell.hidden=!selected;
  if(selected){resize();wake()}
  select();
 }
 function pauseCarousel(){
  if(!intl)return;
  const play=host.closest('[data-showcase]')?.querySelector('.af-play');
  if(play&&play.getAttribute('aria-label')===play.dataset.pause)play.click();
 }
 function enlarge(){
  if(panel.open||modal)return;modal=item;choose();
  pauseCarousel();document.body.append(panel);stage.append(view);panel.showModal();
  document.documentElement.classList.add('haul-lock');resize();stage.focus({preventScroll:true});wake();
 }
 exit.onclick=()=>panel.close();
 panel.onclick=e=>{if(e.target===panel)panel.close()};
 panel.onclose=()=>{
  document.documentElement.classList.remove('haul-lock');
  modal=null;holder.append(view);panel.remove();select();zoom=1;vx=0;dragging=null;pinch=null;tilt=pitch;
  (intl?host:holder).focus({preventScroll:true});resize();wake();
 };
 function bind(node,large){
  node.addEventListener('pointerdown',e=>{
   if(large&&e.pointerType==='touch'&&dragging&&!pinch&&dragging.id!==e.pointerId){
    const d=dragging;
    pinch={id:e.pointerId,x:e.clientX,y:e.clientY,start:Math.max(1,Math.hypot(d.px-e.clientX,d.py-e.clientY)),zoom};
    node.setPointerCapture?.(e.pointerId);d.moved=true;vx=0;return;
   }
   if(e.button!==0||!e.isPrimary||dragging)return;
   hover=item;choose();pauseCarousel();
   if(initial===undefined)render();
   if(!Number.isFinite(angle))return;
   dragging={id:e.pointerId,x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,a:angle,p:tilt,last:angle,time:e.timeStamp,moved:false};
   node.setPointerCapture?.(e.pointerId);vx=0;node.classList.add('grabbing');
  });
  node.addEventListener('pointermove',e=>{
   const d=dragging;if(!d)return;
   if(e.pointerId===d.id){d.px=e.clientX;d.py=e.clientY}
   else if(pinch&&e.pointerId===pinch.id){pinch.x=e.clientX;pinch.y=e.clientY}
   else return;
   if(pinch){
    zoom=clamp(pinch.zoom*Math.hypot(d.px-pinch.x,d.py-pinch.y)/pinch.start,1,2.4);
    dirty=true;wake();return;
   }
   const dx=e.clientX-d.x,dy=e.clientY-d.y;
   if(Math.abs(dx)+Math.abs(dy)<5&&!d.moved)return;
   d.moved=true;
   angle=d.a-dx*tau/(node.clientWidth*(large?1.12:.94));
   tilt=clamp(d.p+dy/(node.clientHeight*1.36),.065,large?.86:.40);
   if(e.timeStamp>d.time){vx=clamp((angle-d.last)*1000/(e.timeStamp-d.time),-4.2,4.2);d.last=angle;d.time=e.timeStamp}
   dirty=true;wake();
  });
  function end(e){
   const d=dragging;if(!d||e.pointerId!==d.id&&e.pointerId!==pinch?.id)return;
   if(pinch){pinch=null;vx=0}
   dragging=null;node.classList.remove('grabbing');if(e.pointerType!=='mouse'){hover=null;select()}
   if(reduce.matches||paused||e.timeStamp-d.time>105||e.type!=='pointerup')vx=0;
   if(d.moved)until=performance.now()+1260;
   else if(e.type==='pointerup'){
    if(large){paused=!paused;until=0}
    else enlarge();
   }
   wake();
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])node.addEventListener(name,end);
  node.onclick=e=>{e.preventDefault();e.stopPropagation();if(e.detail===0&&!large)enlarge()};
  node.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter',' ','Home','+','-'].includes(e.key))return;
   e.preventDefault();e.stopPropagation();
   if(initial===undefined){hover=item;choose();render()}
   if(!Number.isFinite(angle))return;
   vx=0;until=performance.now()+1200;
   if(e.key==='Enter'&&!large){enlarge();return}
   if(e.key===' '||e.key==='Enter'){paused=!paused;until=0}
   if(e.key==='ArrowRight')angle-=Math.PI/8;
   if(e.key==='ArrowLeft')angle+=Math.PI/8;
   if(e.key==='ArrowUp'||e.key==='ArrowDown')tilt=clamp(tilt+(e.key==='ArrowUp'?.075:-.075),.065,large?.86:.40);
   if(e.key==='Home'){angle=initial;tilt=pitch;zoom=1}
   if(large&&(e.key==='+'||e.key==='-'))zoom=clamp(zoom+(e.key==='+'?.15:-.15),1,2.4);
   dirty=true;wake();
  };
 }
 bind(holder,false);bind(stage,true);
 if(intl){
  for(const type of ['touchstart','touchend'])holder.addEventListener(type,e=>e.stopPropagation(),{passive:true});
  host.addEventListener('dragstart',e=>e.preventDefault());
 }
 holder.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=item;select()}});
 holder.addEventListener('pointerleave',()=>{if(hover===item){hover=null;select()}});
 holder.addEventListener('focus',()=>{hover=item;select()});
 holder.addEventListener('blur',()=>{if(hover===item){hover=null;select()}});
 shell.style.visibility='hidden';host.append(shell);
 state.add(item);
 display();
 const seen=new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  if(visible&&selected){
   if(!width)resize();
   else if(tile&&current!==item&&!paused&&!dragging&&!panel.open){angle=initial;tilt=pitch;time=0;dirty=true}
   wake();
  }
  select();
 },{threshold:[0,.12,.48,.86]});
 seen.observe(holder);
 let old='';
 new ResizeObserver(()=>{
  const dims=view.clientWidth+'x'+view.clientHeight;
  if(dims===old)return;old=dims;
  if(visible||!ready||panel.open)resize();else width=0;
 }).observe(view);
 if(!tile)new MutationObserver(display).observe(source,{attributes:true,attributeFilter:['aria-hidden']});
 reduce.addEventListener('change',()=>{paused=reduce.matches;vx=0;wake()});
}
function tile(parent,photo,lang,id,link,title){
 const frame=el('div','factory-plate');
 if(parent.tagName==='A'){
  // Keep the entire original anchor including its image and one unbroken category title.
  parent.before(frame);frame.append(parent);
  const measure=()=>frame.style.setProperty('--photo-height',photo.getBoundingClientRect().height+'px');
  new ResizeObserver(measure).observe(photo);measure();
 }else{
  frame.classList.add('inset-studio');
  photo.before(frame);frame.append(photo);
 }
 lazy(frame,()=>mount(frame,lang,id,'tile',title,link,title));
}
function lazy(el,fn){
 const io=new IntersectionObserver(([e])=>{
  if(!e.isIntersecting)return;io.disconnect();enqueue(fn);
 },{rootMargin:'140px 0px'});
 io.observe(el);
}
export function install(host,lang,intl=false){
 const words=text[lang];
 if(!words||!window.HTMLDialogElement||!offscreen||!document.createElement('canvas').getContext('2d'))return;
 const hero=(node,i,src,url)=>mount(node,lang,ids[i],intl?'intl':'hero',words[i+3],url,words[i],src);
 if(intl){
  for(const a of document.querySelectorAll('.af-view')){
   const src=a.querySelector('.af-machine')?.src||'';
   const index=['afra-cat.','afra-epiroc.','afra-komatsu.'].findIndex(file=>src.includes(file));
   if(index>=0)hero(a,index,a,a.href);
  }
  for(const card of document.querySelectorAll('#products .intl-grid article')){
   const link=card.querySelector('a'),img=card.querySelector('img');if(!img||!link)continue;
   const slug=link.pathname.split('/').filter(Boolean).pop();
   const id={mining:'rig','heavy-equipment':'excavator',industrial:'gears',piping:'pipes',chemicals:'drums',refractories:'bricks',rail:'rail',special:'valve'}[slug];
   if(id)tile(card,img,lang,id,link.href,card.querySelector('h3').textContent.trim());
  }
  const services=document.querySelector('#services'),steps=services?.querySelector('.intl-steps');
  if(steps){
   const deck=el('div','factory-plate trade-vessel');
   steps.before(deck);lazy(deck,()=>mount(deck,lang,'cargo','tile',services.querySelector('h2').textContent,'../en/capabilities/trade-services/',services.querySelector('h2').textContent));
  }
 }else{
  if(!host)return;
  const surface=host.querySelector('.vista'),controls=host.querySelector('.stage-control');
  const extra=el('div','pit-frame scene-2'),third=el('button','');
  extra.setAttribute('aria-hidden','true');extra.inert=true;surface.append(extra);
  third.textContent=words[2];third.type='button';third.setAttribute('aria-pressed','false');
  third.onclick=()=>{
   Array.from(surface.children).forEach((frame,k)=>{
    frame.inert=k!==2;frame.setAttribute('aria-hidden',String(k!==2));
    controls.children[k].setAttribute('aria-pressed',String(k===2));
   });
   surface.dataset.active='2';host.dataset.choice='2';
  };
  controls.append(third);
  const links=Array.from(document.querySelectorAll('.af-lookup-brands a'));
  for(const [i,brand] of ['caterpillar','epiroc','komatsu'].entries()){
   const src=surface.children[i],url=links.find(a=>a.pathname.endsWith('/'+brand+'/'))?.href;
   if(url)hero(host,i,src,url);
  }
  const byPhoto={'afra-cat':'excavator','afra-epiroc':'rig','mercedes-2624-dump-truck':'tipper',rail:'rail','mahle-2294100-piston':'piston',logistics:'cargo'};
  for(const a of document.querySelectorAll('.af-bod-sector')){
   const img=a.querySelector('img');if(!img)continue;
   const id=byPhoto[img.src.split('/').pop().split('.')[0]];
   if(id)tile(a,img,lang,id,a.href,a.querySelector('h3').textContent.trim());
  }
 }
 const winter=document.querySelector('#afra-holiday-greeting');
 if(winter)new MutationObserver(select).observe(document.body,{childList:true});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){choose();current?.wake()}});
 select();
}
