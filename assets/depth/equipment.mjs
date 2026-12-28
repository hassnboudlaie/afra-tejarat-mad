// The shapes are visual product families. Real products are linked separately.
import {kit} from './hauler.mjs?v=5';
const {sin,cos,hypot,PI,atan2}=Math,turn=PI*2,S=[-1,1];
const gold=0xf5a815,light=0xffc237,lip=0xcb7609,shadow=0x14191c,graphite=0x282f32,steel=0x707c80,
 silver=0xadb9be,chrome=0xc4d2d7,coal=0x393e40,grey=0x515557,glass=0x275674,cream=0xeee9d9,
 red=0xc63623,fire=0xfc6b16,orange=0xe5500c,brake=0xf23a21,lamp=0xffefb5,blue=0x1c5574,marine=0x183341,green=0x297266;
const tire=1,metal=2,pane=3,bulb=4,paint=5,mesh=6;
const polar=(x,y,r,a,z)=>[x+r*cos(a),y+r*sin(a),z];
const angle=(a,b)=>atan2(b[1]-a[1],b[0]-a[0]);
const rotate=(p,a,t)=>[a[0]+cos(t)*(p[0]-a[0])-sin(t)*(p[1]-a[1]),a[1]+sin(t)*(p[0]-a[0])+cos(t)*(p[1]-a[1])];
export function equipment(id,lite=false){
 const {prism,box,slab,bar,pipe,round,xc,yc,zc,joint,pack}=kit(lite);
 const circle=(n,fn)=>Array.from({length:n},(_,i)=>fn(i*turn/n,i));
 const bolts=(x,y,z,r,n=8,col=chrome,radius=.042)=>circle(n,a=>zc(...polar(x,y,r,a,z),.065,radius,col,metal,6));
 function vents(x,y,z,w,h,n=7){
  box(x,y,z,w,h,.04,shadow,mesh);
  for(let i=1;i<n;i++)box(x,y+h*(i/n-.5),z,w,.037,.083,grey,metal);
 }
 function rail(x1,x2,y,z,h,n=5,col=light){
  for(let i=0;i<=n;i++)yc(x1+(x2-x1)*i/n,y+h/2,z,h,.028,col,paint,6);
  for(const a of [.48,1])xc((x1+x2)/2,y+h*a,z,Math.abs(x1-x2),.026,col,paint,6);
 }
 function stairs(x,y,z,h,n){
  for(const s of S)yc(x,y+h/2,z+s*.34,h,.04,graphite,metal);
  for(let i=0;i<=n;i++)zc(x,y+h*i/n,z,.77,.038,silver,metal);
 }
 function ram(a,b,r=.13,tone=gold,ratio=.57){
  const u=t=>a.map((v,i)=>v+(b[i]-v)*t);
  round(a,b,r*.63,chrome,metal,16);
  round(a,u(ratio),r,tone,paint,16);round(u(ratio-.046),u(ratio+.02),r*1.14,graphite,metal,16);
  for(const p of [a,b])zc(...p,2.7*r,r*1.13,grey,metal);
 }
 // Track shoes wrap around two drive sprockets. Return rollers sit behind a recessed guide.
 function crawlers(cx,half,span,width,lift=0){
  const y=lift+.77;
  for(const sign of S){
   const z=sign*span,outer=z+sign*width*.5;
   box(cx,y,z,half*2,1.42,width*.9,graphite,tire);
   for(const side of S){
    const x=cx+half*side;
    zc(x,y,z,width*.95,.715,graphite,tire,24);
    zc(x,y,outer,.085,.625,grey,metal,24);
    zc(x,y,outer+sign*.055,.08,.51,side===1?coal:lip,metal,22);
    zc(x,y,outer+sign*.13,.09,.282,side===1?steel:light,metal,18);
    zc(x,y,outer+sign*.18,.05,.164,graphite,metal,15);
    bolts(x,y,outer+sign*.117,.4,lite?6:10);
    for(let i=-4;i<=4;i++){
     const a=i*PI/9,xx=x+side*.735*cos(a),yy=y+.735*sin(a);
     box(xx,yy,z,.088,.25,width,grey,metal,side*a);
     box(x+side*.787*cos(a),y+.787*sin(a),z,.047,.07,width+.05,steel,metal,side*a);
    }
   }
   const n=Math.round(half*6.5);
   for(const side of S)for(let i=0;i<n;i++){
    const x=cx-half+2*half*(i+.5)/n;
    box(x,y+side*.735,z,2*half/n-.02,.088,width,grey,metal);
    box(x,y+side*.79,z,.067,.042,width+.04,steel,metal);
   }
   const nWheel=Math.floor((2*half-1.1)/.7);
   for(let j=0;j<nWheel;j++){
    const x=cx+(2*half-1.84)*(j/(nWheel-1)-.5);
    zc(x,y-.32,outer,.082,.313,grey,metal);
    zc(x,y-.32,outer+sign*.07,.12,.19,shadow,metal);
    zc(x,y-.32,outer+sign*.14,.06,.085,silver,metal,8);
   }
   slab([[cx-half+.57,y+.05],[cx-half+.87,y+.48],[cx+half-.8,y+.48],[cx+half-.59,y+.04]],outer,.28,grey,metal,coal);
   box(cx,y+.34,outer+.155*sign,half*1.45,.07,.07,steel,metal);
  }
  box(cx,y+.33,0,3.74,.81,span*1.95,graphite,metal);
  yc(cx,y+.87,0,.51,1.62,coal,metal,32);yc(cx,y+1.06,0,.15,1.59,lip,paint,32);
 }
 function cab(x,y,z,w,h,d){
  const f=x+w/2,b=x-w/2;
  const outline=[[b,y],[f,y],[f,y+.72],[f-.29,y+h-.23],[f-.51,y+h],[b+.17,y+h],[b,y+h-.21]];
  slab(outline,z,d,graphite,metal);
  box(x-.2,y+h+.02,z,w-.19,.143,d+.13,gold,paint);
  box(x,y+.24,z,w+.05,.45,d+.05,gold,paint);
  for(const side of S){
   const zz=z+side*(d/2+.011);
   slab([[b+.13,y+.75],[f-.165,y+.75],[f-.41,y+h-.33],[f-.56,y+h-.135],[b+.14,y+h-.135]],zz,.027,glass,pane);
   box(b+.61,y+h*.59,zz,.07,h-.59,.074,graphite,metal);
   box(b+.44,y+.96,zz+.05*side,.29,.05,.057,chrome,metal);
   pipe([[f-.35,y+h-.12,zz],[f+.16,y+h+.135,zz+.26*side],[f+.31,y+h-.245,zz+.34*side]],.034,graphite);
   box(f+.32,y+h-.382,zz+.34*side,.12,.35,.19,shadow);
   box(f+.24,y+h-.382,zz+.34*side,.033,.31,.16,silver,metal);
  }
  slab([[f+.026,y+.8],[f-.248,y+h-.27],[f-.3,y+h-.27],[f-.036,y+.8]],z,d-.23,glass,pane);
  for(const s of S){
   const level=z+s*(d*.5+.054);
   const p=[[b+.124,y+.731,level],[f-.129,y+.731,level],[f-.409,y+h-.301,level],[f-.574,y+h-.151,level],[b+.151,y+h-.151,level],[b+.124,y+.731,level]];
   pipe(p,.026,shadow);
   box(b+.152,y+h*.568,level,.052,h*.746,.042,grey,metal);
   pipe([[b+.299,y+.656,level],[b+.299,y+h-.371,level]],.049,graphite);
   box(b+.382,y+.553,level,.57,.091,.11,coal);
   for(let j=0;j<3;j++)box(b+.41+j*.31,y+h+.073,level,.2,.073,.086,cream,metal);
   box(f-.387,y+.894,level,.148,.085,.033,graphite,metal);
   for(const k of [.54,.68,.82])box(b+w*k,y+.397,level,.239,.045,.02,graphite,metal);
   for(let i=0;i<4;i++)zc(b+w*(.16+.22*i),y+.113,level,.037,.039,steel,metal,6);
  }
  box(b-.01,y+h*.59,z,.05,h*.51,d*.78,glass,pane);
  pipe([[f+.07,y+.85,z-.34],[f-.08,y+h-.65,z+.06]],.022,graphite);
  for(const s of S)box(f-.27,y+h-.13,z+s*d*.31,.31,.14,.27,lamp,bulb);
  yc(x-.72,y+h+.18,z,.19,.136,fire,bulb);yc(x-.72,y+h+.09,z,.065,.16,shadow);
 }
 function engine(x,y,z,w,h,d){
  box(x,y,z,w,h,d,gold,paint);box(x,y-h/2+.08,z,w+.04,.2,d+.04,lip,paint);
  for(const s of S){
   const a=z+s*(d/2+.028);
   vents(x-w*.245,y+.08,a,w*.28,h*.57,8);
   for(let i=1;i<4;i++)box(x+.5*w*i/4-.1,y,a,.026,h*.92,.038,lip);
   box(x+w*.07,y+.07,a+s*.026,.109,.26,.056,shadow);
   box(x+w*.18,y+.07,a+s*.026,.051,.23,.069,silver,metal);
   box(x-.05*w,y-h*.39,a,w*.875,.12,.055,graphite,metal);
  }
  for(const s of S){
   const f=z+s*(d/2+.065);
   for(let i=0;i<4;i++){
    const u=x+w*(i*.172-.063);
    box(u,y,f,.023,h*.83,.028,coal,metal);
    for(const dy of [-.3,.33])box(u+.035,y+dy*h,f+.019*s,.073,.105,.043,grey,metal);
    if(i>0)box(u-.086,y+.005,f+.02*s,.091,.143,.045,shadow,metal);
   }
   for(let j=0;j<2;j++){
    box(x-.38*w+.28*j,y-h*.292,f,.22,.094,.035,cream,paint);
    box(x-.33*w+.28*j,y-h*.29,f+.025*s,.07,.07,.018,coal);
   }
   box(x+.188*w,y+h*.273,f,.474,.143,.021,graphite,metal);
   box(x+.094*w,y+h*.274,f+s*.02,.189,.102,.018,silver,metal);
   for(let j=0;j<7;j++)zc(x+w*(j/7-.42),y-h*.429,f,.077,.037,steel,metal,6);
  }
  for(const s of S)for(let k=0;k<8;k++)box(x+.135*w,y+h*.5+.09,z+s*(.1+k*.115),w*.235,.053,.04,shadow,metal);
  box(x-w/2-.022,y,z,.082,h*.63,d*.71,shadow,mesh);
  for(let j=-3;j<=3;j++)box(x-w/2-.093,y+h*.071*j,z,.09,.047,d*.71,grey,metal);
  const a=x-w*.27,b=y+h/2;
  yc(a,b+.44,z,.88,.173,graphite,metal);yc(a,b+.52,z,.29,.225,steel,metal);
  pipe([[a,b+.78,z],[a,b+1.12,z],[a-.32,b+1.25,z]],.124,graphite);
  box(x+w*.153,b+.049,z,w*.32,.085,d*.51,light,paint);
 }
 // Hydraulic sleeve and polished piston rotate about their own pins.
 function actuator(a,b,end,r=.126){
  const u=t=>a.map((v,i)=>v+(b[i]-v)*t),sleeve=joint();
  const azimuth=t=>angle(a,end(t))-angle(a,b);
  round(a,u(.58),r,gold,paint,16);round(u(.52),u(.57),r*1.14,graphite,metal,12);
  zc(...a,2.7*r,r*1.16,coal,metal);
  sleeve(t=>[azimuth(t),...a.slice(0,2)]);
  const rod=joint();
  round(u(.28),b,.66*r,chrome,metal,16);zc(...b,2.7*r,r*1.1,grey,metal);
  rod(t=>{const e=end(t);return [azimuth(t),b[0],b[1],e[0]-b[0],e[1]-b[1]]});
 }
 if(id==='rig'){
  crawlers(-1.64,2.7,1.58,1.03);
  box(-1.66,2.08,0,7.15,.42,4.52,graphite,metal);
  engine(-3.58,3.21,0,3.88,1.91,4.26);
  cab(-.3,2.31,1.16,2.42,2.89,1.85);
  box(-.48,2.75,-1.34,2.09,1.15,1.63,light,paint);
  box(-.33,3.56,-1.42,1.71,.41,1.23,coal,metal);
  rail(-5.3,-1.89,4.18,-1.86,.68);stairs(1.386,.85,1.55,1.48,4);
  for(const s of S){
   const z=s*.44;
   bar([-.84,2.58,z],[3.92,1.61,z],.41,.577,graphite,metal);
   ram([.27,2.33,z],[3.91,5.08,z],.145);
   zc(.27,2.33,z,.57,.247,coal,metal);
   pipe([[-1.42,3.29,z],[.67,2.41,z],[3.38,1.67,z],[4.2,1.57,z]],.086,shadow);
   box(4.05,4.96,z,.54,8.85,.196,gold,paint);
   box(4.19,4.96,z+s*.108,.17,8.82,.081,grey,metal);
   for(let j=0;j<10;j++)zc(3.92,1.03+j*.905,z+s*.107,.075,.051,steel,metal,6);
  }
  for(let j=0;j<14;j++)box(3.86,.94+j*.607,0,.19,.15,.87,coal,metal);
  yc(4.425,4.65,.313,8.26,.072,chrome,metal);yc(4.425,4.65,-.313,8.26,.072,chrome,metal);
  box(4.01,9.34,0,.92,.21,1.2,coal,metal);
  zc(3.99,9.425,0,1.24,.318,graphite,metal,18);
  for(const s of S)zc(3.99,9.425,.64*s,.08,.17,gold,paint);
  box(4.36,.63,0,1.62,.359,1.44,grey,metal);box(3.58,1.58,0,.79,1.13,1.36,grey,metal);
  yc(4.899,3.61,0,6.82,.092,chrome,metal,14);
  yc(4.899,.31,0,.32,.244,steel,metal,18);yc(4.899,.13,0,.178,.317,graphite,metal);
  for(const s of S){
   box(4.85,1.11,.423*s,1.05,.403,.48,light,paint);
   yc(4.88,1.21,.445*s,.58,.11,graphite,metal);
   pipe([[4.3,9.16,.19*s],[4.823,9.07,.19*s],[4.96,8.76,.19*s],[4.96,5.92,.19*s]],.055,coal);
   const p=[[.62,2.76,s*.68],[1.76,3.81,s*.74],[2.24,5.06,s*.89],[2.36,7.3,s*.93],[2.52,7.97,s*.88],[2.92,8.36,s*.8],[3.28,8.45,s*.74],[3.93,8.27,s*.59]];
   pipe(p,.102,shadow);pipe(p.map(([x,y,z])=>[x-.13,y+.27,z]),.071,coal);
  }
  for(const s of S){
   const z=.633*s;
   pipe([[.111,3.52,z],[1.79,4.367,z],[2.127,6.784,z],[2.325,7.996,z],[2.859,8.605,z],[3.366,8.769,z],[3.873,8.276,z]],.059,graphite);
   for(let j=0;j<9;j++)box(4.038,1.038+j*.877,z,.207,.158,.062,j%2?graphite:steel,metal);
   for(let j=0;j<3;j++)yc(2.216+.3*j,2.86,z,2.248,.092,grey,metal,10);
  }
  const drill=joint();
  box(4.557,6.405,0,.604,2.02,1.445,graphite,metal);
  yc(4.899,6.34,0,1.79,.366,light,paint,20);
  yc(4.899,6.956,0,.32,.414,lip,paint,16);
  yc(4.899,7.403,0,.58,.32,graphite,metal);
  yc(4.899,5.5,0,.52,.33,coal,metal);
  for(const s of S){
   box(4.398,6.394,.763*s,.783,1.426,.176,light,paint);
   for(const y of [5.87,6.88])zc(4.383,y,.871*s,.05,.083,graphite,metal);
   pipe([[4.61,5.71,s*.5],[5.3,5.73,s*.5],[5.56,6.19,s*.5],[5.56,7.02,s*.5],[5.18,7.39,s*.34]],.075,shadow);
  }
  drill(t=>[0,0,0,0,.95*sin(t*1.36)]);
  return pack({fit:[9.6,10],foot:[-1.6,4.78,2.42],pitch:.132,yaw:.61});
 }
 if(id==='excavator'){
  crawlers(-3.18,3.07,1.66,1.11);
  box(-3.36,2.12,0,8.53,.435,5.18,graphite,metal);
  engine(-5.44,3.45,0,4.65,2.33,4.93);
  box(-6.77,3.81,0,1.98,1.59,5.041,light,paint);
  box(-7.74,2.87,0,.269,1.22,4.969,lip,paint);
  cab(-1.406,2.32,1.65,2.86,2.955,1.966);
  box(-1.29,3.12,-1.51,3.62,1.66,2.058,gold,paint);
  vents(-1.23,3.06,-2.577,2.82,1.16);
  rail(-7.36,-3.35,4.65,-2.15,.76,5,graphite);rail(-7.36,-4.29,4.65,2.15,.76,4,graphite);
  stairs(.49,.85,1.722,1.51,4);
  const pivot=[6.63,7.39],motion=t=>.185*sin(t*.99+.28);
  slab([[-1.84,2.75],[-.51,2.45],[1.65,6.43],[2.16,8.24],[1.28,8.36],[.22,7.42]],0,1.23,gold,paint);
  slab([[.67,7.18],[1.28,8.36],[2.13,8.56],[6.68,7.893],[6.68,6.88],[2.01,6.68]],0,1.151,light,paint);
  for(const s of S){
   const z=.777*s;
   pipe([[6.197,8.084,z],[6.677,8.17,z],[7.263,7.621,z],[7.348,6.657,z]],.05,graphite);
   pipe([[6.137,8.223,z],[6.692,8.323,z],[7.428,7.726,z],[7.566,6.716,z]],.037,coal);
   bar([.232,5.423,z],[1.077,7.727,z],.117,.181,steel,metal);
   for(const ix of [-.77,1.004,6.628]){
    const iy=ix<0?3.215:ix<2?6.58:7.39;
    for(let j=0;j<6;j++)zc(...polar(ix,iy,.212,j*PI/3,s*1.034),.058,.039,graphite,metal,6);
   }
   ram([-.356,2.66,z],[.814,6.562,z],.176);
   pipe([[-1.8,3.67,z],[-.18,7.65,z],[.923,8.59,z],[1.78,8.77,z],[6.13,8.058,z]],.051,graphite);
   pipe([[.23,7.76,z],[1.18,8.925,z],[2.22,8.967,z],[5.97,8.25,z]],.044,coal);
   for(const [x,y] of [pivot,[.82,6.55],[-.76,3.238]]){
    zc(x,y,z,.42,.25,lip,paint);zc(x,y,z+s*.24,.075,.166,steel,metal);
   }
   for(let k=0;k<4;k++)box(2.07+k*1.16,8.74-.135*k,z,.111,.42,.15,steel,metal,.018);
  }
  for(const s of S){
   const z=.622*s;
   pipe([[-.921,3.505,z],[1.067,7.714,z],[1.98,7.974,z],[5.738,7.61,z]],.039,lip);
   for(let j=0;j<2;j++)pipe([[-.43+.195*j,3.579,z],[.882+.188*j,6.146,z],[1.101+.184*j,6.559,z]],.028,grey);
   for(let j=0;j<5;j++)zc(2.266+j*.878,7.891-j*.086,z,.044,.032,grey,metal,6);
   box(4.229,7.579,z,.914,.212,.025,0xd18c28,paint,-.095);
   box(4.024,7.594,z+s*.007,.48,.126,.055,graphite,paint,-.095);
  }
  actuator([1.62,8.84,0],[6.97,8.55,0],t=>rotate([6.97,8.55],pivot,motion(t)),.183);
  box(1.651,8.62,0,.58,.596,.534,gold,paint);
  const stick=joint(),hinge=[7.964,1.883],curl=t=>.287*sin(.99*t-1);
  slab([[6.27,7.46],[6.63,8.777],[7.42,8.676],[7.6,6.58],[8.29,1.94],[7.613,1.73],[6.44,6.122]],0,.956,gold,paint,light);
  zc(...pivot,0,1.64,.327,graphite,metal,18);
  ram([7.544,6.816,0],[8.705,2.858,0],.156);
  for(const s of S){
   bar([7.718,3.762,.601*s],[8.705,2.86,.601*s],.207,.184,graphite,metal);
   actuator([8.705,2.86,.61*s],[8.479,1.79,.61*s],t=>rotate([8.479,1.79],hinge,curl(t)),.112);
   pipe([[6.21,7.589,.531*s],[6.55,6.11,.531*s],[7.04,3.591,.531*s]],.045,graphite);
  }
  const bucket=joint();
  const blade=[[6.048,.413],[7.626,.182],[8.031,.235],[8.431,.388],[8.795,.69],[8.931,1.124],[8.981,1.426],[8.81,1.819],[8.511,2.022],[7.779,2.181],[7.314,1.178]];
  for(const s of S){
   slab(blade,1.384*s,.154,grey,metal,coal);
   zc(...hinge,s*1.45,.134,.219,silver,metal);
   box(7.936,1.377,.648*s,.795,1.57,.177,graphite,metal);
  }
  for(let i=0;i<blade.length-2;i++){
   bar([...blade[i],0],[...blade[i+1],0],2.804,.134,grey,metal);
   for(const z of [-1.12,-.56,0,.56,1.12])bar([...blade[i],z],[...blade[i+1],z],.138,.228,steel,metal);
  }
  for(const s of S){
   const z=s*1.479;
   pipe(blade.slice(0,9).map(([x,y])=>[x,y,z]),.048,steel);
   zc(...hinge,s*1.512,.048,.155,coal,metal,12);
   zc(...hinge,s*1.55,.063,.089,grey,metal,6);
   bar([6.382,.492,z],[7.382,1.197,z],.081,.144,steel,metal);
   for(let j=0;j<4;j++)zc(6.553+j*.317,.511+j*.206,s*1.537,.066,.059,coal,metal,6);
  }
  for(let i=0;i<6;i++)box(5.961,.433,-1.296+i*.52,.639,.216,.18,steel,metal,.12);
  bucket(t=>[curl(t),...hinge]);stick(t=>[motion(t),...pivot]);
  return pack({fit:[13.1,10.05],foot:[-3.18,5,2.52],pitch:.161,yaw:.63});
 }
 if(id==='tipper'){
  // Bonneted road tipper, twin rear axles, tipping pivot and telescopic hoist.
  const hub=(x,z,s)=>{
   zc(x,1.103,z,.793,1.051,shadow,tire,34);
   circle(lite?15:24,(a)=>box(...polar(x,1.103,1.041,a,z),.128,.179,.812,coal,tire,a));
   const b=z+s*.395;
   for(const [offset,w,r,col] of [[.018,.085,.785,graphite],[.063,.054,.662,silver],[.118,.082,.571,grey],[.159,.062,.38,red],[.21,.097,.182,steel]])zc(x,1.103,b+offset*s,w,r,col,metal,22);
   bolts(x,1.103,b+.2*s,.297,8,silver,.051);
  };
  box(-.25,1.58,0,13.89,.59,2.218,graphite,metal);
  for(const s of S){
   for(const x of [-4.939,-2.523,4.804]){
    hub(x,s*1.917,s);if(x<0)zc(x,1.1,s*1.165,.777,1.048,graphite,tire,24);
   }
   box(-3.601,2.287,s*1.912,5.213,.147,1.16,coal,metal);
   box(-6.109,1.621,s*1.955,.118,1.523,1.043,graphite,tire);
   box(-.41,1.527,s*1.537,2.069,1.045,1.108,steel,metal);
   for(const x of [-1,.19])box(x,1.527,s*1.537,.138,1.068,1.154,coal,metal);
   box(2.426,1.27,s*1.601,1.749,.324,1.292,graphite,metal);
   box(2.426,1.466,s*1.775,1.77,.091,1.283,silver,metal);
   box(2.426,1.945,s*1.845,1.77,.088,1.014,silver,metal);
   slab([[3.119,2.566],[3.823,2.604],[4.3,2.286],[5.431,2.278],[6.084,1.482],[6.76,1.475],[6.71,2.652],[6.12,2.948],[3.269,2.96]],s*1.738,1.549,fire,paint);
   for(let j=0;j<10;j++){
    const a=PI*(j+.5)/10;
    box(...polar(4.804,1.103,1.278,a,s*1.888),.195,.438,1.168,orange,paint,a);
   }
  }
  box(2.362,2.886,0,2.618,1.764,4.331,fire,paint);
  slab([[1.154,3.664],[3.731,3.664],[3.497,5.132],[3.215,5.398],[1.359,5.398],[1.154,5.167]],0,4.207,shadow,metal);
  slab([[3.76,3.813],[3.514,5.115],[3.452,5.115],[3.661,3.813]],0,3.98,glass,pane);
  box(2.326,5.323,0,2.633,.239,4.387,orange,paint);box(2.32,5.474,0,2.367,.091,4.042,fire,paint);
  for(const s of S){
   const z=s*2.121;
   slab([[1.316,3.779],[3.484,3.779],[3.279,5.105],[1.316,5.105]],z,.039,glass,pane);
   box(2.864,4.426,z,.098,1.48,.087,graphite,metal);
   box(1.746,3.498,z+s*.082,.502,.087,.134,silver,metal);
   box(3.488,2.735,z,.055,1.874,.136,orange,paint);
   pipe([[3.39,4.963,z],[3.726,4.976,s*2.612],[3.726,4.049,s*2.612],[3.582,3.885,z]],.038,graphite);
   box(3.687,4.439,2.635*s,.185,.673,.337,graphite,metal);
   pipe([[3.811,3.798,1.52*s],[3.66,4.399,.31*s]],.026,shadow);
   yc(.789,3.427,s*1.998,4.37,.169,steel,metal);
   yc(.789,5.255,s*1.998,1.345,.127,coal,metal);
  }
  slab([[3.407,1.522],[6.94,1.522],[6.94,2.998],[6.7,3.27],[3.525,3.725]],0,3.216,fire,paint);
  // Raised, tapered bonnet with rounded shoulders and a recessed grille.
  const contour=(x,h,d)=>[[x,h-.29,-d],[x,h-.13,-d+.044],[x,h-.052,-d+.18],[x,h,-d+.36],[x,h+.044,0],[x,h,d-.36],[x,h-.052,d-.18],[x,h-.13,d-.044],[x,h-.29,d]];
  const sections=[contour(3.55,3.763,1.718),contour(6.483,3.391,1.606),contour(6.866,3.288,1.554),contour(6.971,3.136,1.475)];
  for(let j=1;j<sections.length;j++)prism(sections[j-1],sections[j],fire,paint);
  for(const z of [-1.401,1.401])pipe([[3.579,3.757,z],[6.473,3.386,z],[6.833,3.271,z]],.022,orange);
  for(const s of S){
   box(6.211,1.103,s*2.424,.127,.685,.129,coal);
   box(2.282,2.351,s*2.191,2.034,.073,.047,graphite,metal);
   box(1.335,3.117,s*2.192,.048,1.157,.041,graphite,metal);
   pipe([[1.297,3.792,s*2.189],[1.297,5.156,s*2.183],[3.328,5.156,s*2.183],[3.548,3.78,s*2.183]],.048,orange);
   box(3.481,5.199,s*1.285,.73,.106,2.551,graphite,metal,.027);
   for(let i=0;i<10;i++)box(3.744+i*.199,3.019,s*1.627,.038,.168,.026,shadow,mesh,.061);
   box(6.94,1.686,s*1.43,.471,.406,.141,graphite,metal);
   xc(6.761,2.723,2.171*s,.371,.097,orange,bulb);
  }
  box(6.946,2.37,0,.053,1.243,2.831,shadow,mesh);
  for(let i=0;i<=22;i++)box(6.988,2.358,-1.329+i*.12,.063,1.142,.021,grey,metal);
  box(7.332,1.267,0,.057,.313,1.06,0xcca656,paint);
  for(const s of S)box(7.342,1.291,s*1.04,.061,.266,.532,coal,metal);
  for(let i=0;i<8;i++)box(6.988,1.824+.153*i,0,.065,.037,2.83,steel,metal);
  box(6.942,1.267,0,.669,.557,5.032,graphite,metal);
  for(const s of S){
   for(const x of [3.934,4.529,5.126]){
    box(x,3.177,s*1.613,.329,.037,.035,lip,paint);
    box(x,2.993,s*1.613,.346,.023,.039,shadow);
   }
   box(2.52,3.216,2.181*s,.437,.116,.061,coal,metal);
   box(2.551,3.237,2.22*s,.312,.034,.049,silver,metal);
   for(let i=0;i<5;i++)box(3.691,3.696,s*(.291+i*.37),.055,.084,.162,graphite,metal);
   box(6.519,2.103,1.977*s,.852,1.172,1.029,fire,paint);
   xc(6.989,2.164,1.969*s,.176,.354,silver,metal,20);xc(7.074,2.164,1.969*s,.112,.279,graphite,metal,20);
   xc(7.141,2.164,1.969*s,.041,.224,0xddd4bb,bulb,20);
   for(let j=-2;j<=2;j++)box(7.173,2.164,1.969*s+j*.068,.027,.297,.019,grey,metal);
   for(let j=-2;j<=2;j++)box(6.437+j*.181,2.732,1.968*s,.189,.127,.982,orange,paint,-j*.12);
   
   box(7.294,1.297,1.983*s,.039,.219,.31,fire,bulb);
   for(let j=0;j<4;j++)box(3.993+.159*j,3.163,1.622*s,.066,.329,.051,graphite,mesh,.197);
   for(let j=0;j<2;j++)box(4.102,.714+j*.338,1.88*s,.759,.093,.667,grey,metal);
   box(-7.247,1.599,1.477*s,.307,.371,.929,shadow);box(-7.419,1.599,1.477*s,.054,.274,.689,brake,bulb);
  }
  for(const s of S){
   for(const x of [-4.939,-2.523,4.804]){
    zc(x,1.103,s*2.338,.047,.861,coal,tire,40);
    for(let i=0;i<10;i++)zc(...polar(x,1.103,.506,i*PI*.2,s*2.481),.055,.084,shadow,metal,8);
   }
   for(let j=0;j<3;j++)box(-3.611+j*.396,2.363,s*2.464,.251,.078,.045,cream,paint);
  }
  const rear=[-6.64,2.53],up=t=>.208+.197*sin(t*.79),bed=joint();
  box(-3.21,2.647,0,7.929,.351,4.818,orange,paint);
  for(const s of S){
   slab([[-7.168,2.64],[.693,2.64],[.816,5.418],[-6.872,5.418]],s*2.255,.208,orange,paint,fire);
   for(let i=0;i<6;i++)box(-6.851+1.463*i,4.03,s*2.419,.204,2.8,.26,orange,paint,-.04);
   for(const y of [2.78,5.391])box(-3.186,y,s*2.392,8.118,.231,.361,fire,paint);
   zc(-6.82,5.212,2.47*s,.44,.167,steel,metal);
  }
  box(-6.998,4.053,0,.218,2.79,4.48,orange,paint,-.108);
  box(.604,4.165,0,.254,3.144,4.66,fire,paint);
  box(1.643,5.78,0,2.398,.178,4.804,fire,paint);
  for(let i=-2;i<=2;i++)box(-7.133,4.061,i*.939,.252,2.661,.202,fire,paint,-.108);
  bed(t=>[up(t),...rear]);
  actuator([.041,2.043,0],[.724,5.231,0],t=>rotate([.724,5.231],rear,up(t)),.269);
  return pack({fit:[13.3,8.43],foot:[-.29,7.1,2.52],pitch:.158,yaw:.869});
 }
 if(id==='rail'){
  // Diesel locomotive with independent bogies, steps and handrails.
  const navy=0x143959,teal=0x286888;
  for(const s of S){
   for(const h of [.027,.189])box(0,h,1.185*s,17.119,.09,.207,steel,metal);
   box(0,.122,1.185*s,17.072,.162,.098,grey,metal);
   box(0,1.185,s*1.255,4.881,1.169,.59,graphite,metal);
   for(const x of [-5.059,5.041]){
    box(x,1.489,0,4.404,.563,2.969,coal,metal);
    for(const k of [-1.479,0,1.479]){
     zc(x+k,.898,s*1.201,.477,.686,grey,metal,24);
     zc(x+k,.898,s*1.473,.11,.547,shadow,metal,24);
     zc(x+k,.898,s*1.565,.291,.211,steel,metal);
     for(const side of S)box(x+k+.393*side,1.271,s*1.631,.208,.58,.21,graphite,metal);
    }
    box(x,1.094,s*1.651,4.036,.218,.221,grey,metal);
    for(const k of [-1.4,1.4])box(x+k,1.305,s*1.662,.46,.54,.24,coal,metal);
   }
  }
  box(0,1.928,0,15.954,.447,3.871,navy,paint);
  box(0,2.145,0,16.019,.131,3.958,light,paint);
  box(-1.854,3.391,0,10.464,2.426,2.899,teal,paint);
  box(-2.187,4.607,0,9.964,.2,3.044,navy,paint);
  for(const x of [-5.784,-3.596,-1.408,.78]){
   yc(x,4.767,0,.196,.932,steel,metal,24);yc(x,4.884,0,.056,.78,graphite,mesh,24);
   for(let j=-3;j<=3;j++)box(x+j*.18,4.925,0,.052,.04,1.48,grey,metal);
  }
  slab([[3.276,2.207],[6.013,2.207],[5.762,4.947],[5.268,5.376],[3.438,5.376],[3.237,4.91]],0,3.699,cream,paint);
  box(4.648,5.39,0,2.876,.178,3.879,navy,paint);
  box(6.642,2.812,0,1.885,1.302,2.969,teal,paint);box(6.563,3.489,0,1.936,.18,2.999,light,paint);
  for(const s of S){
   const z=1.469*s;
   for(let i=0;i<6;i++)vents(-6.21+i*1.53,3.97,z,1.392,.892);
   box(-1.83,3.018,z,10.44,.218,.05,cream,paint);
   for(let i=0;i<13;i++)box(-6.82+i*.806,2.866,z,.046,1.174,.102,navy,paint);
   for(let i=0;i<2;i++)box(3.998+i*1.032,4.339,s*1.861,.937,1.038,.052,glass,pane);
   slab([[5.899,3.781],[5.813,4.901],[5.713,4.901],[5.774,3.781]],s*.815,1.464,glass,pane);
   box(4.607,2.841,s*1.86,2.727,1.228,.029,teal,paint);
   box(4.66,3.463,s*1.889,2.748,.174,.046,light,paint);
   rail(-7.821,3.07,2.212,s*1.857,1.1,10,cream);rail(6.17,7.856,2.212,s*1.857,1.1,2,cream);
   stairs(7.76,.699,s*1.45,1.631,4);stairs(-7.81,.699,s*1.45,1.631,4);
   xc(7.579,3.047,s*.909,.129,.256,graphite,metal);xc(7.649,3.047,s*.909,.112,.17,lamp,bulb);
   box(7.528,1.298,s*1.186,.99,.719,.89,red,paint);
   box(-7.504,1.298,s*1.186,.981,.719,.893,red,paint);
   box(7.976,1.867,s*1.683,.103,.286,.306,brake,bulb);
  }
  for(const s of S){box(7.847*s,1.154,0,.544,1.051,2.621,red,paint);box(8.344*s,1.402,0,.811,.511,.688,coal,metal)}
  for(const s of S){
   for(let i=0;i<8;i++){
    const x=-6.553+i*1.141;
    box(x,3.036,s*1.63,.036,1.772,.05,graphite,metal);
    for(const y of [2.491,3.216])box(x+.117,y,1.69*s,.092,.057,.086,steel,metal);
   }
   box(5.277,3.221,s*1.907,.66,.224,.036,cream,paint);
   pipe([[5.913,3.873,.23*s],[5.869,4.747,1.108*s]],.029,graphite);
   for(let j=0;j<3;j++)yc(6.427+.299*j,3.719,.776*s,.158,.058,steel,metal,8);
  }
  xc(5.732,5.061,0,.331,.171,lamp,bulb);
  return pack({fit:[12.55,7.54],foot:[0,8.35,2.07],pitch:.171,yaw:.94});
 }
 if(id==='cargo'){
  // Waterline hull. Each tier narrows fore and aft, with individually ribbed containers.
  const contour=(y,a,b,d)=>[[a,y,-d*.71],[a+.79,y,-d],[b-3.68,y,-d],[b-1.6,y,-d*.69],[b-.51,y,-d*.318],[b,y,0],[b-.51,y,d*.318],[b-1.6,y,d*.69],[b-3.68,y,d],[a+.79,y,d],[a,y,d*.71]];
  const keel=contour(.051,-7.41,7.77,1.58),chine=contour(.664,-8.19,7.585,2.025),deck=contour(2.121,-8.291,8.805,2.298);
  prism(keel,chine,0xaf3321,paint);prism(chine,deck,marine,paint,grey);
  prism(deck,deck.map(([x,y,z])=>[x,y+.133,z]),cream,paint,steel);
  const stack=[blue,0xbc4929,0xc5781c,green,0x823c2e,0x9ca8a3,0x226379];
  for(let i=0;i<5;i++){
   for(let j=0;j<4;j++)for(let k=0;k<([2,3,2,3,2][i]);k++){
    const x=-4.004+2.214*i,z=(j-1.5)*.995,y=2.719+k*.943,tone=stack[(i*4+j*2+k*3)%stack.length];
    box(x,y,z,2.168,.901,.948,tone,paint);
    if(j===0||j===3){
     for(let q=0;q<10;q++)box(x-.946+q*.206,y,z,.054,.791,.997,tone,paint);
     box(x-.724,y+.229,z,.38,.16,1.009,cream,paint);
    }
    if(i===4||k===2)for(const dz of [-.32,-.13,.13,.32])box(x+1.105,y,z+dz,.032,.811,.037,silver,metal);
   }
  }
  box(-6.109,3.951,0,1.713,3.38,3.014,cream,paint);
  for(let j=0;j<3;j++){
   box(-6.106,2.592+j*.924,0,1.941,.108,3.504,silver,metal);
   for(const s of S)for(let k=0;k<3;k++)box(-6.691+k*.59,3.021+.939*j,s*1.516,.277,.298,.047,glass,pane);
  }
  box(-6.072,5.614,0,2.06,.227,4.442,cream,paint);
  box(-6.02,6.037,0,1.736,.65,3.682,glass,pane);
  box(-6.02,6.374,0,2.069,.18,4,cream,paint);
  for(const s of S){
   for(let k=-3;k<=3;k++)box(-6.02,6.061,k*.52,1.806,.671,.057,cream,paint);
   rail(-8.04,-5.061,2.25,2.075*s,.515,5,cream);
   rail(4.898,6.619,2.25,1.611*s,.511,4,cream);
   for(let k=0;k<6;k++)zc(-7.695+k*.381,1.776,s*2.267,.128,.081,cream);
  }
  box(-7.461,4.28,0,.853,4.137,1.611,red,paint);box(-7.461,6.566,0,.865,.545,1.627,graphite,metal);
  yc(-5.96,7.109,0,1.558,.067,cream,metal);zc(-5.96,7.435,0,1.82,.066,chrome,metal);
  yc(7.21,3.019,0,1.717,.074,cream,metal);zc(7.21,3.473,0,1.129,.065,cream,metal);
  return pack({fit:[12.82,8.4],foot:[0,8.7,2.9],pitch:.266,yaw:.827});
 }
 function gear(x,y,z,r,teeth){
  zc(x,y,z,1.77,r,steel,metal,48);zc(x,y,z,1.87,r*.84,grey,metal,48);
  zc(x,y,z,2.201,r*.54,chrome,metal,36);zc(x,y,z,2.247,r*.304,shadow,metal,32);
  circle(teeth,a=>box(...polar(x,y,r*1.045,a,z),r*.146,r*PI/teeth,1.721,silver,metal,a));
  for(const s of S)circle(8,a=>zc(...polar(x,y,r*.688,a,z+s*.941),.034,r*.086,shadow,metal));
 }
 if(id==='piston'||id==='gears'){
  if(id==='piston'){
   // A piston and connecting rod for the category tile. The full MAHLE section retains its own model.
   zc(0,1.131,0,1.31,1.131,steel,metal,40);zc(0,1.131,0,1.388,.792,shadow,metal,40);
   for(const s of S)for(const y of [.793,1.467])zc(s*.898,y,0,1.435,.101,chrome,metal,8);
   slab([[-.72,1.958],[.72,1.958],[.49,5.671],[-.49,5.671]],0,.8,silver,metal);
   box(0,3.338,0,.766,2.626,.89,grey,metal);
   for(const s of S){yc(.94*s,1.05,0,1.286,.206,chrome,metal);yc(.94*s,.451,0,.252,.293,grey,metal,6)}
   yc(0,6.557,0,3.03,2.122,silver,metal,72);
   for(let j=0;j<4;j++)yc(0,5.171+j*.079,0,.048,2.135,steel,metal,60);
   for(const s of S)for(let k=-2;k<=2;k++){
    const a=PI*.5*s+k*.268;
    const radial=r=>[r*cos(a),7.321,r*sin(a)];
    round(radial(2.01),radial(2.14),.068,coal,metal,10);
   }yc(0,5.114,0,.103,2.153,chrome,metal,48);
   for(let i=0;i<3;i++){yc(0,7.469+i*.452,0,.215,2.222,shadow,metal,56);yc(0,7.698+i*.452,0,.244,2.176,chrome,metal,56)}
   yc(0,8.806,0,.356,2.212,silver,metal,56);yc(0,8.991,0,.036,1.853,graphite,metal,56);
   yc(0,9.016,0,.054,1.573,steel,metal,48);yc(0,9.042,0,.108,.708,silver,metal,36);
   zc(0,6.152,0,4.256,.66,chrome,metal,28);zc(0,6.152,0,4.306,.49,graphite,metal,28);
  }else{
   gear(-1.85,3.511,0,3.103,23);gear(3.119,5.856,0,1.976,16);
   gear(3.382,1.514,0,1.325,12);
  }
  return pack({fit:[9.5,9.56],foot:[0,id==="piston"?2.31:5.87,2.153],pitch:.284,yaw:.55});
 }
 if(id==='valve'||id==='pipes'){
  for(const j of id==='valve'?[0]:[-1,0,1]){
   const y=id==='valve'?3.09:(j?1.661:4.639),z=1.899*j,r=1.06;
   xc(0,y,z,8.649,r,silver,metal,36);
   for(const s of S){
    xc(4.374*s,y,z,.497,1.621,id==='valve'?blue:steel,metal,36);
    xc(4.646*s,y,z,.202,r,silver,metal,36);xc(4.751*s,y,z,.03,.881,shadow,metal,32);
    circle(10,a=>xc(4.407*s,y+1.328*sin(a),z+1.328*cos(a),.627,.155,id==='valve'?silver:graphite,metal,6));
   }
  }
  if(id==='valve'){
   yc(0,3.044,0,3.342,1.491,blue,metal,28);yc(0,4.746,0,.387,1.771,blue,metal,24);
   for(const s of S)box(0,5.836,s*.764,.678,2.182,.452,blue,metal);
   yc(0,6.134,0,3.471,.198,silver,metal);
   circle(24,(a,i)=>{const end=t=>[2.225*cos(t),7.145,2.225*sin(t)];pipe([end(a),end(a+turn/24)],.145,red,paint);if(i%6===0)pipe([[0,7.145,0],end(a)],.121,red,paint)});
  }
  return pack({fit:[10.61,8.597],foot:[0,5.54,3.242],pitch:.34,yaw:.829});
 }
 if(id==='drums'||id==='bricks'){
  for(const z of [-3.02,0,3.02])box(0,.334,z,8.042,.668,.818,0x976438);
  for(let j=0;j<9;j++)box(j*.902-3.609,.802,0,.808,.272,7.06,0xc99457);
  if(id==='drums')for(const s of S)for(const t of S){
   const x=s*1.915,z=t*1.744;
   yc(x,3.4,z,4.93,1.637,t>0?blue:green,paint,32);
   for(const h of [1.01,2.48,4.213,5.798])yc(x,h,z,.129,1.68,steel,metal,32);
   yc(x+.88,5.898,z,.135,.266,chrome,metal);
   yc(x,4.973,z,1,1.647,cream,paint,32);
  }else{
   for(let i=0;i<5;i++)for(let j=0;j<3;j++)for(let k=0;k<4;k++)box((j-1)*2.59,.48+i*.984+.946,(k-1.5)*1.716,2.536,.935,1.671,[0xb45f34,0xd18c52,0xbd734c][(i+j+k)%3]);
   for(const s of S)box(2.65*s,3.433,0,.125,5.071,6.953,graphite,metal);
  }
  return pack({fit:[10.4,8.34],foot:[0,5.98,5.11],pitch:.334,yaw:.63});
 }
 throw Error('Unsupported asset');
}
