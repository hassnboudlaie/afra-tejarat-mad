import {drag,reduced} from './stage.mjs';

// The ornaments, fir boughs, string lights and parcels share a rotating 3D coordinate system.
// Each sprite is drawn locally once. Each frame projects and orders it by camera depth.
const {PI,cos,sin}=Math, tau=2*PI;
const gradient=(g,colors)=>{colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g};
function disc(ctx,x,y,r,color,sy=r){
 ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,r,sy,0,0,tau);ctx.fill();
}
function polygon(ctx,points,color){
 ctx.beginPath();ctx.moveTo(...points[0]);for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);
 ctx.closePath();ctx.fillStyle=color;ctx.fill();
}
function texture(size,draw){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
 const c=canvas.getContext('2d');c.translate(size/2,size/2);c.scale(size/200,size/200);draw(c);
 return canvas;
}
function makeScene(){
 let seed=217;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 const sprigs=Array.from({length:12},(_,i)=>texture(112,c=>{
  c.lineCap='round';
  const dark=['#03261f','#053328','#073b32','#0e473a'];
  const light=['#226349','#2c7251','#247965','#509074','#7ca38b'];
  const white=['#8ebbb5','#b4d2c8','#e3efea','#fffcf4'];
  const pick=a=>a[Math.floor(random()*a.length)];
  // Layer individual evergreen needles from deep green shadows to snow-covered tips.
  for(let n=0;n<3;n++){
   for(let j=0;j<13;j++){
    const u=j/12-.5;
    const px=144*u,py=28-87*Math.abs(u)+random()*20-20*n;
    const x0=px*.34,y0=-56-7*n;
    c.lineWidth=7;c.strokeStyle=pick(dark);c.beginPath();c.moveTo(x0,y0);c.lineTo(px,py);c.stroke();
    for(let k=0;k<16;k++){
     const t=k/16,x=x0+(px-x0)*t,y=y0+(py-y0)*t;
     const w=(k%2?1:-1)*(12+random()*11)*(1-.4*t)+u*26;
     c.strokeStyle=pick(n===2?light:dark);c.lineWidth=(n===2?2.7:5)+random()*2;
     c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y+13+random()*15);c.stroke();
    }
   }
  }
  if(i>=4)for(let k=0;k<54;k++){
   const x=(random()-.5)*122,y=-33+17*cos(x/31)+(random()-.5)*19-(i<8?10:0);
   const r=(.35+random())*(i<8?7:13);
   disc(c,x,y,r,pick(white),r*.76);
  }
 }));
 const balls=[['#fffbd9','#ff9e7d','#ee2123','#850716','#510515','#e14c36'],['#ffffff','#fff6b8','#ffc145','#cf7624','#814319','#ffd873'],['#fff','#e3f7fa','#9bcabf','#4f8984','#295451','#c6efe7']].map(colors=>texture(80,c=>{
  disc(c,0,0,97,gradient(c.createRadialGradient(-34,-43,3,-12,-12,112),colors));
  disc(c,-38,-47,15,'#fff8e9',10);disc(c,34,54,24,'#fff6',6);
 }));
 const glow=texture(96,c=>disc(c,0,0,100,gradient(c.createRadialGradient(0,0,0,0,0,100),['#ffffec','#ffed9ac0','#ffb22b55','#ff8d201b','#ffa60000'])));
 const points=[];
 function place(a,r,y,size,kind,mat){
  points.push({x:r*sin(a),y,z:r*cos(a),size,kind,mat,a});
 }
 for(let row=0;row<20;row++){
  const t=row/19,r=3+49*t+(row%4)*1.8;
  const count=6+Math.round(r*.38);
  for(let k=0;k<count;k++){
   const a=tau*(k+.6*random())/count+row;
   const snow=row%4===2||row%4===3;
   const index=Math.floor(random()*4)+(snow?(random()>.29?8:4):0);
   place(a,r+random()*4-2,-63+98*t+random()*4,16+18*t+random()*6,'fir',sprigs[index]);
  }
 }
 for(let j=0;j<40;j++){
  const t=.12+.86*(j/40),a=j*2.4001;
  place(a,12+51*t,-62+97*t+sin(j)*2,7+2.5*t+random()*3,'ball',balls[j%7===0?2:j%2]);
 }
 for(let j=0;j<111;j++){
  const t=j/111,a=5.1*tau*t+.5;
  place(a,12+53*t,-64+102*t+sin(a*3+1)*2.1,1.35+random()*.65,'bulb',random()*tau);
 }
 for(let j=0;j<7;j++)place(j*tau/7+.22,54,65,16+(j%3)*3,'parcel',j%3);
 const flakes=Array.from({length:115},()=>({x:random()*196-98,y:random()*200,r:.32+random()**3*1.5,v:5+random()*16,a:random()*tau}));
 return {points,flakes,glow};
}
function star(ctx,angle,t,glow){
 const x=0,y=-76;
 const a=.52*sin(angle),k=cos(a);
 const rays=Array.from({length:10},(_,i)=>{
  const p=i*PI/5,r=i%2?5.8:13;
  return [x+r*sin(p)*k,y-r*cos(p)];
 });
 ctx.globalAlpha=.88+.12*sin(2*t);ctx.drawImage(glow,-33,y-33,66,66);ctx.globalAlpha=1;
 for(let i=0;i<10;i++){
  const light=(1+cos(i*.63+angle*2))/2;
  polygon(ctx,[[5*sin(a),y],rays[i],rays[(i+1)%10]],'hsl('+(39+12*light)+' 100% '+(i%2?42+light*23:65+light*27)+'%)');
 }
 ctx.strokeStyle='#ffedab';ctx.lineWidth=.56;ctx.beginPath();rays.forEach(p=>ctx.lineTo(...p));ctx.closePath();ctx.stroke();
}
function parcel(c,p,angle){
 const a=angle+p.a,w=p.scale*p.size*.5,h=w*1.65;
 const project=(x,y,z)=>[p.sx+w*(x*cos(a)+z*sin(a)),p.sy-h*y+w*.17*(z*cos(a)-x*sin(a))];
 const top=(x,z)=>project(x,1,z);
 const colors=[['#f65747','#ad1220','#6c0b10','#ffcf69'],['#ffe9a8','#db9138','#a85b25','#b42119'],['#db3542','#af111e','#710a14','#ffe8a3']][p.mat];
 const x=sin(a)>0?-1:1,z=cos(a)>0?1:-1;
 for(const side of [0,1]){
  const face=(t,b)=>side?project(t,b,z):project(x,b,t);
  const front=(l,r,b,t,color)=>polygon(c,[face(l,b),face(r,b),face(r,t),face(l,t)],color);
  front(-1,1,0,1,colors[side?1:2]);front(-1,1,.85,1,colors[side?0:1]);front(-.16,.16,0,1,colors[3]);
 }
 polygon(c,[top(-1,-1),top(1,-1),top(1,1),top(-1,1)],colors[0]);
 for(const k of [1,-1]){
  const q=(s,t)=>k>0?top(s,t):top(t,s);
  polygon(c,[q(-1,-.16),q(1,-.16),q(1,.16),q(-1,.16)],colors[3]);
 }
 const [bx,by]=top(0,0);
 c.strokeStyle=colors[3];c.lineWidth=1.35;
 for(const k of [1,-1]){c.beginPath();c.ellipse(bx+k*2.2,by-1.6,2.7,1.45,-k*.52,0,tau);c.stroke()}
}
function backdrop(c){
 disc(c,0,0,98,gradient(c.createRadialGradient(-23,-32,0,0,0,99),['#348483','#155351','#072e32','#062624','#417071']));
 for(let j=0;j<50;j++){
  const a=j*2.4,r=57+33*sin(j*3.93);
  disc(c,sin(a)*r,cos(a)*r,1.1+(j%4)*.68,j%3?'#cef6e923':'#ffe89960');
 }
 disc(c,0,91,72,'#031d21',33);
 disc(c,0,84,86,'#92b9bb',25);
 disc(c,0,78,87,gradient(c.createLinearGradient(0,52,0,90),['#b7d6d7','#fcffff','#e8f4f3','#b2d4d7']),23);
 disc(c,0,65,58,'#32565162',9);
}
function outer(c){
 const glass=gradient(c.createRadialGradient(0,0,61,0,0,98),['#fdffff00','#ffffff04','#bcf4ff10','#bff8ff2b','#ecfaff69']);
 disc(c,0,0,98,glass);
 c.lineWidth=1.4;c.strokeStyle='#efffffcc';c.beginPath();c.arc(0,0,98,0,tau);c.stroke();
 function glint(r,a,b,w,col){c.beginPath();c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.arc(0,0,r,a,b);c.stroke()}
 glint(92,3.54,4.35,4,'#e1fdff6a');glint(91,3.86,4.18,3,'#fcfffedb');glint(94,2.73,3.48,1.8,'#d8fcffad');
 glint(91,5.48,6.35,2.3,'#ffffe480');glint(93,5.87,6.08,3,'#ffffffa8');glint(93,.24,.82,1.6,'#fffa');
 const metal=gradient(c.createLinearGradient(-63,0,61,0),['#84410d','#fac269','#ffedaf','#ba7021','#fae09c','#8c470f','#eda84c','#ffdd8e','#8b410c']);
 disc(c,0,102,71,'#001c1885',7);
 for(const [w,y,h] of [[56,80,5],[54,85,11],[61,95,5],[65,100,4]]){
  c.fillStyle=metal;c.fillRect(-w,y,2*w,h);
  disc(c,0,y+h,w,metal,3);disc(c,0,y,w,'#613a1d',3);
  disc(c,0,y-1,w-.2,'#ffda79',2);
  if(y===80)disc(c,0,y-2,w-.4,'#e3f5ed',1.8);
 }
}
function renderer(){
 const {points,flakes,glow}=makeScene();
 let back,front;
 return (canvas,angle,t)=>{
  const ctx=canvas.getContext('2d'),size=canvas.width,scale=size/214;
  if(!back||back.width!==size){
   back=texture(size,backdrop);front=texture(size,c=>{c.scale(.9,.9);outer(c)});
  }
  ctx.setTransform(scale,0,0,scale,size/2,101*scale);
  ctx.clearRect(-107,-101,214,214);
  ctx.save();ctx.beginPath();ctx.arc(0,0,98,0,tau);ctx.clip();
  ctx.drawImage(back,-100,-100,200,200);
  const snow=(start,end)=>{
   for(let i=start;i<end;i++){
    const f=flakes[i];const y=(f.y+f.v*t)%200-100,x=f.x+sin(t*.72+f.a)*6;
    disc(ctx,x,y,f.r,i%3?'#ffffffba':'#fffffff2');
   }
  };
  snow(0,75);
  polygon(ctx,[[0,-69],[-49,50],[49,50]],'#022f26');
  const C=cos(angle),S=sin(angle);
  for(const p of points){
   const x=p.x*C+p.z*S,z=p.z*C-p.x*S;
   p.scale=540/(540-z);p.depth=z-p.y*.07+(p.kind==='parcel'?Math.max(0,z*.34):0);
   p.sx=x*p.scale;p.sy=p.y+z*.10;
  }
  points.sort((a,b)=>a.depth-b.depth);
  for(const p of points){
   const {sx:x,sy:y,scale:k,kind,mat}=p,w=p.size*k;
   if(kind==='fir'){
    ctx.globalAlpha=.82+Math.min(1,Math.max(0,p.depth/40))*.18;
    ctx.drawImage(mat,x-w/2,y-w*.39,w,w);ctx.globalAlpha=1;
   } else if(kind==='bulb'){
    const r=w*(.93+.18*sin(3*t+mat));
    ctx.drawImage(glow,x-5*r,y-5*r,10*r,10*r);
    disc(ctx,x,y,r*.79,'#fff7c0');
   } else if(kind==='ball'){
    ctx.fillStyle='#ffdb76';ctx.fillRect(x-w*.15,y-w*.6,w*.3,w*.22);
    ctx.drawImage(mat,x-w/2,y-w/2,w,w);
   } else parcel(ctx,p,angle);
  }
  star(ctx,angle,t,glow);
  snow(75,flakes.length);
  ctx.restore();ctx.drawImage(front,-100/.9,-100/.9,200/.9,200/.9);
 };
}

