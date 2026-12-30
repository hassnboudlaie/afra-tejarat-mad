import {drag,reduced} from './stage.mjs';
const rad=Math.PI/180, sin=Math.sin,cos=Math.cos, bound=(x,min,max)=>Math.max(min,Math.min(x,max));
const sphere=([lon,lat])=>[sin(lon*rad)*cos(lat*rad),sin(lat*rad),cos(lon*rad)*cos(lat*rad)];
// Orthographic globe: sample actual land polygons in sphere coordinates. Keep
// the graticule and routes in the same camera projection as the shaded globe.
function makeSurface(polys){
 const atlas=document.createElement('canvas'),aw=2048,ah=1024;
 atlas.width=aw;atlas.height=ah;
 const a=atlas.getContext('2d',{willReadFrequently:true});
 a.fillStyle='#fff';
 for(const path of polys){
  a.beginPath();for(const [x,y] of path)a.lineTo((x+180)*aw/360,(90-y)*ah/180);
  a.closePath();a.fill();
 }
 const mask=a.getImageData(0,0,aw,ah).data;
 const disk=document.createElement('canvas'),ctx=disk.getContext('2d');
 let n=0,tilt=null,uv,lighting,pixels;
 return (size,heading,lat)=>{
  const d=Math.min(860,Math.max(260,Math.round(size)));
  if(d!==n){
   n=d;disk.width=n;disk.height=n;uv=new Int32Array(n*n);lighting=new Uint8ClampedArray(n*n*4);
   pixels=ctx.createImageData(n,n);tilt=null;
  }
  if(tilt!==lat){
   tilt=lat;const ct=cos(lat*rad),st=sin(lat*rad);
   for(let j=0,k=0;j<n;j++){
    const y=1-2*(j+.5)/n;
    for(let i=0;i<n;i++,k++){
     const x=2*(i+.5)/n-1,q=1-x*x-y*y;
     if(q<0){uv[k]=-1;continue}
     const z=Math.sqrt(q),ny=y*ct+z*st,nz=z*ct-y*st;
     const row=bound(Math.floor((.5-Math.asin(bound(ny,-1,1))/Math.PI)*ah),0,ah-1);
     uv[k]=(row<<11)|((Math.floor((.5+Math.atan2(x,nz)/(2*Math.PI))*aw))&2047);
     const l=Math.max(0,-.52*x+.6*y+.58*z),rim=(1-z)**3;
     const glint=Math.max(0,-.316*x+.36*y+.878*z)**28;
     lighting[k*4]=23+18*l+32*glint+rim*65;
     lighting[k*4+1]=64+114*l+21*glint+28*rim;
     lighting[k*4+2]=Math.min(255,255*z*.95+35);
     lighting[k*4+3]=255*Math.min(1,q*n*.38);
    }
   }
  }
  const shift=Math.round(heading*aw/360),dst=pixels.data;
  for(let k=0;k<uv.length;k++){
   const j=uv[k];if(j<0)continue;
   const o=k*4,idx=(j&~2047)|((j+shift)&2047);
   const land=mask[idx*4+3]/255;
   const l=lighting[o]+land*(lighting[o+1]-lighting[o]);
   const tint=lighting[o+2]*.038;
   dst[o]=l-1;dst[o+1]=l+tint*.63;dst[o+2]=l+tint;dst[o+3]=lighting[o+3];
  }
  ctx.putImageData(pixels,0,0);return disk;
 };
}
export function mount(node,lang,links){
 const fa=lang==='fa', pick=(a,b)=>fa?a:b;
 const region=markets[lang];
 const places=region?[[52,35,region[0]],[113,32,region[1]],[34,40,region[2]],[44.4,33.3,region[3]]]:[
 [52,35,pick('ایران','Iran'),pick('بررسی نیاز فنی و تجاری مشتریان صنعتی و هماهنگی پروژه در ایران.','Reviewing technical requirements and coordinating industrial projects in Iran.')],
 [34,40,pick('ترکیه','Türkiye'),pick('پیگیری استعلام از تأمین‌کنندگان ترکیه و هماهنگی تحویل قطعه.','Following up on quotations from suppliers in Türkiye and coordinating delivery.')],
 [113,32,pick('چین','China'),pick('شناسایی سازندگان تجهیزات و قطعات در چین و بررسی امکان تأمین.','Identifying Chinese manufacturers and checking sources for parts and equipment.')],
 [53,24,pick('خلیج فارس','Gulf region'),pick('هماهنگی خدمات حمل در منطقهٔ خلیج فارس.','Freight coordination in the Gulf region.')]
 ];
 const buttons=node.querySelector('.trade-select'), info=node.querySelector('#trade-info'), cta=node.querySelector('#open-market');
 const canvas=node.querySelector('canvas'), ctx=canvas.getContext('2d');
 let surface=null,lon=61,lat=32,width=0,height=0,radius=1,cx=0,cy=0,sel=0,tween=0,raf=0,targets=[];
 const origin=sphere(places[0]);
 let drift=true,running=false,elapsed=0,stamp=0,loop=0,paused=reduced.matches;
 const run=t=>{
  loop=0;
  if(!running||document.hidden||paused||document.querySelector('dialog[open]'))return;
  if(t-stamp>60){elapsed+=Math.min(.10,(t-stamp)/1000);stamp=t;paint()}
  loop=requestAnimationFrame(run);
 };
 const restart=()=>{if(!loop&&running&&!document.hidden&&!paused){stamp=performance.now();loop=requestAnimationFrame(run)}};
 new IntersectionObserver(([e])=>{running=e.isIntersecting;restart()}).observe(canvas);
 document.addEventListener('visibilitychange',restart);
 document.addEventListener('close',restart,true);
 reduced.addEventListener('change',()=>{paused=reduced.matches;restart()});
 const heading=()=>lon+(drift?9*sin(elapsed*.22):0);
 const freeze=()=>{lon=heading();drift=false;cancelAnimationFrame(tween)};
 const get3=(p,t)=>{const u=p.map((n,k)=>n*t+(1-t)*origin[k]),s=(1+.185*Math.sin(t*Math.PI))/Math.hypot(...u);return u.map(n=>n*s)};
 const paths=places.map((p,i)=> i ? Array.from({length:61},(_,k)=> get3(sphere(p),k/60)):[]);
 const grid=[];
 for(let b=-75;b<=75;b+=15)grid.push(Array.from({length:181},(_,k)=>sphere([k*2-180,b])));
 for(let a=-180;a<180;a+=15)grid.push(Array.from({length:91},(_,k)=>sphere([a,k*2-90])));
 const circle=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2)};
 function draw(){
  raf=0;if(!width||!height)return;
  ctx.clearRect(0,0,width,height);
  const h=heading();const c=cos(h*rad),s=sin(h*rad),u=cos(lat*rad),v=sin(lat*rad);
  const project=([x,y,z])=>{const h=z*c+x*s;return [cx+radius*(x*c-z*s),cy-radius*(y*u-h*v),y*v+h*u]};
  function curve(path){
   let connected=false;ctx.beginPath();
   for(const p of path){const [x,y,z]=project(p);
   if(z<0){connected=false;continue}
   if(!connected)ctx.moveTo(x,y);else ctx.lineTo(x,y);
   connected=true;
   }ctx.stroke();
  }
  ctx.save();circle(cx,cy,radius);
  ctx.shadowColor='#080a0c99';ctx.shadowBlur=26;ctx.fillStyle='#20272d';ctx.fill();ctx.shadowBlur=0;
  ctx.clip();
  if(surface){
   const image=surface(2*radius*Math.min(1.45,devicePixelRatio||1),h,lat);
   ctx.drawImage(image,cx-radius,cy-radius,2*radius,2*radius);
  }
  ctx.strokeStyle='#e7e8e91f';ctx.lineWidth=.65;grid.forEach(curve);
  ctx.restore();
  circle(cx,cy,radius);ctx.strokeStyle='#e7e8e954';ctx.lineWidth=1;ctx.stroke();
  paths.forEach((p,i)=>{if(!i)return;const highlight=i===sel||!sel;
   ctx.strokeStyle=highlight?'#f5c621':'#f1e2ae74';ctx.lineWidth=highlight?1.9:.95;
   curve(p);
   if(highlight){
    const t=(elapsed/(i===1?4.7:5.5)+i*.259)%1;
    for(let n=9;n>=0;n--){
     const f=(t-n*.009+1)%1*60,k=Math.floor(f);
     const [x,y,z]=project(p[k].map((a,j)=>a+(p[k+1][j]-a)*(f-k)));
     if(z<=0)continue;
     ctx.fillStyle=n?'rgba(255,218,101,'+(1-n*.092)+')':'#fffde6';
     if(!n){ctx.shadowColor='#ffbf2a';ctx.shadowBlur=12}
     circle(x,y,n?2-.145*n:3.1);ctx.fill();ctx.shadowBlur=0;
    }
   }
  });
  targets=[];
  places.forEach((p,i)=>{
   const [x,y,z]=project(sphere(p));if(z<=0)return;
   const hit=sel===i;
   if(hit){const pulse=elapsed*.61%1;circle(x,y,11+14*pulse);ctx.strokeStyle='rgba(255,217,98,'+(.69*(1-pulse))+')';ctx.lineWidth=1.5;ctx.stroke()}
   targets.push({x,y,i});
   circle(x,y,hit?11:7);ctx.fillStyle=hit?'#f5c62138':'#111e1de0';ctx.fill();
   ctx.lineWidth=1;ctx.strokeStyle=hit?'#fae197':'#f6c41d';ctx.stroke();
   circle(x,y,hit?5:3.3);ctx.fillStyle='#f5c621';ctx.fill();
  });
  const a=targets.find(t=>t.i===sel);
  if(a){
   ctx.font='700 15px '+(fa||lang==='ar'?'Vazirmatn,Arial':'Manrope,Arial');
   const text=places[sel][2], w=ctx.measureText(text).width+24;
   const x=bound(a.x-w/2,1,width-w-1),y=bound(a.y+(sel===3?19:-51),6,height-36);
   ctx.fillStyle='#f5c621';ctx.fillRect(x,y,w,31);
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#141414';
   ctx.fillText(text,x+w/2,y+16);
  }
 }
 function paint(){if(!raf)raf=requestAnimationFrame(draw)}
 function rotate(a,b,skip=false){
  cancelAnimationFrame(tween);
  const x=lon,y=lat,t0=performance.now(),delta=((a-x)%360+540)%360-180;
  const step=t=>{
   const f=reduced.matches||skip?1:1-Math.pow(1-bound((t-t0)/730,0,1),3);
   lon=x+delta*f;lat=y+(b-y)*f;paint();if(f<1)tween=requestAnimationFrame(step);
  };step(t0);
 }
 function choose(i,skip=false){
  sel=i;
  [...buttons.children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
  freeze();
  if(region){
   rotate(...[[62,30],[89,29],[38,34],[49,31]][sel],skip);
   return;
  }
  info.textContent=places[i][3];cta.href=links[i];cta.target='_blank';cta.rel='noopener noreferrer';
  cta.textContent=pick('اطلاعات بازار','Market details');
  rotate(...[[62,30],[38,34],[89,29],[55,21]][sel],skip);
 }
 places.forEach(([a,b,label],i)=>{
  const btn=region?buttons.children[i]:document.createElement('button');
  if(!region){btn.textContent=label;buttons.append(btn)}
  btn.onclick=()=>choose(i);
 });
 node.querySelector('.map-reset').onclick=()=>{choose(0,true);drift=true;elapsed=0;paint()};
 drag(canvas,freeze,(dx,dy)=>{lon-=dx*60/radius;lat=bound(lat+dy*60/radius,-74,74);paint()},(moved,e)=>{
  if(moved||e.type!=='pointerup')return;
  const b=canvas.getBoundingClientRect();
  const nearest=targets.map(p=>[Math.hypot(p.x-e.clientX+b.left,p.y-e.clientY+b.top),p.i]).sort((a,b)=>a[0]-b[0])[0];
  if(nearest&&nearest[0]<22)choose(nearest[1]);
 });
 canvas.addEventListener('keydown',e=>{if(e.key==='Home'){e.preventDefault();choose(0)}
  if(e.key===' '){e.preventDefault();paused=!paused;restart()}
  if(!e.key.startsWith('Arrow'))return;e.preventDefault();freeze();
  lon+=(e.key==='ArrowRight'?-8:e.key==='ArrowLeft'?8:0);lat=bound(lat+(e.key==='ArrowDown'?6:e.key==='ArrowUp'?-6:0),-74,74);paint()});
 function resize(){
  width=canvas.clientWidth;height=canvas.clientHeight;if(!width||!height)return;
  const ratio=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);
  cx=width/2;cy=height/2-3;radius=Math.min(width*.445,height*.445);paint();
 }
 new ResizeObserver(resize).observe(canvas);resize();choose(0,true);drift=true;
 fetch(new URL('./afra-land.json',import.meta.url)).then(r=>r.json()).then(data=>{surface=makeSurface(data);node.dataset.map='ready';paint()}).catch(()=>{if(region)node.querySelector('.globe-view').hidden=true;else node.remove()});
}


const markets={
 ar:['إيران','الصين','تركيا','العراق','إعادة ضبط العرض'],
 tr:['İran','Çin','Türkiye','Irak','Görünümü sıfırla'],
 zh:['伊朗','中国','土耳其','伊拉克','重置视图']
};
export function regional(node,lang){
 const group=node.querySelector('.intl-markets'),list=markets[lang];
 if(!list||group?.children.length!==4)return;
 const view=document.createElement('div');view.className='globe-view';
 view.innerHTML='<canvas class="map" role="group" tabindex="0"></canvas><button type="button" class="map-reset"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1.4 7M4 4v6h6"/></svg></button>';
 view.querySelector('canvas').setAttribute('aria-label',node.querySelector('h2').textContent);
 view.querySelector('button').setAttribute('aria-label',list[4]);
 for(const item of Array.from(group.children)){
  const btn=document.createElement('button');btn.type='button';
  btn.textContent=item.querySelector('h3').textContent;item.replaceWith(btn);
 }
 group.classList.add('trade-select');node.classList.add('regional-globe');
 group.after(view);mount(node,lang,[]);
}
