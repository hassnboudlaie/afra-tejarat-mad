// Rotating camera, one original mesh. High resolution directional shadow baked once per context.
const {sin,cos,min,max,abs}=Math;
export function camera(w,h,angle,elevation,positions,magnification=1,fit=[14.2,9.3]){
 const c=cos(angle),s=sin(angle),u=cos(elevation),v=sin(elevation);
 let l=20,r=-20,b=20,t=-20;
 for(let i=0;i<positions.length;i+=3){
  const x=positions[i],y=positions[i+1]-3.9,z=positions[i+2];
  const d=x*s+z*c,zoom=1/(1-(d*u+y*v)/39),X=(x*c-z*s)*zoom,Y=(y*u-d*v)*zoom;
  l=min(l,X);r=max(r,X);b=min(b,Y);t=max(t,Y);
 }
 const scale=magnification*min(w/(max(r-l,fit[0])+.7),h/(max(t-b,fit[1])+.58));
 const ox=w/2-(l+r)*.5*scale,oy=h/2+(t+b)*.5*scale;
 const project=(x,y,z)=>{
  y-=3.9;const d=x*s+z*c,D=d*u+y*v,k=scale/(1-D/39);
  return [ox+k*(x*c-z*s),oy-k*(y*u-d*v),D];
 };
 return {w,h,c,s,u,v,scale,ox,oy,project};
}
// Contact patches are projected onto the ground plane, independently of the vehicle.
export function ground(ctx,view,foot){
 const {w,h,project}=view;
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
 function shadow(x,z,rx,rz,a){
  const [x0,y0]=project(x,0,z),[x1,y1]=project(x+.25*rx,0,z),[x2,y2]=project(x,0,z+.25*rz);
  ctx.setTransform(4*(x1-x0),4*(y1-y0),4*(x2-x0),4*(y2-y0),x0,y0);
  const g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(3,5,6,'+a+')');
  g.addColorStop(.59,'rgba(3,5,6,'+a*.71+')');g.addColorStop(1,'#03050600');
  ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);
 }
 if(foot){
  const [offset,length,depth]=foot;
  shadow(offset-.31,-.27,length*1.23,depth*1.32,.42);shadow(offset,0,length,depth,.69);
  for(const a of [-1,1])shadow(offset,depth*.52*a,length*.81,depth*.403,.74);
  return;
 }
 shadow(-.86,-.47,8.36,5.1,.69);shadow(-.18,0,6.98,4.24,.78);
 for(const sign of [-1,1])for(const x of [-3.76,3.65]){
  const z=(x<0?2.54:3.16)*sign;
  shadow(x,z,2.4,x<0?2.36:1.75,.65);shadow(x,z,1.3,x<0?1.69:1.06,.99);
 }
}

