import {drag,reduced} from './stage.mjs';
// Schematic diesel piston. Dimensions in model space carry no engineering tolerances.
// All closed surfaces, ring gaps and the intersecting cross-pin bore are computed in 3D.
const pi=Math.PI,sin=Math.sin,cos=Math.cos,clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
function geometry(){
 const batches=[];
 function part(group,metal){
  const vertices=[],faces=[];
  batches.push({group,metal,vertices,faces});
  function v(x,y,z){vertices.push([x,y,z]);return vertices.length-1}
  function grid(n,m,point){
   const start=vertices.length;
   for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)v(...point(i/n,j/m,i,j));
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const a=start+i*(m+1)+j,b=a+(m+1);
    faces.push([a,b,a+1],[a+1,b,b+1]);
   }
  }
  function lathe(profile,start=0,length=2*pi,axis='y',N=100){
   grid(N,profile.length-1,(u,t,i,j)=>{
    const a=start+length*u,[r,h]=profile[j];
    return axis==='z'?[sin(a)*r,-.46+cos(a)*r,h]:[sin(a)*r,h,cos(a)*r];
   });
  }
  return {lathe,grid};
 }
 const top=part(0,0);
 top.lathe([[0,.825],[.065,.822],[.27,.791],[.394,.791],[.461,.812],[.518,.852],[.541,.896],[.547,.958],[.541,1.043],[.527,1.101],[.528,1.128],[.544,1.14],[.977,1.14],[.995,1.12],[1,1.1],[1,.892],[.997,.87],[.898,.87],[.898,.79],[.998,.79],[.998,.693],[.898,.693],[.898,.613],[.998,.613],[.998,.512],[.898,.512],[.898,.397],[.994,.397],[.994,.29],[.978,.274],[.978,.204],[.938,.168],[.79,.168],[.77,.198],[.769,.64],[.729,.706],[0,.706]]);
 const skirt=part(0,1),inside=part(0,4);
 const hole=.358,center=-.46;
 for(const [j,R] of [.979,.787].entries()){
  const b=j?inside:skirt;
  for(let side of [-1,1])for(let hi of [-1,1]){
   const vertex=(t,q)=>{
    const alpha=Math.asin(hole/R),angle=t*(pi*.5);
    const theta=(t<-.5)?-alpha+(t+.5)*(pi-2*alpha):(t>.5)?alpha+(t-.5)*(pi-2*alpha):Math.asin(hole*sin(t*pi)/R);
    const edge=hi>0?.208:-1.099;
    const r=R;
    let y0=center+hi*(Math.abs(t)>.5?0:hole*cos(t*pi));
    return [sin(theta)*r,y0+(edge-y0)*q,side*cos(theta)*r];
   };
   b.grid(84,2,(u,q)=>vertex(u*2-1,q));
  }
 }
 top.lathe([[.979,-1.099],[.968,-1.12],[.805,-1.12],[.787,-1.099]]);
 for(const side of [-1,1]){
  const sleeve=part(0,3);
  const surface=(a,R,r)=>[sin(a)*r,center+cos(a)*r,side*Math.sqrt(R*R-(sin(a)*r)**2)];
  const profile=[[.979,.358],[.953,.332],[.939,.332],[.93,.322],[.915,.322],[.91,.307],[.72,.307],[.703,.321],[.703,.385],[.78,.407],[.787,.407]];
  sleeve.grid(84,profile.length-1,(u,t,i,j)=>surface(u*2*pi,...profile[j]));
  const lip=part(0,2);
  lip.grid(84,1,(u,t)=>surface(u*2*pi,.942+t*.007,.332));
 }
 [.83,.653,.455].forEach((h,i)=>{
  const t=i===2?.049:.032;
  let p=part(1+i,2);
  p.lathe([[.905,h-t],[.905,h+t],[1.003,h+t],[1.014,h+t-.009],[1.014,h-t+.009],[1.003,h-t],[.905,h-t]],i*1.73+.45,pi*2-.033);
  if(i===2)part(3,4).lathe([[1.015,h-.017],[1.015,h+.017]],i*1.73+.45,pi*2-.033);
 });
 part(4,2).lathe([[.301,-.902],[.293,-.921],[.22,-.921],[.215,-.901],[.215,.903],[.222,.917],[.292,.917],[.301,.902],[.301,-.902]],0,pi*2,'z',80);
 part(4,4).lathe([[.214,-.895],[.214,.895]],0,pi*2,'z',80);
 return batches;
}
// A compact rasterizer supports the same mesh with or without graphics acceleration.
// Project the actual mesh with a z-buffer rather than swapping in a still.
function software(canvas,batches){
 const ctx=canvas.getContext('2d',{alpha:true});
 const palette=[[203,209,211],[120,130,137],[222,224,225],[220,178,104],[74,79,79]];
 let w=0,h=0,buf,depth;
 function resize(width,height,fine=false){
  const scale=fine?Math.min(2.15,1210/width,850/height):Math.min(1.25,560/width,410/height);
  if(w===Math.round(width*scale)&&h===Math.round(height*scale))return;
  w=canvas.width=Math.round(width*scale);h=canvas.height=Math.round(height*scale);
  if(!w||!h)return;
  buf=ctx.createImageData(w,h);depth=new Float32Array(w*h);
 }
 function draw(yaw,pitch,explode,highlight){
  if(!w||!h)return;
  const pixels=buf.data;pixels.fill(0);depth.fill(-Infinity);
  const sv=sin(yaw),cv=cos(yaw),su=sin(pitch),cu=cos(pitch);
  const moveX=sv*explode*1.05,moveY=su*cv*explode*1.10;
  const scale=Math.min(h/(3.5+explode*1.38+explode*Math.max(0,Math.abs(su*cv)-.51)*1.57),w/(3.7+explode*1.85));
  const stride=w;
  for(const B of batches){
   const {group:g,vertices,faces,metal}=B;
   const offset=g===4?2.36*explode:0, rise=(g>0&&g<4?1.27-g*.087:0)*explode;
   const vert=vertices.map(([x,y,z])=>{
    y+=rise-.36*explode;z+=offset;
    const h1=z*cv-x*sv;
    return [w/2+((x*cv+z*sv)-moveX)*scale,h*.48-(y*cu-h1*su+moveY)*scale,h1*cu+y*su];
   });
   const base=highlight===0&&g===0||highlight===1&&g>0&&g<4||highlight===2&&g===4?[239,174,40]:palette[metal];
   for(let f=0;f<faces.length;f++){
    const I=faces[f],a=vert[I[0]],b=vert[I[1]],c=vert[I[2]];
    const bx=b[0]-a[0],by=b[1]-a[1],bz=(b[2]-a[2])*scale,cx=c[0]-a[0],cy=c[1]-a[1],cz=(c[2]-a[2])*scale;
    const det=bx*cy-cx*by;
    if(Math.abs(det)<.01)continue;
    const left=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),right=Math.min(w-1,Math.ceil(Math.max(a[0],b[0],c[0])));
    const top=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),bottom=Math.min(h-1,Math.ceil(Math.max(a[1],b[1],c[1])));
    let nx=by*cz-bz*cy,ny=bz*cx-bx*cz;
    const mag=Math.hypot(nx,ny,det)*Math.sign(det);
    nx/=mag;ny/=mag;
    const nz=det/mag,rx=nx*nz*2,ry=ny*nz*2,rz=nz*nz*2-1;
    const spec=(a,b,c,p)=>Math.pow(Math.max(0,rx*a+ry*b+rz*c),p);
    const flash=spec(-.746,-.33,.58,9)*.81+spec(.94,.09,-.327,11)*.72+spec(.477,-.83,-.28,7)*.34+spec(.22,.6,.77,15)*.37;
    const t=.405-.27*ny+.15*nz+.085*nx+.115*rx+.073*cos(rx*10)+flash;
    const r=t*base[0],green=t*base[1],blue=t*base[2];
    for(let j=top;j<=bottom;j++){
     let u=((left+.5-a[0])*cy-(j+.5-a[1])*cx)/det,v=((j+.5-a[1])*bx-(left+.5-a[0])*by)/det;
     for(let i=left;i<=right;i++,u+=cy/det,v-=by/det){
      if(u<-.00001||v<-.00001||u+v>1.00001)continue;
      let k=j*stride+i,z=a[2]+(u*bz+v*cz)/scale;
      if(z<=depth[k])continue;
      depth[k]=z;k*=4;pixels[k]=r;pixels[k+1]=green;pixels[k+2]=blue;pixels[k+3]=255;
     }
    }
   }
  }
  ctx.putImageData(buf,0,0);
 }
 return {resize,draw};
}
export async function mount(bay,lang){
 const el=bay.querySelector('.model-grab'),batches=geometry();
 const canvas=document.createElement('canvas');
 el.append(canvas);canvas.setAttribute('aria-hidden','true');
 const engine=software(canvas,batches);
 let yaw=-.66,pitch=.38,explode=0,focus=-1,anim=0,scheduled=0,goal=0;
 let sharpen;
 const draw=()=>{
  scheduled=0;
  if(!el.clientWidth||!el.clientHeight)return;
  engine.resize(el.clientWidth,el.clientHeight,false);engine.draw(yaw,pitch,explode,focus);
  clearTimeout(sharpen);
  sharpen=setTimeout(()=>{
   if(!el.clientWidth||!el.clientHeight)return;
   engine.resize(el.clientWidth,el.clientHeight,true);engine.draw(yaw,pitch,explode,focus);
  },140)
 };
 const paint=()=>{if(!scheduled)scheduled=requestAnimationFrame(draw)};
 const resize=paint;
 const fa=lang==='fa';
 const parts=fa?['بدنه','رینگ‌ها','گژن‌پین']:['Body','Rings','Wrist pin'];
 const descriptions=fa?['تاج پیستون در معرض فشار گازهای احتراق قرار می‌گیرد.','رینگ‌ها به آب‌بندی محفظهٔ احتراق و کنترل روغن کمک می‌کنند.','گژن‌پین، پیستون را به شاتون متصل می‌کند.']:['The piston crown is exposed to combustion pressure.','The rings help seal the combustion chamber and control oil.','The wrist pin connects the piston to the connecting rod.'];
 const info=document.createElement('div');info.className='part-key';info.hidden=true;
 info.innerHTML=parts.map((n,i)=>'<button data-tag="'+i+'" aria-pressed="false">'+n+'</button>').join('')+'<p aria-live="polite"></p>';
 bay.querySelector('.part-ctrl').after(info);
 function tag(i){
  focus=i;
  [...info.querySelectorAll('button')].forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
  info.querySelector('p').textContent=focus<0?(fa?'برای آشنایی با هر جزء، نام آن را انتخاب کنید.':'Select a component to see its function.'):descriptions[focus];paint()
 }
 [...info.querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>tag(focus===i?-1:i));
 const buttons=[...bay.querySelectorAll('[data-part]')];
 function open(value,reset){
  cancelAnimationFrame(anim);
  const t0=performance.now(),from=explode,sy=yaw,sp=pitch;
  goal=value;info.hidden=!goal;tag(-1);buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===value)));
  const targetYaw=goal?-.99:-.66;
  const shortest=((targetYaw-sy)%(pi*2)+pi*3)%(pi*2)-pi;
  function step(now){
   const p=reduced.matches?1:clamp((now-t0)/(reset?400:780),0,1);
   const v=p*p*(3-2*p);
   yaw=sy+shortest*v;pitch=sp+((value?.22:.38)-sp)*v;explode=from+(value-from)*v;
   paint();if(p<1)anim=requestAnimationFrame(step);
  }
  step(t0)
 }
 buttons.forEach((b,i)=>b.onclick=()=>open(i,false));
 bay.querySelector('.model-reset').onclick=()=>open(goal,true);
 function stop(){cancelAnimationFrame(anim);explode=goal;paint()}
 drag(el,stop,(x,y)=>{yaw+=x*.013;pitch=clamp(pitch+y*.009,-1.22,1.22);paint()});
 el.addEventListener('keydown',e=>{if(e.key==='Home')open(goal,true);
 if(!e.key.startsWith('Arrow'))return;e.preventDefault();stop();
 yaw+=e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0;
 pitch=clamp(pitch+(e.key==='ArrowDown'?.14:e.key==='ArrowUp'?-.14:0),-1.22,1.22);paint()});
 bay.dataset.renderer='mesh';bay.classList.add('live');
 new ResizeObserver(resize).observe(el);resize();
}

