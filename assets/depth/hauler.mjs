// Original illustration of a rigid-frame mining haul truck. Coordinates are visual proportions,
// not specifications for a particular make. X points toward the radiator and Y is up.
const {sin,cos,hypot,PI}=Math,turn=2*PI;
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,n)=>a.map(v=>v*n);
const unit=a=>mul(a,1/(hypot(...a)||1));
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const red=0xae2e15, yellow=0xf5a10a, bright=0xffb721, pale=0xffc239, ochre=0xc07508, bronze=0x875018;
const frame=0x292d30, shadow=0x13181b, rail=0x262c30, black=0x141719, rubber=0x2a2929, tread=0x393635;
const steel=0x737b80, polished=0xb3bab8, chrome=0xd6e0e1, glass=0x29506a, light=0xfff4cd, amber=0xff7213;
const tire=1,metal=2,windowpane=3,lamp=4,paint=5,mesh=6;

export function kit(lite=false){
 const coords=[],faces=[],normals=[],materials=[];
 const v=p=>{coords.push(...p);return coords.length/3-1};
 function triangle(a,b,c,color,finish=0){
  faces.push(a,b,c);materials.push(color,finish);
 }
 function quad(a,b,c,d,color,finish){
  triangle(a,b,c,color,finish);triangle(a,c,d,color,finish);
 }
 function prism(a,b,col,finish=0,end=col){
  const n=a.length,s=a.map(v),t=b.map(v);
  for(let i=1;i<n-1;i++){
   triangle(s[0],s[i],s[i+1],end,finish);triangle(t[0],t[i+1],t[i],end,finish);
  }
  for(let i=0;i<n;i++){
   const j=(i+1)%n;quad(s[i],s[j],t[j],t[i],col,finish);
  }
 }
 // XY outlines, extruded across the width of the truck.
 function slab(shape,z,d,col,finish=0,end=col){
  const edge=k=>shape.map(([x,y])=>[x,y,z+d*k*.5]);
  prism(edge(-1),edge(1),col,finish,end);
 }
 function box(x,y,z,w,h,d,col,finish=0,tilt=0){
  const p=w*.5,q=h*.5,c=cos(tilt),s=sin(tilt);
  // Folded sheet edges catch narrow highlights. Keep fasteners and the thinnest parts simple.
  if(!lite && Math.min(w,h,d)>.125 && Math.max(w,h,d)>.68 && (finish===5||finish===2||finish===0)){
   const r=Math.min(w*.116,h*.116,d*.12,finish===5?.076:.043);
   function loop(t,k){
    const l=p-t,m=q-t,e=r-t*.62;
    return [[-l+e,-m],[l-e,-m],[l,-m+e],[l,m-e],[l-e,m],[-l+e,m],[-l,m-e],[-l,-m+e]]
     .map(([u,b])=>v([x+c*u-s*b,y+s*u+c*b,z+k]));
   }
   const z1=d/2;
   let a=loop(r,-z1);
   for(let j=1;j<7;j++)triangle(a[0],a[j],a[j+1],col,finish);
   for(const [t,k] of [[0,-z1+r],[0,z1-r],[r,z1]]){
    const b=loop(t,k);
    for(let i=0;i<8;i++){const j=(i+1)%8;quad(a[i],a[j],b[j],b[i],col,finish)}
    a=b;
   }
   for(let j=1;j<7;j++)triangle(a[0],a[j+1],a[j],col,finish);
   return;
  }
  slab([[-p,-q],[p,-q],[p,q],[-p,q]].map(([u,b])=>[x+c*u-s*b,y+s*u+c*b]),z,d,col,finish);
 }
 function round(a,b,r,col,finish=0,N=10,r2=r){
  const dir=unit(sub(b,a)),right=unit(cross(dir,Math.abs(dir[1])<.9?[0,1,0]:[1,0,0])),up=cross(dir,right);
  if(lite)N=N>16?Math.ceil(N*.63):Math.min(5,N);
  const x=[],y=[];
  for(let j=0;j<N;j++){
   const f=turn*j/N,q=add(mul(right,cos(f)),mul(up,sin(f)));
   x.push(v(add(a,mul(q,r))));y.push(v(add(b,mul(q,r2))));
  }
  for(let i=0;i<N;i++){
   const j=(i+1)%N;quad(x[i],y[i],y[j],x[j],col,finish);
   if(i>0&&i<N-1){triangle(x[0],x[i],x[j],col,finish);triangle(y[0],y[j],y[i],col,finish)}
  }
 }
 const zc=(x,y,z,d,r,col,f=0,n=12)=>round([x,y,z-d/2],[x,y,z+d/2],r,col,f,n);
 const xc=(x,y,z,w,r,col,f=0,n=12)=>round([x-w/2,y,z],[x+w/2,y,z],r,col,f,n);
 const yc=(x,y,z,h,r,col,f=0,n=12)=>round([x,y-h/2,z],[x,y+h/2,z],r,col,f,n);
 function bar(a,b,width,height,col,finish=0){
  const dx=b[0]-a[0],dy=b[1]-a[1];
  box((a[0]+b[0])/2,(a[1]+b[1])/2,a[2],hypot(dx,dy),height,width,col,finish,Math.atan2(dy,dx));
 }
 function pipe(points,r=.032,col=rail,f=metal){
  for(let i=1;i<points.length;i++)round(points[i-1],points[i],r,col,f,7);
 }
 // Group transforms use original vertices at each step. Child groups precede their parents.
 const parts=[];
 function joint(){
  const p=coords.length,f=faces.length;
  return transform=>parts.push({p,f,end:coords.length,last:faces.length,transform});
 }
 function pack(options={}){
  const pos=new Float32Array(coords);
  for(let f=0;f<faces.length;f+=3){
   const point=i=>coords.slice(i*3,i*3+3),a=point(faces[f]);
   normals.push(...unit(cross(sub(point(faces[f+1]),a),sub(point(faces[f+2]),a))));
  }
  const ns=new Float32Array(normals),shape={positions:pos,faces:new Uint32Array(faces),normals:ns,materials:new Uint32Array(materials),...options};
  if(parts.length){
   const base=pos.slice(),initial=ns.slice();
   shape.animate=time=>{
    pos.set(base);ns.set(initial);
    for(const {p,f,end,last,transform} of parts){
     const [a=0,x=0,y=0,dx=0,dy=0]=transform(time),c=cos(a),s=sin(a);
     for(let i=p;i<end;i+=3){
      const u=pos[i]-x,v=pos[i+1]-y;
      pos[i]=x+dx+u*c-v*s;pos[i+1]=y+dy+u*s+v*c;
     }
     if(a)for(let i=f;i<last;i+=3){const u=ns[i],v=ns[i+1];ns[i]=u*c-v*s;ns[i+1]=u*s+v*c}
    }
   };
  }
  return shape;
 }
 return {v,quad,prism,slab,box,round,zc,xc,yc,bar,pipe,joint,pack};
}