const sun=`
vec3 lightSpace(vec3 p){
 return vec3(dot(p,vec3(.5547,0.,-.83205)),dot(p,vec3(-.6749,.5849,-.45)),-dot(p,vec3(.4867,.8111,.32444)))/10.75;
}`;
const vertex=`
attribute vec3 pos;
attribute vec3 normal;
attribute vec2 surfaceUV;
attribute vec4 base;
uniform vec4 rot;
uniform vec4 lens;
varying vec3 N,P;
varying vec4 C;
varying vec2 uvSurface;
${sun}
void main(){
 P=pos-vec3(0.,3.9,0.);N=normal;C=base;uvSurface=surfaceUV;
 float d=P.x*rot.y+P.z*rot.x;
 float z=d*rot.z+P.y*rot.w;
 vec2 p=vec2(P.x*rot.x-P.z*rot.y,P.y*rot.z-d*rot.w);
 float w=1.-z/39.;
 gl_Position=vec4(p*lens.xy+lens.zw*w,-z*.05,w);
}`;
const fragment=`
precision highp float;
varying vec3 N,P;
varying vec4 C;
varying vec2 uvSurface;
uniform vec4 rot;
uniform sampler2D depthTex;
uniform sampler2D workshop;
${sun}
float shadowTap(vec3 uv, vec2 offset){
 vec2 rg=texture2D(depthTex,uv.xy+offset/1024.).rg;
 return step(uv.z,rg.r+rg.g/255.);
}
float visibility(vec3 p,vec3 n,float lambert){
 vec3 uv=lightSpace(p+n*.034)*.5+.5;
 uv.z-=.0009+(1.-lambert)*.00155;
 float k=shadowTap(uv,vec2(0.))*2.;
 k+=shadowTap(uv,vec2(-.83,.63))+shadowTap(uv,vec2(.55,.79));
 k+=shadowTap(uv,vec2(-.63,-.61))+shadowTap(uv,vec2(.83,-.57));
 return k/6.;
}
float rnd(vec3 a){
 a=fract(a*vec3(.1031,.103,.0973));
 a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
float shine(vec3 n,vec3 light,vec3 eye,float p){
 return pow(max(0.,dot(n,normalize(light+eye))),p);
}
void main(){
 vec3 eye=normalize(vec3(rot.y*rot.z,rot.w,rot.x*rot.z)*39.-P);
 vec3 n=normalize(N);if(dot(n,eye)<0.)n=-n;
 vec3 sun=vec3(.4867,.8111,.32444),rim=vec3(-.78,.53,-.33);
 float diff=max(0.,dot(n,sun)),sunlit=visibility(P,n,diff);
 float kind=C.a;
 float facing=clamp(dot(eye,n),0.,1.);
 float fresnel=pow(1.-facing,3.);
 float steel=1.-step(.4,abs(kind-2.));
 float rubber=1.-step(.4,abs(kind-1.));
 float paint=1.-step(.4,abs(kind-5.));
 float occ=texture2D(workshop,uvSurface).r;
 float back=max(0.,dot(n,rim));
 vec3 refl=reflect(-eye,n);
 float sky=smoothstep(-.4,.74,n.y);
 vec3 albedo=mix(C.rgb,vec3(dot(C.rgb,vec3(.30,.56,.14))),.12+.05*paint);
 vec3 base=albedo*(vec3(.45,.477,.499)+sky*.175+back*vec3(.32,.288,.265)+diff*vec3(.61,.488,.424)*sunlit);
 base*=mix(.72,1.,sunlit);
 float horizon=smoothstep(-.23,.56,refl.y);
 float skylight=smoothstep(.04,.18,refl.y)-smoothstep(.2,.51,refl.y);
 float strip=shine(n,rim,eye,33.)*(.09+steel*.35+paint*.26);
 float glint=shine(n,sun,eye,102.)*(.095+steel*.53+paint*.23)*sunlit;
 float broad=shine(n,sun,eye,19.)*(.034+steel*.13+rubber*.032+paint*.071)*sunlit;
 vec3 environment=mix(vec3(.33,.306,.25),vec3(.65,.756,.85),horizon)+.21*skylight;
 base=mix(base,albedo*environment*1.35,steel*.4);
 base+=broad+vec3(1.,.89,.72)*(strip+glint)+environment*fresnel*(.092+sky*.115+steel*.37);
 base*=.104+1.106*occ;
 base+=vec3(.124,.105,.081)*(1.-occ)*(.24+.87*rubber);
 float grain=rnd(floor(P*92.))-.5;
 float wear=rnd(floor(P*vec3(41.,6.,41.)))-.5;
 base+=grain*(.034+rubber*.044)+wear*(.016+paint*.018);
 if(paint>.5&&albedo.r>albedo.g*1.15){
  float k=max(0.,base.g-.735);base-=k*vec3(.27,.64,.18);
 }
 if(abs(kind-3.)<.1){
  float band=fract(P.y*.48+dot(P.xz,vec2(.107,.073))+refl.y*.46);
  float reflection=smoothstep(.68,.76,band)-smoothstep(.93,.934,band);
  base=mix(vec3(.038,.061,.079),vec3(.242,.323,.373),horizon);
  base+=.19*fresnel+.33*pow(max(0.,dot(refl,normalize(vec3(.72,.49,.5)))),19.);
  base+=.069*skylight+reflection*.078+.048*band;
  base*=.44+.69*occ;
 }
 if(abs(kind-4.)<.1)base=albedo*(.75+.53*occ)+glint;
 if(abs(kind-6.)<.1){
  vec2 grid=abs(fract(vec2(P.z+P.x,P.y)*vec2(16.,21.))-.5);
  base=(vec3(.049,.055,.064)+vec3(.094)*step(.385,max(grid.x,grid.y))+.043*sunlit)*(.32+.83*occ);
 }
 gl_FragColor=vec4(base,1.);
}`;
export function hardware(gl,shape){
 const {positions,faces,normals,materials}=shape;
 const data=new Float32Array(faces.length*10);
 for(let i=0;i<faces.length;i++){
  const p=faces[i]*3,tri=Math.floor(i/3),n=tri*3,j=i*10,color=materials[2*tri];
  for(let k=0;k<3;k++){data[j+k]=positions[p+k];data[j+3+k]=normals[n+k]}
  data[j+6]=(color>>16)/255;data[j+7]=(color>>8&255)/255;data[j+8]=(color&255)/255;data[j+9]=materials[2*tri+1];
 }
 function program(vs,fs){
  const pg=gl.createProgram();
  for(const [kind,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
   const shader=gl.createShader(kind);gl.shaderSource(shader,source);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
   gl.attachShader(pg,shader);gl.deleteShader(shader);
  }
  for(const [i,name] of ['pos','normal','base','surfaceUV'].entries())gl.bindAttribLocation(pg,i,name);
  gl.linkProgram(pg);
  if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pg));
  return pg;
 }
 const pass=program('attribute vec3 pos;'+sun+'void main(){gl_Position=vec4(lightSpace(pos-vec3(0.,3.9,0.)),1.);}',
 'precision highp float;void main(){float v=gl_FragCoord.z*255.;gl_FragColor=vec4(floor(v)/255.,fract(v),0.,1.);}');
 const pg=program(vertex,fragment);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
 const finish=shape.finish;
 const {w=1,h=1,uv=new Float32Array(faces.length*2)}=finish||{};
 const mapCoords=new Float32Array(uv.length);
 for(let i=0;i<uv.length;i+=2){mapCoords[i]=uv[i]/w;mapCoords[i+1]=uv[i+1]/h}
 const coords=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,coords);gl.bufferData(gl.ARRAY_BUFFER,mapCoords,gl.STATIC_DRAW);
 const mask=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,mask);
 for(const pname of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,pname,gl.LINEAR);
 for(const pname of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,pname,gl.CLAMP_TO_EDGE);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([211,211,211,255]));
 let mapped=false;
 function bind(){
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,mask);
  if(!mapped&&finish?.image){
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,finish.image);mapped=true;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,coords);gl.enableVertexAttribArray(3);
  gl.vertexAttribPointer(3,2,gl.FLOAT,false,0,0);
  gl.activeTexture(gl.TEXTURE0);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bindTexture(gl.TEXTURE_2D,tex);
 for(let j=0;j<3;j++){gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,j===2?4:3,gl.FLOAT,false,40,j*12)}}
 gl.enable(gl.DEPTH_TEST);gl.disable(gl.DITHER);
 const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);
 for(const pname of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,pname,gl.NEAREST);
 for(const pname of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,pname,gl.CLAMP_TO_EDGE);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1024,1024,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 const fbo=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
 const rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);
 gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,1024,1024);
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Shadow buffer unavailable');
 function bake(){
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.useProgram(pass);gl.viewport(0,0,1024,1024);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.drawArrays(gl.TRIANGLES,0,faces.length);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 }
 bind();bake();
 gl.useProgram(pg);gl.uniform1i(gl.getUniformLocation(pg,'depthTex'),0);gl.uniform1i(gl.getUniformLocation(pg,'workshop'),1);
 let lastShadow=0;
 const rotation=gl.getUniformLocation(pg,'rot'),lens=gl.getUniformLocation(pg,'lens');
 const render=({w,h,s,c,u,v,scale,ox,oy})=>{
  bind();
  if(shape.animate){
   for(let i=0;i<faces.length;i++){
    const p=faces[i]*3,n=i-i%3,j=i*10;
    for(let k=0;k<3;k++){data[j+k]=positions[p+k];data[j+3+k]=normals[n+k]}
   }
   gl.bufferSubData(gl.ARRAY_BUFFER,0,data);
   const now=performance.now();if(now-lastShadow>95){bake();lastShadow=now}
  }
  gl.useProgram(pg);gl.clearColor(0,0,0,0);
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform4f(rotation,c,s,u,v);gl.uniform4f(lens,2*scale/w,2*scale/h,2*ox/w-1,1-2*oy/h);
  gl.drawArrays(gl.TRIANGLES,0,faces.length);
 };
 render.release=()=>{
  gl.deleteRenderbuffer(rb);gl.deleteFramebuffer(fbo);gl.deleteProgram(pass);
  gl.deleteProgram(pg);gl.deleteBuffer(buffer);gl.deleteTexture(tex);gl.deleteTexture(mask);gl.deleteBuffer(coords);
 };
 return render;
}