const local={
 fa:['نمای بزرگ گوی برفی','توقف حرکت','پخش حرکت','بستن','برای چرخاندن درخت، گوی را بکشید یا از کلیدهای جهت استفاده کنید.'],
 en:['Enlarge the snow globe','Pause animation','Play animation','Close','Drag the globe or use the arrow keys to turn the tree.'],
 ar:['تكبير الكرة الثلجية','إيقاف الحركة مؤقتاً','تشغيل الحركة','إغلاق','اسحب الكرة أو استخدم أسهم لوحة المفاتيح لتدوير الشجرة.'],
 zh:['放大水晶球','暂停动画','播放动画','关闭','拖动水晶球或使用方向键转动圣诞树。'],
 tr:['Kar küresini büyüt','Duraklat','Oynat','Kapat','Ağacı döndürmek için küreyi sürükleyin veya ok tuşlarını kullanın.']
};
const paths={pause:'M8 5v14M16 5v14',play:'M6 4v16l13-8Z',exit:'M5 5l14 14m0-14L5 19',expand:'M5 10V5h5m4 0h5v5M5 14v5h5m4 0h5v-5'};
const svg=id=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[id]+'"/></svg>';
function control(type,label,icon){
 const b=document.createElement('button');b.type='button';b.className='ice-'+type;
 b.setAttribute('aria-label',label);b.title=label;b.innerHTML=svg(icon);return b;
}
export function decorate(note,lang){
 if(note.classList.contains('winter-on')||!window.HTMLDialogElement)return;
 const small=document.createElement('canvas'),big=document.createElement('canvas');
 if(!small.getContext('2d')||!big.getContext('2d'))return;
 const [openLabel,pause,play,close,hint]=local[lang];
 const draw=renderer(),opener=control('open',openLabel,'expand'),panel=document.createElement('dialog');
 const smallToggle=control('motion',pause,'pause'),bigToggle=control('motion',pause,'pause'),exit=control('exit',close,'exit');
 let t=0,angle=.2,paused=reduced.matches,visible=false,held=false,raf=0,then=0;
 small.setAttribute('aria-hidden','true');small.width=small.height=360;draw(small,angle,0);
 opener.setAttribute('aria-haspopup','dialog');opener.prepend(small);
 panel.className='ice-window';panel.setAttribute('aria-label',note.getAttribute('aria-label'));
 const text=note.querySelector('.holiday-copy').cloneNode(true);
 const prompt=document.createElement('p');prompt.textContent=hint;
 big.tabIndex=0;big.setAttribute('role','group');big.setAttribute('aria-label',hint);
 panel.append(exit,bigToggle,big,text,prompt);note.append(opener,smallToggle);note.classList.add('winter-on');
 const paint=()=>draw(panel.open?big:small,angle,t);
 const active=()=>note.isConnected&&!document.hidden&&(visible||panel.open)&&!held&&!paused;
 function step(now){
  raf=0;if(!active())return;
  const dt=now-then;
  if(dt>=32){
   const elapsed=Math.min(65,dt)/1000;
   t+=elapsed;angle=(angle+elapsed*tau/14)%tau;then=now;paint();
  }
  raf=requestAnimationFrame(step);
 }
 function sync(){
  cancelAnimationFrame(raf);raf=0;
  if(active()){then=performance.now();raf=requestAnimationFrame(step)}
 }
 function setPaused(stop){
  paused=stop;
  for(const button of [smallToggle,bigToggle]){
   button.setAttribute('aria-label',paused?play:pause);button.title=paused?play:pause;
   button.innerHTML=svg(paused?'play':'pause');
  }
  sync();
 }
 for(const button of [smallToggle,bigToggle])button.onclick=()=>setPaused(!paused);
 function resize(){
  const target=panel.open?big:small;
  const pixels=Math.min(1110,Math.ceil(target.clientWidth*Math.min(2.5,devicePixelRatio||1)));
  if(pixels&&pixels!==target.width){target.width=target.height=pixels;paint()}
 }
 const size=new ResizeObserver(resize);size.observe(small);size.observe(big);
 const seen=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});seen.observe(opener);
 function motionChange(){setPaused(reduced.matches)}
 reduced.addEventListener('change',motionChange);document.addEventListener('visibilitychange',sync);
 opener.onclick=()=>{
  document.body.append(panel);panel.showModal();document.documentElement.classList.add('ice-lock');
  resize();paint();sync();big.focus({preventScroll:true});
 };
 exit.onclick=()=>panel.close();
 panel.onclick=e=>{if(e.target===panel)panel.close()};
 panel.onclose=()=>{
  document.documentElement.classList.remove('ice-lock');panel.remove();held=false;
  if(note.isConnected){opener.focus({preventScroll:true});paint();sync()}
 };
 drag(big,()=>{held=true;sync()},dx=>{angle+=dx*tau/big.clientWidth;paint()},()=>{held=false;sync()});
 big.onkeydown=e=>{
  if(e.key===' '){e.preventDefault();setPaused(!paused)}
  if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();angle+=(['ArrowRight','ArrowUp'].includes(e.key)?1:-1)*PI/9;paint();
  }
 };
 // The site's existing Tehran-time schedule removes the entire greeting at expiry.
 const cleanup=new MutationObserver(()=>{
  if(note.isConnected)return;
  cleanup.disconnect();seen.disconnect();size.disconnect();cancelAnimationFrame(raf);
  reduced.removeEventListener('change',motionChange);document.removeEventListener('visibilitychange',sync);
  if(panel.open)panel.close();
 });
 cleanup.observe(document.querySelector('main'),{childList:true});
 setPaused(paused);
}