export function hauler(lite=false){
 const {v,quad,prism,slab,box,round,zc,xc,yc,bar,pipe,pack}=kit(lite);
 function ribbedWheel(cx,cz,side,outer,back){
  const y=1.985,half=back?.645:.705;
  const N=lite?28:52;
  const ring=(r,k)=>Array.from({length:N},(_,i)=>v([cx+r*cos(turn*i/N),y+r*sin(turn*i/N),cz+side*k]));
  let last;
  function band(r,k,c,f=tire){
   const next=ring(r,k);
   if(last)for(let i=0;i<N;i++){
    const j=(i+1)%N;quad(last[i],last[j],next[j],next[i],c,f);
   }
   last=next;
  }
  band(1.05,-half,rubber);band(1.55,-half,rubber);band(1.79,-half+.08,rubber);
  band(1.91,-half+.24,tread);band(1.91,half-.23,black);
  band(1.79,half-.06,rubber);band(1.65,half,0x353434);band(1.52,half+.025,0x403e3b);
  if(outer&&!lite){
   band(1.47,half+.032,rubber);band(1.45,half+.041,0x514c45);
   band(1.43,half+.029,rubber);band(1.23,half+.035,0x383633);
  }
  band(1.1,half,0x333333);band(1.055,half-.055,black);
  band(1.03,half-.033,bronze,paint);band(1.0,half-.016,bright,paint);
  band(.955,half-.019,pale,paint);band(.93,half-.10,yellow,paint);
  band(.86,half-.32,ochre,paint);band(.78,half-.36,bronze,paint);
  // Individual angled tread blocks wrap over the shoulder and meet at the centre.
  const count=lite?23:35,parts=lite||!outer?1:2;
  for(let j=0;j<count;j++)for(let m=0;m<parts;m++){
   const a=j*turn/count,flip=m===0?1:-1;
   const treadEnd=(k,s)=>{
    const dx=cos(k),dy=sin(k),R=1.915;
    const t=(r,u)=>[cx+r*dx-u*dy,y+r*dy+u*dx,cz+s];
    return [t(1.77,-.137),t(R+.08,-.105),t(R+.08,.113),t(1.77,.148)];
   };
   const offset=(j%2?-.022:.022);
   const inner=treadEnd(a+offset,parts===1?-half+.08:flip*.008),edge=treadEnd(a+.067,flip*(half-.04));
   prism(inner,edge,(j%3===0?0x373432:0x403c37),tire,tread);
  }
  zc(cx,y,cz,.75,.9,ochre,paint,26);
  if(!outer)return;
  const front=cz+side*half;
  const hub=(off,d,r,col,f=paint,n=24)=>zc(cx,y,front+side*off,d,r,col,f,n);
  hub(-.316,.105,.755,ochre);hub(-.268,.065,.69,bright);
  hub(-.227,.065,.56,bronze);hub(-.145,.17,.50,yellow);
  hub(-.018,.092,.433,bright);hub(.044,.045,.385,ochre);hub(.08,.071,.32,yellow);hub(.122,.032,.22,bright);
  for(let j=0;j<(lite?10:16);j++){
   const a=turn*j/(lite?10:16),dx=cos(a),dy=sin(a);
   zc(cx+dx*.626,y+dy*.626,front-side*.196,.082,.054,steel,metal,6);
   if(!lite&&j%2===0)zc(cx+dx*.375,y+dy*.375,front+side*.063,.078,.042,frame,metal,6);
  }
 }
 // Structural frame, belly guard, axles and paired rear wheels.
 box(.18,1.81,0,10.64,.86,2.64,shadow);
 box(1.1,2.88,0,9.3,1.53,3.8,frame);
 for(const x of [-3.76,3.65]){
  zc(x,2,0,6.65,.43,frame,metal,18);
  zc(x,2,0,1.88,.839,rail,metal,16);
  for(const s of [-1,1]){
   yc(x+.21,2.92,1.7*s,1.93,.32,polished,metal);
   yc(x+.21,3.55,1.7*s,1.05,.48,ochre,paint);
   ribbedWheel(x,(x>0?3.16:3.26)*s,s,true,x<0);
   if(x<0)ribbedWheel(x,1.855*s,s,false,true);
  }
 }
 for(const s of [-1,1]){
  const z=s*1.24;
  box(0,1.96,z,10.97,.78,.36,ochre,paint);
  box(-.8,3.8,z,9.15,.42,.33,yellow,paint);
  // Hoist nested cylinders and pins.
  round([-.94,1.67,s*2],[1.55,4.35,s*2],.235,polished,metal);
  round([-.94,1.67,s*2],[.62,3.36,s*2],.312,ochre,paint);
  zc(-.94,1.72,s*2,.83,.3,steel,metal);
  // Fuel tank, oil reservoir and service boxes in the wheelbase.
  box(-.03,2.59,s*2.83,2.85,1.82,1.19,ochre,paint);
  box(-.16,2.63,s*3.2,2.28,1.67,.66,yellow,paint);
  for(const x of [-.928,.62]){
   box(x,2.63,s*3.203,.123,1.735,.735,bronze,metal);
   box(x,2.63,s*3.583,.10,1.64,.022,0x544736);
  }
  box(-.22,1.666,s*3.031,2.49,.18,1.06,bronze);
  yc(-.52,3.544,s*3.14,.134,.193,black,metal);
  box(1.37,2.95,s*2.94,.39,1.19,1.22,frame);
  for(let j=0;j<4;j++)box(1.44,2.34+.297*j,s*3.54,.48,.065,.32,steel,metal);
  box(-5.71,2.97,s*2.53,.1,2.12,2.58,black,tire,-.12);
  box(1.605,3.17,s*3.14,.12,2.1,1.65,shadow,tire,.12);
 }
 // The recessed dump body wraps around the visible, open interior.
 const floor=[[-7.55,5.75],[-4.92,4.07],[.87,4.07],[2.67,7.51],[2.29,7.49],[.572,4.48],[-4.84,4.48],[-7.53,6.1]];
 const floorTop=[[-7.53,6.10],[-4.84,4.48],[.572,4.48],[2.29,7.49]];
 const floorLow=[[-7.55,5.75],[-4.92,4.07],[.87,4.07],[2.67,7.51]];
 for(let i=0;i<3;i++){
  slab([floorTop[i],floorTop[i+1],floorLow[i+1],floorLow[i]],0,7.78,bronze,paint);
  bar([...floorTop[i],0],[...floorTop[i+1],0],7.6,.042,0x64574a,metal);
 }
 const sides=[[-7.49,5.9],[-6.85,6.93],[1.57,7.28],[2.45,7.58],[.87,4.185],[-4.87,4.185]];
 const edgeLow=[[-7.59,5.88],[-4.92,4.11],[.88,4.11],[2.69,7.48]];
 for(const sign of [-1,1]){
  slab(sides,sign*3.79,.24,ochre,paint,yellow);
  slab(sides,sign*3.643,.05,bronze,paint,0x8e642d);
  const onSide=(x,y,l=4.013)=>[x,y,sign*l];
  for(let i=0;i<3;i++)bar(onSide(...edgeLow[i]),onSide(...edgeLow[i+1]),.5,.30,bright,paint);
  bar(onSide(-7.49,5.86),onSide(-6.86,6.95),.54,.34,yellow,paint);
  bar(onSide(-6.93,6.796),onSide(1.92,7.18),.58,.446,bright,paint);
  bar(onSide(-6.86,7.032),onSide(1.94,7.404),.592,.055,pale,paint);
  for(let i=0;i<5;i++){
   const x=-5.74+i*1.414,low=i===0?4.725:4.21,top=x+.79;
   bar(onSide(x,low,3.99),onSide(top,7+.043*top,3.99),.365,.355,bright,paint);
   bar(onSide(x+.212,low+.02,3.929),onSide(top+.214,6.97+.043*top,3.929),.064,.126,ochre,paint);
   if(i%2===0)bar(onSide(top-.16,7.02+.043*top,4.311),onSide(top+.22,7.04+.043*top,4.311),.022,.083,chrome,metal);
  }
  for(const x of [-4.18,-2.61,-1.04,.42])box(x,4.011,sign*2.74,.252,.24,2.59,ochre,paint);
 }
 for(const z of [-3.36,-2.24,-1.12,0,1.12,2.24,3.36]){
  bar([-7.41,5.80,z],[-4.855,4.074,z],.18,.18,ochre,paint);
  if(!lite)box(-2.01,4.51,z,5.5,.026,.057,0x7d6a53);
 }
 box(-7.485,5.922,0,.33,.31,7.99,yellow,paint,-.08);
 box(-7.653,5.966,0,.022,.087,7.7,pale,paint);
 box(-5.46,3.63,0,.43,.54,4.26,ochre,paint);
 for(const s of [-1,1]){
  zc(-4.946,3.99,1.79*s,.71,.32,bronze,metal);
  zc(-4.946,3.99,2.17*s,.16,.246,polished,metal);
  box(-5.708,3.638,s*1.47,.15,.41,1.12,frame);
  for(const dz of [1.18,1.53,1.82])xc(-5.793,3.647,s*dz,.121,.121,dz===1.82?amber:red,lamp);
  for(let i=0;i<4;i++)box(-7.68,5.942,(.52+i*.941)*s,.032,.099,.472,i%2?0xf24116:0xfff6d1,paint);
 }
 box(-5.57,1.61,0,.824,.22,1.321,ochre,paint);
 xc(-5.99,1.65,0,.15,.159,steel,metal);
 // Service panels, weld flanges and hydraulic supply lines.
 for(const s of [-1,1]){
  const z=s*4.324;
  for(let i=0;i<11;i++){
   const x=-6.54+i*.781;
   zc(x,6.943+.043*x,z,.042,.034,0x775120,metal,6);
  }
  for(const x of [-4.26,-1.44,.012]){
   box(x,5.595,s*3.925,.57,.194,.036,0x3e3730,paint);
   box(x-.128,5.59,s*3.955,.26,.13,.017,0xceb178,paint);
  }
  for(let j=0;j<3;j++){
   const y=3.735+.096*j;
   pipe([[-2.3,y-.27,2.43*s],[-.857,y,3.126*s],[.77,y,3.129*s],[1.84,y+.276,2.726*s]],.042,black);
  }
  for(const y of [2.002,3.231])for(const x of [-1.124,.924])zc(x,y,s*3.54,.12,.064,steel,metal,6);
  for(const x of [-5.14,-4.72,-4.3])box(x,6.278,s*3.92,.17,.13,.029,0xe3dbc1,paint);
  for(const x of [-3.76,3.65]){
   const y=1.985,side=(x>0?3.16+.705:3.26+.645)*s;
   for(let j=0;j<36;j++){
    const a=turn*j/36;
    box(x+1.285*cos(a),y+1.285*sin(a),side+s*.056,.158,.044,.026,0x4a4640,tire,a);
   }
   for(let j=0;j<9;j++){
    const a=turn*j/9;
    zc(x+.756*cos(a),y+.756*sin(a),side-s*.231,.095,.052,0x3a3430,metal,7);
   }
  }
 }
 // Engine and service deck.
 box(4.24,3.54,0,4.76,1.622,4.09,ochre,paint);
 box(4.26,4.355,0,4.886,.305,8.48,yellow,paint);
 box(4.28,4.538,0,4.8,.077,8.442,frame,metal);
 for(const s of [-1,1]){
  const z=s*3.09;
  slab([[4.72,4.325],[5.53,3.55],[6.68,3.55],[6.68,4.325]],z,1.92,yellow,paint,bright);
  bar([1.764,4.136,s*3.436],[2.144,4.33,s*3.436],1.613,.188,bright,paint);
  box(6.736,3.923,z,.226,.575,1.43,shadow);
  for(const dz of [-.326,.326]){
   for(const h of [-.086,0,.086])box(6.977,3.93+h,z+dz,.032,.019,.212,0x746e61,metal);
   box(6.857,3.93,z+dz,.052,.412,.544,steel,metal);
   xc(6.896,3.93,z+dz,.075,.19,black,metal,12);
   xc(6.944,3.93,z+dz,.03,.148,light,lamp,14);
  }
  box(5.961,3.917,s*4.097,.43,.144,.048,amber,lamp);
  for(let n=0;n<3;n++)box(3.49+n*.657,4.38,s*4.248,.32,.115,.032,chrome,metal);
 }
 // Dark, recessed radiator with stacked fins and a deep yellow surround.
 box(6.426,2.95,0,.532,2.973,4.68,yellow,paint);
 box(6.726,2.944,0,.157,2.84,4.208,black,mesh);
 for(const z of [-2.197,2.197])box(6.817,2.94,z,.205,3.183,.207,bright,paint);
 for(let j=0;j<=4;j++)box(6.836,1.661+j*.637,0,.095,.058,4.221,frame,metal);
 if(!lite)for(let k=-15;k<=15;k++)box(6.818,2.935,.132*k,.027,2.684,.018,0x444749,metal);
 for(const s of [-1,1]){
  for(let i=0;i<7;i++)xc(6.924,1.633+i*.446,s*2.206,.054,.041,steel,metal,6);

  for(const z of [1.32,2.13,3.03,4.04])xc(7.041,7.435,z*s,.041,.045,0x846134,metal,6);
 }
 box(6.80,4.419,0,.23,.186,4.61,yellow,paint);
 // Bumper, steel tow points and recessed fog lights.
 box(6.84,1.41,0,.946,.425,5.888,ochre,paint);
 box(7.21,1.487,0,.337,.376,5.92,yellow,paint);
 box(6.935,1.714,0,.734,.079,5.87,steel,metal);
 for(const s of [-1,1]){
  box(7.392,1.468,2.498*s,.088,.282,.61,frame);
  for(const c of [-.123,.123])box(7.442,1.468,2.498*s+c,.025,.146,.172,light,lamp);
  box(7.389,1.496,1.171*s,.248,.356,.41,bright,paint);
  xc(7.52,1.494,1.171*s,.043,.095,shadow);
  for(const z of [1.777,2.728])xc(7.414,1.572,z*s,.088,.057,steel,metal,6);
 }
 // Front access staircase, side ladder and handrails.
 for(let j=0;j<12;j++){
  const y=1.858+j*.233,z=1.58-j*.267;
  box(7.061,y,z,.585,.06,.36,steel,metal);
  box(7.374,y+.012,z,.04,.055,.348,j%2?bright:yellow,paint);
 }
 for(const x of [6.902,7.372]){
  const a=[x,1.711,1.86],b=[x,4.55,-1.47];
  round(a,b,.088,yellow,paint,6);
  pipe([[x,2.67,1.86],[x,5.513,-1.494],[x,5.513,-2.14]],.04);
  for(let i=0;i<5;i++){
   const y=1.752+i*.681,z=1.81-i*.80;
   yc(x,y+.448,z,.962,.038,rail,metal,7);
  }
 }
 for(const z of [-2.473,-1.897])yc(7.05,3.279,z,4.284,.041,rail,metal,7);
 for(let i=0;i<12;i++)zc(7.05,1.53+.258*i,-2.185,.626,.037,yellow,paint,7);
 for(const z of [2.26,2.81])yc(7.015,1.081,z,1.542,.033,rail,metal,6);
 for(let i=0;i<4;i++)zc(7.02,.434+.25*i,2.54,.566,.028,steel,metal,6);
 pipe([[7.385,1.752,2.91],[7.385,2.676,2.91],[7.385,2.676,1.87]],.041);
 zc(7.385,2.19,2.42,.952,.036,rail,metal,7);
 // Air filters, manifold, exhaust stack, intake head and fire extinguishers.
 for(const z of [.276,1.14,1.986]){
  yc(5.503,5.116,z,1.121,.373,yellow,paint,16);
  yc(5.503,5.704,z,.162,.378,steel,metal,16);
  yc(5.503,5.812,z,.071,.312,frame,mesh,16);
  for(const h of [4.85,5.351])yc(5.503,h,z,.089,.389,frame,metal,16);
 }
 for(const [x,z,r] of [[3.09,2.783,.636],[3.283,.751,.402],[2.848,-2.245,.34]]){
  yc(x,5.34,z,1.62,r,frame,metal,22);
  yc(x,6.17,z,.62,r*.76,steel,metal,20);
  yc(x,6.566,z,.29,r*.91,shadow,mesh,20);
  yc(x,6.748,z,.106,r,polished,metal,20);
  for(const y of [4.783,5.74,6.03])yc(x,y,z,.071,r+.017,0x9d9585,metal,20);
 }
 for(let i=0;i<2;i++){
  const z=2.65+i*.368;
  yc(5.031,4.98,z,.819,.151,red,paint);
  yc(5.031,5.422,z,.111,.084,polished,metal);
  yc(5.031,5.04,z,.161,.154,0xe5e2cd);
 }
 // Cab with angled glass, safety pillars, wiper, door, sun visor and wing mirrors.
 const front=[[3.69,4.57],[5.946,4.57],[5.653,6.76],[3.84,6.76]];
 slab(front,-2.173,2.829,shadow,metal);
 for(const [a,b] of [[-3.432,-2.338],[-2.265,-.889]]){
  const pa=([x,y])=>[[x,y,a],[x,y,b]];
  const u=pa([5.936,5.07]),w=pa([5.728,6.569]);
  prism([u[0],u[1],w[1],w[0]], [u[0],u[1],w[1],w[0]].map(p=>add(p,[.035,0,0])),glass,windowpane);
 }
 for(const z of [-3.61,-.74]){
  slab([[4.667,5.185],[5.744,5.185],[5.55,6.597],[4.667,6.597]],z,.054,glass,windowpane);
  slab([[3.933,5.185],[4.554,5.185],[4.554,6.597],[4.025,6.597]],z,.054,glass,windowpane);
  box(4.984,4.84,z,1.709,.45,.05,ochre,paint);
  box(4.367,4.889,z+(z<-1?-.036:.036),.281,.061,.061,frame);
  bar([5.88,5.09,z],[5.666,6.62,z],.085,.102,steel,metal);
 }
 box(4.727,6.792,-2.178,2.117,.18,3.04,rail,metal);
 box(4.762,6.924,-2.178,2.223,.102,3.081,bright,paint);
 box(5.958,4.762,-2.173,.073,.29,2.82,yellow,paint);
 pipe([[6,5.054,-2.902],[5.831,6.27,-1.938]],.029,frame);
 pipe([[5.913,5.709,-2.659],[5.804,6.45,-1.671]],.021,rail);
 for(const s of [-1,1]){
  const z=s*4.58;
  pipe([[6.253,4.574,s*3.975],[6.45,5.95,z],[6.27,6.14,z],[5.41,6.14,z]],.046);
  box(5.41,5.854,z,.161,.819,.387,shadow);
  box(5.316,5.854,z,.036,.703,.327,polished,metal);
  for(let i=0;i<6;i++)yc(1.995+i*.896,5.059,s*4.112,1.079,.034,rail,metal,7);
  const a=s===1?-.78:-2.44;
  for(let i=0;i<=(s>0?5:2);i++)yc(6.50,5.066,s*(4.112-i*(s>0?.928:.826)),1.08,.037,rail,metal,7);
  for(const h of [5.068,5.584])pipe([[1.923,h,s*4.112],[6.483,h,s*4.112],[6.52,h,a]],.039);
 }
 // Deep leading lip and ribs of the canopy over the cab.
 slab([[1.723,7.052],[2.096,7.69],[6.86,7.555],[6.87,7.224]],0,8.64,yellow,paint,bright);
 for(const s of [-1,1]){
  for(let k=0;k<4;k++){
   const z=s*(.47+k*1.059);
   bar([2.191,7.706,z],[6.746,7.573,z],.114,.105,ochre,paint);
  }
  for(let i=0;i<3;i++){
   const z=s*(1.71+i*.825);
   box(6.231,7.635,z,.633,.118,.089,bronze,metal);
  }
  box(7.051,7.388,s*3.455,.066,.162,.452,0xeeece8,paint);
 }
 box(6.899,7.389,0,.239,.36,8.707,bright,paint);
 box(6.902,7.575,0,.265,.035,8.731,pale,paint);
 for(const z of [-3.742,-2.559,-1.279,0,1.279,2.559,3.742]){
  bar([2.218,7.146,z],[6.792,7.14,z],.147,.152,ochre,paint);
  box(7.025,7.389,z,.021,.325,.043,ochre);
 }
 return pack({fit:[14.2,9.3],pitch:.171,yaw:.84});
}