// Rasterize the same 3D surfaces on devices where a GPU context is unavailable.
export function software(ctx,shape){
 const {positions:p,faces:f,normals:n,materials:m}=shape,xyz=new Float32Array(p.length);
 const finish=shape.finish;
 const {uv=[],w:mapWidth=0}=finish||{};
 let image,zbuf;
 const shadow=new Float32Array(512*512);shadow.fill(-Infinity);
 function render(w,h,depth,pixels,camera){
  const bake=!pixels;
  for(let i=0;i<f.length;i+=3){
   const ia=f[i]*3,ib=f[i+1]*3,ic=f[i+2]*3,ax=xyz[ia],ay=xyz[ia+1],az=xyz[ia+2];
   const bx=xyz[ib]-ax,by=xyz[ib+1]-ay,cx=xyz[ic]-ax,cy=xyz[ic+1]-ay;
   const det=bx*cy-cx*by;
   if(abs(det)<.012)continue;
   const L=max(0,Math.ceil(ax+min(0,bx,cx))),R=min(w-1,Math.floor(ax+max(0,bx,cx)));
   const T=max(0,Math.ceil(ay+min(0,by,cy))),B=min(h-1,Math.floor(ay+max(0,by,cy)));
   if(R<L||T>B)continue;
   const du=cy/det,dv=-by/det,bz=xyz[ib+2]-az,cz=xyz[ic+2]-az;
   let glazing,x1,y1,dx1,dx2,dy1,dy2,tx,ty,dux,duy,dvx,dvy,grit,wear,glass,panel;
   const mask=finish?.pixels;
   let r,g,b,shadowX,shadowY,light,dx,dy,dz,ex,ey,ez;
   if(!bake){
    const type=m[i/3*2+1],color=m[i/3*2];
    let x=n[i],y=n[i+1],z=n[i+2];
    const side=x*camera.s*camera.u+y*camera.v+z*camera.c*camera.u;
    if(side<0){x=-x;y=-y;z=-z}
    const sun=max(0,x*.4867+y*.8111+z*.3244),rim=max(0,-x*.78+y*.53-z*.33);
    const facing=abs(side),gloss=(1-facing)**3;
    const rx=2*x*facing-camera.s*camera.u,ry=2*y*facing-camera.v,rz=2*z*facing-camera.c*camera.u;
    const steel=type===2,paint=type===5,rubber=type===1;
    const spec=max(0,rx*.4867+ry*.8111+rz*.3244);
    const strip=max(0,-rx*.78+ry*.53-rz*.33);
    const shine=spec**18*(steel?134:paint?55:15)+gloss*(steel?88:paint?44:22)+strip**10*(steel?164:paint?111:29);
    const sky=max(0,min(1,ry*2.7+.55)),amb=(.46+.38*sky)+(max(0,ry)*.20);
    const shade=(.57+.52*sun+.24*rim+.097*y)*min(1,.83+p[ia+1]*.058);
    const intensity=steel?shade*.37+.73*amb:shade;
    const R=color>>16,G=color>>8&255,B=color&255,neutral=(R+2*G+B)*.25;
    const desat=paint?.159:rubber?.02:.125;
    r=(R+(neutral-R)*desat)*intensity+shine;
    g=(G+(neutral-G)*desat)*intensity+shine*.958;
    b=(B+(neutral-B)*desat)*(intensity+.07)+shine*.913;
    glass=type===3;panel=type===6;
    if(glass){
     const glow=sky*35+strip**13*83+gloss*34;
     r=16+glow*.84;g=25+glow;b=31+glow*1.14;
    }
    if(type===4){r=R;g=G;b=B}
    if(glass){
     x1=p[ia]*.917+p[ia+2]*.74;y1=p[ia+1];
     dx1=p[ib]*.917+p[ib+2]*.74-x1;dx2=p[ic]*.917+p[ic+2]*.74-x1;
     dy1=p[ib+1]-y1;dy2=p[ic+1]-y1;
     glazing=ry*.71+rz*.11;
    }
    grit=rubber?17:steel?14:paint?12:7;
    wear=rubber?22:paint?9:steel?5:0;
    if(mask){
     const it=i*2;
     tx=uv[it]-.5;ty=uv[it+1]-.5;
     dux=uv[it+2]-uv[it];dvx=uv[it+4]-uv[it];
     duy=uv[it+3]-uv[it+1];dvy=uv[it+5]-uv[it+1];
    }
    shadowX=lights[ia];shadowY=lights[ia+1];light=lights[ia+2];
    dx=lights[ib]-shadowX;dy=lights[ib+1]-shadowY;dz=lights[ib+2]-light;
    ex=lights[ic]-shadowX;ey=lights[ic+1]-shadowY;ez=lights[ic+2]-light;
   }
   for(let j=T;j<=B;j++){
    let u=((L-ax)*cy-(j-ay)*cx)/det,v=(-(L-ax)*by+(j-ay)*bx)/det;
    for(let k=j*w+L,end=j*w+R;k<=end;k++,u+=du,v+=dv){
     if(u<-.00001||v<-.00001||u+v>1.00001)continue;
     const z=az+bz*u+cz*v;if(z<=depth[k])continue;
     depth[k]=z;if(bake)continue;
     const s=Math.round(shadowX+u*dx+v*ex)+512*Math.round(shadowY+u*dy+v*ey);
     let occ=.85;
     if(mask){
      const U=tx+u*dux+v*dvx,V=ty+u*duy+v*dvy;
      const ex=U|0,ey=V|0,kx=ex+ey*mapWidth;
      const sx=U-ex,sy=V-ey;
      const a=mask[kx],b=mask[kx+1]??a,c=mask[kx+mapWidth]??a,d=mask[kx+mapWidth+1]??c;
      occ=((a+(b-a)*sx)*(1-sy)+(c+(d-c)*sx)*sy)/255;
     }
     const fill=(shadow[s]>light+u*dz+v*ez+.103?.632:1)*(.095+occ*1.07);
     const grain=(((k*1973)^(j*1637))%173/173-.5)*grit;
     const dust=wear*(1.16-occ)+grain;
     let value=fill;
     if(panel)value*=.62+((j%3===0||k%5===0)?1.21:.04);
     if(glass){
      const U=x1+u*dx1+v*dx2,V=y1+u*dy1+v*dy2;
      const h=V+.26*U+glazing*3,gradient=h-Math.floor(h/2.21)*2.21;
      value*=.62+min(1.3,gradient*.63)+.25*occ;
      if(gradient<.052||gradient>1.91&&gradient<1.947)value+=.74;
     }
     if(g*value>189&&r>g*1.15)value=.37*value+.63*189/g;
     pixels[k*4]=r*value+dust;pixels[k*4+1]=g*value+dust*.89;pixels[k*4+2]=b*value+dust*.76;pixels[k*4+3]=255;
    }
   }
  }
 }
 function bakeShadow(){
 shadow.fill(-Infinity);
 for(let i=0;i<p.length;i+=3){
  const x=p[i],y=p[i+1]-3.9,z=p[i+2];
  xyz[i]=256+24*(.5547*x-.83205*z);xyz[i+1]=256+24*(-.6749*x+.5849*y-.45*z);
  xyz[i+2]=.4867*x+.8111*y+.32444*z;
 }
 lights.set(xyz);render(512,512,shadow);
 }
 const lights=new Float32Array(p.length);bakeShadow();let lastBake=0;
 return camera=>{
  const {w,h,c,s,u,v,ox,oy,scale}=camera;
  if(shape.animate&&performance.now()-lastBake>148){bakeShadow();lastBake=performance.now()}
  if(!image||w!==image.width||h!==image.height){image=ctx.createImageData(w,h);zbuf=new Float32Array(w*h)}
  zbuf.fill(-Infinity);image.data.fill(0);
  for(let i=0;i<p.length;i+=3){
   const x=p[i],y=p[i+1]-3.9,z=p[i+2],d=x*s+z*c,D=d*u+y*v,q=scale/(1-D/39);
   xyz[i]=ox+q*(x*c-z*s);xyz[i+1]=oy-q*(y*u-d*v);xyz[i+2]=q/scale;
  }
  render(w,h,zbuf,image.data,camera);ctx.putImageData(image,0,0);
 };
}
