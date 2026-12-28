// Per-face atlas in the rest pose. These coordinates stay attached to moving parts.
export const density={truck:14,rig:19,excavator:18,tipper:17,rail:16,cargo:14,piston:19,gears:17,pipes:17,drums:14,valve:21,bricks:12};
export function mapping(mesh,id,visit){
 const {faces:f,positions:p}=mesh,scale=density[id];
 const w=1024,uv=new Float32Array(f.length*2),charts=[];
 const length=(a,b)=>{const u=f[a]*3,v=f[b]*3;return Math.sqrt((p[u]-p[v])**2+(p[u+1]-p[v+1])**2+(p[u+2]-p[v+2])**2)};
 const grid=x=>Math.round(x*scale*1000)/1000;
 let maxH=0;
 for(let i=0;i<f.length;i+=3){
  const d=[length(i,i+1),length(i+1,i+2),length(i+2,i)].map(grid);
  const a=d.indexOf(Math.max(...d)),b=(a+1)%3,c=(a+2)%3,L=d[a]||.01;
  const h0=(L*L+d[c]**2-d[b]**2)/(2*L);
  const H=Math.sqrt(Math.max(0,d[c]**2-h0*h0));
  const minor=H<.54||L<2;
  const x=minor?Math.min(16,Math.floor(L*.5)):Math.ceil(L),y=minor?0:Math.ceil(H);
  const height=y+1;
  maxH=Math.max(maxH,height);
  (charts[height]??=[]).push([i+a,i+b,i+c,x,y,Math.max(0,Math.min(1,h0/L))]);
 }
 let left=0,top=0,row=0;
 for(let height=maxH;height>0;height--){
  if(!charts[height])continue;
  for(const [a,b,c,x,y,q] of charts[height]){
   if(left+x>=w){top+=row;row=left=0}
   const x0=left+.5,y0=top+.5;
   uv[2*a]=x0;uv[2*a+1]=y0;
   uv[2*b]=x0+x;uv[2*b+1]=y0;
   uv[2*c]=x0+x*q;uv[2*c+1]=y0+y;
   if(visit)visit(a,b,c,x,y,q,top*w+left,w);
   left+=x+1;row=Math.max(row,height);
  }
 }
 const h=(top+row+3)&~3;
 return {w,h,uv};
}
