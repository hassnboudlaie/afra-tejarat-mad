// Run with Node and FFmpeg. Each surface samples a sphere of light directions.
// Store only diffuse visibility, keeping reflections and direct sunlight dynamic.
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {equipment} from '../assets/depth/equipment.mjs';
import {hauler} from '../assets/depth/hauler.mjs';
import {density,mapping} from '../assets/depth/finish.mjs';
const output=fileURLToPath(new URL('../assets/depth/light/',import.meta.url));
fs.mkdirSync(output,{recursive:true});
const {max,min,sin,cos,sqrt,abs,floor,ceil}=Math;
const N=1024,views=52;
function bake(id){
 const mesh=id==='truck'?hauler():equipment(id);
 const {positions:p,faces:f,normals:n,materials:m}=mesh;
 const charts=[];
 const {w,h}=mapping(mesh,id,(...chart)=>charts.push(chart));
 const size=w*h,front=new Float32Array(size),back=new Float32Array(size),sum=new Float32Array(f.length/3);
 const screen=new Float32Array(p.length),depth=new Float32Array(N*N);
 const sites=new Float32Array(size*2);
 for(const [a,b,c,x,y,q,at] of charts){
  for(let j=0;j<=y;j++)for(let i=0;i<=x;i++){
   let v=y?j/y:.13,u=x?i/x-q*v:.33;
   u=min(1-v,max(0,u));
   const k=(at+j*w+i)*2;
   sites[k]=u*.991+.003;sites[k+1]=v*.991+.003;
  }
 }
 for(let r=0;r<views;r++){
  const theta=2.39996323*r,Y=(r+.5)*2/views-1,H=sqrt(1-Y*Y),C=cos(theta),S=sin(theta),X=C*H,Z=S*H;
  depth.fill(-Infinity);
  for(let i=0;i<p.length;i+=3){
   const x=p[i],y=p[i+1]-3.9,z=p[i+2];
   screen[i]=N*(.5+(S*x-C*z)/22);
   screen[i+1]=N*(.5+(H*y-Y*(C*x+S*z))/22);
   screen[i+2]=X*x+Y*y+Z*z;
  }
  for(let i=0;i<f.length;i+=3){
   const ia=f[i]*3,ib=f[i+1]*3,ic=f[i+2]*3,ax=screen[ia],ay=screen[ia+1],az=screen[ia+2];
   const bx=screen[ib]-ax,by=screen[ib+1]-ay,cx=screen[ic]-ax,cy=screen[ic+1]-ay;
   const det=bx*cy-cx*by;
   if(abs(det)<.01)continue;
   const L=max(0,ceil(ax+min(0,bx,cx))),R=min(N-1,floor(ax+max(0,bx,cx)));
   const T=max(0,ceil(ay+min(0,by,cy))),B=min(N-1,floor(ay+max(0,by,cy)));
   const du=cy/det,dv=-by/det,bz=screen[ib+2]-az,cz=screen[ic+2]-az;
   for(let j=T;j<=B;j++){
    let u=((L-ax)*cy-(j-ay)*cx)/det,v=(-(L-ax)*by+(j-ay)*bx)/det;
    for(let k=j*N+L,end=j*N+R;k<=end;k++,u+=du,v+=dv){
     if(u<0||v<0||u+v>1)continue;
     const z=az+bz*u+cz*v;if(z>depth[k])depth[k]=z;
    }
   }
  }
  for(let ci=0;ci<charts.length;ci++){
   const [a,b,c,x,y,,at]=charts[ci],i=a-a%3;
   const dot=X*n[i]+Y*n[i+1]+Z*n[i+2];
   if(abs(dot)<.11)continue;
   const weight=abs(dot)*(.79+.21*Y);
   sum[ci]+=.5*abs(dot);
   const mask=dot>=0?front:back;
   const ia=f[a]*3,ib=f[b]*3,ic=f[c]*3,ax=screen[ia]+.5,ay=screen[ia+1]+.5,az=screen[ia+2];
   const bx=screen[ib]+.5-ax,by=screen[ib+1]+.5-ay,cx=screen[ic]+.5-ax,cy=screen[ic+1]+.5-ay;
   const bz=screen[ib+2]-az,cz=screen[ic+2]-az,bias=.017/abs(dot)+.007;
   for(let j=0;j<=y;j++)for(let k=at+j*w,end=k+x;k<=end;k++){
    const u=sites[2*k],v=sites[2*k+1];
    const px=(ax+bx*u+cx*v)|0,py=(ay+by*u+cy*v)|0;
    const d=depth[px+py*N]-(az+bz*u+cz*v);
    if(d<=bias)mask[k]+=weight;
   }
  }
 }
 const image=Buffer.alloc(size);
 const blend=(a,b,t)=>a+(b-a)*t;
 function hash(a,b){
  const k=Math.imul(a,438289)+Math.imul(b,1566083941);
  const x=Math.imul(k^(k>>>13),1471631345);return ((x^(x>>>16))>>>0)/4294967296;
 }
 function noise(x,y){
  const a=floor(x),b=floor(y),u=x-a,v=y-b;
  return blend(blend(hash(a,b),hash(a+1,b),u),blend(hash(a,b+1),hash(a+1,b+1),u),v)-.5;
 }
 for(let ci=0;ci<charts.length;ci++){
  const [a,b,c,x,y,,at]=charts[ci],ia=f[a]*3,ib=f[b]*3,ic=f[c]*3,i=a-a%3,mat=m[(i/3)*2+1];
  for(let j=0;j<=y;j++)for(let k=at+j*w,end=k+x;k<=end;k++){
   const u=sites[k*2],v=sites[k*2+1];
   const px=p[ia]*(1-u-v)+p[ib]*u+p[ic]*v;
   const py=p[ia+1]*(1-u-v)+p[ib+1]*u+p[ic+1]*v;
   const pz=p[ia+2]*(1-u-v)+p[ib+2]*u+p[ic+2]*v;
   const t=px+pz*1.295+py*.119,s=py+pz*.437;
   const streak=noise(t*13,py*1.3+.49),stain=noise(t*2.7,s*3.1),chip=noise(t*22,s*19);
   const weather=mat===3?.04:mat===1?.26:mat===2?.18:.215;
   const wear=(streak*.65+stain+chip*.82+noise(t*.97,s*1.6)*.46)*weather;
   const visible=min(1,max(front[k],back[k])/(sum[ci]||1));
   const ao=(.35+.68*sqrt(visible))*(.75+.25*min(1,max(0,py*.62)));
   image[k]=min(255,max(0,round(244*ao*(1+wear))));
  }
 }
 const out=output+id+'.webp';
 const render=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','gray','-s',w+'x'+h,'-i','pipe:0','-frames:v','1','-c:v','libwebp','-quality','80','-compression_level','5',out],{input:image});
 if(render.status!==0)throw Error(String(render.stderr));
 console.log(id,w,h,fs.statSync(out).size);
}
const {round}=Math;
const names=process.argv.slice(2);
for(const id of names.length?names:Object.keys(density))bake(id);
