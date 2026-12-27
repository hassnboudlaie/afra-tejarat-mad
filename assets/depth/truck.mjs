import {hauler} from './hauler.mjs';
import {camera,ground,hardware,software} from './turntable.mjs';

const labels={
 fa:['دامپتراک سه‌بعدی','قطعات کاترپیلار','بستن'],
 en:['3D haul truck','Caterpillar parts','Close'],
 tr:['Üç boyutlu maden kamyonu','Caterpillar parçaları','Kapat'],
 zh:['矿用自卸卡车三维视图','卡特彼勒配件','关闭'],
 ar:['شاحنة تعدين ثلاثية الأبعاد','قطع غيار كاتربيلر','إغلاق']
};
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
const tau=Math.PI*2;
const el=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls});
const close='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14m0-14L5 19"/></svg>';

export function install(host,lang,intl=false){
 const photo=intl?host:host.querySelector('.scene-0');
 if(!photo||!host.isConnected||!window.HTMLDialogElement)return;
 const [name,category,cancel]=labels[lang];
 const shell=el('div','haul-scene'),holder=el('div','haul-space'),view=el('div','haul-object');
 const floor=el('canvas','haul-shadow'),shadow=floor.getContext('2d');
 let mesh,draw,gpu,model;
 if(!shadow)return;
 function start(useGPU){
  const next=el('canvas','haul-vehicle');
  const gl=useGPU&&next.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'});
  if(gl){
   try{
    mesh=hauler();draw=hardware(gl,mesh);gpu=true;
    next.addEventListener('webglcontextlost',event=>{
     event.preventDefault();start(false);resize();
    },{once:true});
   }catch{gl.getExtension('WEBGL_lose_context')?.loseContext()}
  }
  if(!gl||!gpu){
   const ctx=next.getContext('2d');
   if(!ctx&&useGPU){start(false);return}
   mesh=hauler(true);draw=software(ctx,mesh);gpu=false;
  }
  next.setAttribute('aria-hidden','true');
  if(model)model.replaceWith(next);else view.append(next);
  model=next;
 }
 floor.setAttribute('aria-hidden','true');view.append(floor);
 start(true);
 holder.append(view);shell.append(holder);
 const parts=el('a','haul-parts');
 parts.href=intl?host.href:photo.querySelector('.marker.poi-0').href;
 parts.textContent=category;
 parts.insertAdjacentHTML('beforeend','<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#ffce30" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg>');
 if(!intl){
  holder.setAttribute('role','button');holder.setAttribute('aria-label',name);
  holder.setAttribute('aria-haspopup','dialog');holder.tabIndex=0;shell.append(parts);
 }
 const panel=el('dialog','haul-full'),exit=el('button','haul-close'),stage=el('div','haul-podium');
 panel.setAttribute('aria-label',name);exit.setAttribute('aria-label',cancel);exit.type='button';exit.innerHTML=close;
 stage.setAttribute('role','group');stage.setAttribute('aria-label',name);stage.tabIndex=0;
 panel.append(exit,stage,parts.cloneNode(true));
 let visible=false,selected=photo.getAttribute('aria-hidden')!=='true';
 let paused=reduce.matches,dragging=null,raf=0,previous=0,vx=0,until=0;
 let angle=lang==='en'?2.29:.84,tilt=.171,zoom=1,dirty=true;
 let width=0,height=0,disposed=false,pinch=null;
 function paint(){
  if(!width||!height)return;
  const cam=camera(width,height,angle,tilt,mesh.positions,zoom);
  ground(shadow,cam);draw(cam);dirty=false;
 }
 function resize(){
  const w=view.clientWidth,h=view.clientHeight;
  if(!w||!h)return;
  const scale=gpu?Math.min(2.4,Math.max(1.45,devicePixelRatio||1),1560/w,1060/h):Math.min(1.72,(panel.open?1024:736)/w,(panel.open?705:526)/h);
  width=Math.round(w*scale);height=Math.round(h*scale);
  if(!width||!height)return;
  model.width=floor.width=width;model.height=floor.height=height;dirty=true;paint();
 }
 function tick(time){
  raf=0;
  if(disposed||document.hidden||!panel.open&&(!selected||!visible))return;
  const dt=Math.min(.15,(time-previous)/1000);
  if(dirty||dt>=(gpu?.030:.048)){
   previous=time;
   if(!dragging){
    if(Math.abs(vx)>.012){angle+=vx*dt;vx*=Math.exp(-5.3*dt);dirty=true}
    else if(!paused&&time>until){angle-=dt*tau/(panel.open?21:15);dirty=true}
   }
   if(dirty)paint();
  }
  if(!dragging&&(!paused||Math.abs(vx)>.012))raf=requestAnimationFrame(tick);
 }
 function wake(){
  if(!raf){previous=performance.now();raf=requestAnimationFrame(tick)}
 }
 function display(){
  selected=photo.getAttribute('aria-hidden')!=='true';
  if(!intl){shell.hidden=!selected;host.classList.toggle('has-haul',selected)}
  if(selected){dirty=true;wake()}
 }
 function pauseCarousel(){
  if(!intl)return;
  const play=host.closest('[data-showcase]')?.querySelector('.af-play');
  if(play&&play.getAttribute('aria-label')===play.dataset.pause)play.click();
 }
 function enlarge(){
  if(panel.open)return;
  pauseCarousel();document.body.append(panel);stage.append(view);panel.showModal();
  document.documentElement.classList.add('haul-lock');resize();stage.focus({preventScroll:true});wake();
 }
 exit.onclick=()=>panel.close();
 panel.onclick=e=>{if(e.target===panel)panel.close()};
 panel.onclose=()=>{
  document.documentElement.classList.remove('haul-lock');
  holder.append(view);panel.remove();zoom=1;vx=0;dragging=null;pinch=null;tilt=.171;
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
   pauseCarousel();dragging={id:e.pointerId,x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,a:angle,p:tilt,last:angle,time:e.timeStamp,moved:false};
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
   dragging=null;node.classList.remove('grabbing');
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
   e.preventDefault();e.stopPropagation();vx=0;until=performance.now()+1200;
   if(e.key==='Enter'&&!large){enlarge();return}
   if(e.key===' '||e.key==='Enter'){paused=!paused;until=0}
   if(e.key==='ArrowRight')angle-=Math.PI/8;
   if(e.key==='ArrowLeft')angle+=Math.PI/8;
   if(e.key==='ArrowUp'||e.key==='ArrowDown')tilt=clamp(tilt+(e.key==='ArrowUp'?.075:-.075),.065,large?.86:.40);
   if(e.key==='Home'){angle=.84;tilt=.171;zoom=1}
   if(large&&(e.key==='+'||e.key==='-'))zoom=clamp(zoom+(e.key==='+'?.15:-.15),1,2.4);
   dirty=true;wake();
  };
 }
 bind(holder,false);bind(stage,true);
 if(intl){
  for(const type of ['touchstart','touchend'])holder.addEventListener(type,e=>e.stopPropagation(),{passive:true});
  host.addEventListener('dragstart',e=>e.preventDefault());
 }
 // Keep the source image until the first frame and leave the other machine slide intact.
 shell.style.visibility='hidden';host.append(shell);
 try{resize()}catch{shell.remove();disposed=true;return}
 host.classList.add('truck-ready');shell.style.visibility='';display();
 const seen=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()});seen.observe(host);
 new ResizeObserver(resize).observe(view);
 new MutationObserver(display).observe(photo,{attributes:true,attributeFilter:['aria-hidden']});
 document.addEventListener('visibilitychange',wake);
 reduce.addEventListener('change',()=>{paused=reduce.matches;vx=0;wake()});
}
