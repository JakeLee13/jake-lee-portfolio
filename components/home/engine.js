// @ts-nocheck
// The home page: one set of grains that tells one mountain seven ways and turns into
// the content of whichever corner word you reach for. Returns a function that stops it.
export function startGrain(root, PANELS, came) {
const Q=new URLSearchParams(location.search);
const cv=root.querySelector('canvas'),gl=cv.getContext('webgl',{antialias:false,preserveDrawingBuffer:true});
if(!gl){root.classList.add('nogl');return()=>{}}
const ac=new AbortController(),on=(t,type,fn)=>t.addEventListener(type,fn,{signal:ac.signal});
let dead=false,raf=0;
const TAU=Math.PI*2,clamp=(x,a,b)=>x<a?a:x>b?b:x,ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

const N=Math.min(innerWidth,innerHeight)<500?60000:170000;
// each grain: position, velocity, heat (how disturbed), two fixed random numbers
const X=new Float32Array(N),Y=new Float32Array(N),VX=new Float32Array(N),VY=new Float32Array(N),H=new Float32Array(N),R=new Float32Array(N),S=new Float32Array(N);
const buf=new Float32Array(N*5);
for(let i=0;i<N;i++){R[i]=rnd();S[i]=rnd()}
// a second layer for the typeset digits; it sits above the grain and never takes the mouse
const nc=document.createElement('canvas');nc.setAttribute('aria-hidden','true');nc.style.cssText='pointer-events:none;opacity:0';cv.after(nc);
const MONO=getComputedStyle(root).getPropertyValue('--font-geist-mono')||'ui-monospace,monospace';

/* ---------- one mountain: the ground around Mount Superior, in feet (USGS 3DEP, public domain) ---------- */
let W,Hh,U,D; // canvas size, short side, pixel ratio
const flow=(x,y)=>Math.sin(x*3.1+Math.sin(y*2.3))*1.7+Math.cos(y*3.7-x*1.3)*1.3;
const lerp=(a,b,p)=>a+(b-a)*p,fr=x=>x-Math.floor(x);
const DW=390,DH=244,FTX=17060,FTY=10663,SUM=[.499,.392],SUMH=11031,TRACK=700; // TRACK grains follow one spot, the summit, through every stage
let H0,H1,H2,H3,LO,HI;
function blur(a,r){const t=new Float32Array(a.length),o=new Float32Array(a.length);
 for(let y=0;y<DH;y++)for(let x=0;x<DW;x++){let s=0;for(let k=-r;k<=r;k++)s+=a[y*DW+clamp(x+k,0,DW-1)];t[y*DW+x]=s/(2*r+1)}
 for(let y=0;y<DH;y++)for(let x=0;x<DW;x++){let s=0;for(let k=-r;k<=r;k++)s+=t[clamp(y+k,0,DH-1)*DW+x];o[y*DW+x]=s/(2*r+1)}return o}
function elev(a,u,v){const x=clamp(u,0,1)*(DW-1),y=clamp(v,0,1)*(DH-1),i=Math.min(x|0,DW-2),j=Math.min(y|0,DH-2),fx=x-i,fy=y-j,k=j*DW+i;
 return (a[k]*(1-fx)+a[k+1]*fx)*(1-fy)+(a[k+DW]*(1-fx)+a[k+DW+1]*fx)*fy}
function grad(a,u,v){const e=.004;return[(elev(a,u+e,v)-elev(a,u-e,v))/(2*e*FTX),(elev(a,u,v+e)-elev(a,u,v-e))/(2*e*FTY)]}
const hz=h=>(h-9200)/FTY*2.2;
/* wind: a swirling field over the whole screen. Arrows, plot and embedding all sample it */
const FX=.52,FY=.8; // the field's units on screen
function airAt(sx,sy){const a=flow(sx/(W*FX),sy/(Hh*FY)),x=Math.cos(a)*W*FX,y=Math.sin(a)*Hh*FY,m=Math.hypot(x,y)||1;return[x/m,y/m]}
function wind(u,v){ // the same air over one spot of the map, stronger the higher it is
 const s=Math.max(W/1.6,Hh),[x,y]=airAt((u-.5)*1.6*s,(v-.5)*s),speed=.35+.65*clamp((elev(H2,u,v)-7600)/3400,0,1);return[x*speed,y*speed];
}

const ROWS=58,PU=new Float32Array(N),PV=new Float32Array(N),LV=new Float32Array(N),LA=new Float32Array(N),CU=new Float32Array(N),CV=new Float32Array(N),CA=new Float32Array(N);
const WL_=1400,WK=90,PATHS=new Float32Array(WL_*WK*2);
// what each spot is, as a list: its wind (two numbers) and the height of its ground
const DIM=3,FG=new Float32Array(N*DIM),MEAN=[],SD=[];let PC=[],SPAN=[1,1,1];
function jacobi(A,n){ // eigenvectors of a small symmetric matrix, largest first
 const V=[];for(let i=0;i<n;i++){V.push(new Float64Array(n));V[i][i]=1}
 for(let sweep=0;sweep<10;sweep++)for(let p=0;p<n-1;p++)for(let q=p+1;q<n;q++){
  const apq=A[p][q];if(Math.abs(apq)<1e-9)continue;const th=(A[q][q]-A[p][p])/(2*apq),t=Math.sign(th||1)/(Math.abs(th)+Math.sqrt(th*th+1)),c=1/Math.sqrt(t*t+1),s=t*c;
  for(let k=0;k<n;k++){const a=A[k][p],b=A[k][q];A[k][p]=c*a-s*b;A[k][q]=s*a+c*b}
  for(let k=0;k<n;k++){const a=A[p][k],b=A[q][k];A[p][k]=c*a-s*b;A[q][k]=s*a+c*b}
  for(let k=0;k<n;k++){const a=V[k][p],b=V[k][q];V[k][p]=c*a-s*b;V[k][q]=s*a+c*b}}
 return[...Array(n).keys()].sort((a,b)=>A[b][b]-A[a][a]).map(j=>({value:A[j][j],vector:V.map(r=>r[j])}));
}
const features=(u,v)=>{const s=Math.max(W/1.6,Hh),[x,y]=airAt((u-.5)*1.6*s,(v-.5)*s),h=elev(H3,u,v),speed=.35+.65*clamp((h-7600)/3400,0,1);return[x*speed,y*speed,h]};

function prepare(){
 H1=blur(H0,1);H2=blur(H0,5);H3=blur(blur(H0,14),14);LO=1e9;HI=-1e9;for(const h of H0){if(h<LO)LO=h;if(h>HI)HI=h}
 const L=[-.62,-.55,.56];
 for(let i=0;i<N;i++){
  let u=rnd(),v=rnd();if(i<TRACK){u=SUM[0];v=SUM[1]}
  PU[i]=u;PV[i]=v;const h=elev(H0,u,v);
  const rv=clamp(SUM[1]+Math.round((v-SUM[1])*ROWS)/ROWS,0,1),[rx,ry]=grad(H1,u,rv),rl=Math.hypot(rx*1.6,ry*1.6,1),lit=(-rx*1.6*L[0]-ry*1.6*L[1]+L[2])/rl;
  LV[i]=rv;LA[i]=clamp(.3+Math.pow(clamp(1.05-lit,0,1),1.3)*.75,.25,.92);
  // the map: slide each grain onto the nearest 200 ft contour
  const lv=Math.round(h/200)*200;let cu=u,cv=v;
  for(let k=0;k<5;k++){const[a,b]=grad(H1,cu,cv),g2=a*a+b*b+1e-6,d=clamp((elev(H1,cu,cv)-lv)/g2,-60,60);cu-=d*a/FTX;cv-=d*b/FTY}
  const near=Math.abs(elev(H1,cu,cv)-lv)<16&&Math.hypot(cu-u,cv-v)<.05;
  CU[i]=near?cu:u;CV[i]=near?cv:v;CA[i]=near?(lv%1000===0?.85:.36):0;
  const f=features(u,rv);for(let k=0;k<DIM;k++)FG[i*DIM+k]=f[k];
 }
 // one scale for every column, then the directions the points spread along most
 for(let k=0;k<DIM;k++){let m=0,s=0,n=0;for(let i=TRACK;i<N;i+=7){m+=FG[i*DIM+k];n++}m/=n;for(let i=TRACK;i<N;i+=7)s+=(FG[i*DIM+k]-m)**2;s=Math.sqrt(s/n)||1;MEAN[k]=m;SD[k]=s;for(let i=0;i<N;i++)FG[i*DIM+k]=(FG[i*DIM+k]-m)/s}
 const C=[...Array(DIM)].map(()=>new Array(DIM).fill(0));let n=0;
 for(let i=TRACK;i<N;i+=11){n++;for(let a=0;a<DIM;a++)for(let b=0;b<DIM;b++)C[a][b]+=FG[i*DIM+a]*FG[i*DIM+b]}
 const eig=jacobi(C.map(r=>r.map(x=>x/n)),DIM).slice(0,3);PC=eig.map(e=>e.vector);SPAN=eig.map(e=>Math.sqrt(e.value));
 for(let l=0;l<WL_;l++){let x=rnd()*2-1,y=(rnd()*2-1)*.65;for(let k=0;k<WK;k++){const a=flow(x,y);x+=Math.cos(a)*.006;y+=Math.sin(a)*.006;PATHS[(l*WK+k)*2]=x;PATHS[(l*WK+k)*2+1]=y}}
 layMountain();
}

/* ---------- the camera: the mountain from the south, the map from above ---------- */
const CAMS={num:{pitch:0,zoom:1.16,lift:0},ter:{pitch:1.15,zoom:1.24,lift:1},map:{pitch:0,zoom:1,lift:0}};
const STAGE_CAM=['ter','ter','map','map','map','map','num'];
const cam={cy:1,sy:0,cp:1,sp:0,s:1,lift:0,pitch:0};
let camYaw=0;
function setCam(a,b,p,push){
 const A=CAMS[STAGE_CAM[a]],B=CAMS[STAGE_CAM[b]],pitch=lerp(A.pitch,B.pitch,p),zoom=lerp(A.zoom,B.zoom,p)*(1+push*Math.sin(pitch));
 const yaw=Math.sin(camYaw)*.36*Math.sin(pitch);
 cam.pitch=pitch;cam.cy=Math.cos(yaw);cam.sy=Math.sin(yaw);cam.cp=Math.cos(pitch);cam.sp=Math.sin(pitch);cam.s=Math.max(W/1.6,Hh)*zoom;cam.lift=lerp(A.lift,B.lift,p);
}
function proj(u,v,z,o){
 const x=(u-.5)*1.6,y=v-.5,rx=x*cam.cy-y*cam.sy,ry=x*cam.sy+y*cam.cy,zz=z*cam.lift;
 o[0]=rx*cam.s;o[1]=(ry*cam.cp-zz*cam.sp)*cam.s+cam.sp*Hh*.04;o[4]=ry*cam.sp+zz*cam.cp;
}
const set=(o,x,y,a,tone,z)=>{o[0]=x;o[1]=y;o[2]=a;o[3]=tone;o[4]=z};
const blob=(i,o,px,py,rad)=>{const r=Math.sqrt(S[i])*rad,an=R[i]*TAU;set(o,px+Math.cos(an)*r,py+Math.sin(an)*r,.95,1,9)};

/* ---------- 1 · the mountain, flat: three skylines seen from the side ---------- */
const PK=new Float32Array(N); // height of each grain in the flat picture
let SKY;
function skyline(v0,v1,top,span,rough){
 const n=1025,r=new Float32Array(n);let lo=1e9,hi=-1e9;
 for(let i=0;i<n;i++){let m=0;for(let j=0;j<=30;j++)m=Math.max(m,elev(H0,i/(n-1),v0+(v1-v0)*j/30));r[i]=m;if(m<lo)lo=m;if(m>hi)hi=m}
 for(let i=0;i<n;i++)r[i]=top+span*(1-Math.pow((r[i]-lo)/(hi-lo),1.6));
 for(let step=32,amp=rough;step>=2;step/=2,amp*=.56){const d=[];for(let i=0;i<=n-1;i+=step)d.push((rnd()-.5)*amp);
  for(let i=0;i<n;i++){const k=(i/step)|0,f=i/step-k;r[i]+=d[k]+((d[k+1]??d[k])-d[k])*f}}
 return r;
}
const ridge=(u,k)=>SKY[k][(u*1024)|0];
function ink(u,v){
 for(let k=2;k>=0;k--){const r=ridge(u,k),d=v-r;if(d<0)continue;
  if(k===2)return .8+.17*Math.sin(u*29+Math.sin(v*23)*3)*Math.sin(v*37+u*11);
  const lit=ridge(Math.min(1,u+.006),k)>r?1:.5; // one face of every peak sits in shadow
  return (k?.16:.07)+(k?.8:.72)*lit*Math.exp(-d/(k?.075:.095));}
 return .004;
}
function layMountain(){
 SKY=[skyline(.25,.55,.13,.42,.05),skyline(0,.25,.49,.24,.05),skyline(.55,1,.76,.14,.035)];
 for(let i=0;i<N;i++){let v=1,a=0;for(let k=0;k<40;k++){const c=rnd();if(rnd()<Math.pow(ink(PU[i],c),1.5)){v=c;a=.6;break}}PK[i]=a?v:rnd();LA2[i]=a}
}
const LA2=new Float32Array(N);
const flatRep=(i,t,o,age)=>{
 const z=1+.04*clamp(age/8,0,1);
 if(i<TRACK){blob(i,o,(SUM[0]-.5)*W*z,(ridge(SUM[0],0)-.5)*Hh*z,U*.009);return}
 set(o,(PU[i]-.5)*W*z,(PK[i]-.5)*Hh*z,LA2[i],0,9);
};

/* ---------- 2 · in three dimensions: every row of its grid of heights, drawn at its height ---------- */
const mountainRep=(i,t,o)=>{
 if(i<TRACK){proj(SUM[0],SUM[1],hz(SUMH),o);blob(i,o,o[0],o[1],U*.009);return}
 proj(PU[i],LV[i],hz(elev(H1,PU[i],LV[i])),o);o[1]+=(S[i]-.5)*D*.7;o[2]=LA[i];o[3]=0;
};
/* ---------- 2 · the map: seen from above, height survives as contour lines ---------- */
const mapRep=(i,t,o)=>{
 if(i<TRACK){proj(SUM[0],SUM[1],hz(SUMH),o);blob(i,o,o[0],o[1],U*.009);return}
 proj(CU[i],CV[i],hz(elev(H0,PU[i],PV[i])),o);o[2]=CA[i];o[3]=0;
};

/* ---------- the field: one arrow per cell of the screen ---------- */
let NX=1,NY=1,NC=1,TX,TY,VX0,VY0,CELLF,PLOT={ox:0,oy:0,sx:1,sy:1};
function layField(){
 NX=Math.round(W/D/16);NY=Math.round(Hh/D/16);NC=NX*NY;TX=new Float32Array(NC);TY=new Float32Array(NC);VX0=new Float32Array(NC);VY0=new Float32Array(NC);CELLF=new Float32Array(NC*2);
 const s=Math.max(W/1.6,Hh),cell=Math.min(W/NX,Hh/NY);
 const sumCell=clamp(Math.floor(((SUM[1]-.5)*s+Hh/2)/(Hh/NY)),0,NY-1)*NX+clamp(Math.floor(((SUM[0]-.5)*1.6*s+W/2)/(W/NX)),0,NX-1);
 let x0=0,x1=0,y0=0,y1=0;
 for(let k=0;k<NC;k++){
  const me=k===sumCell,cx=me?(SUM[0]-.5)*1.6*s:((k%NX)+.5)/NX*W-W/2,cy=me?(SUM[1]-.5)*s:(((k/NX)|0)+.5)/NY*Hh-Hh/2,a=airAt(cx,cy),v_=wind(cx/s/1.6+.5,cy/s+.5),sp=Math.hypot(v_[0],v_[1]),w=[a[0]*sp,a[1]*sp];
  VX0[k]=w[0];VY0[k]=w[1];TX[k]=cx;TY[k]=cy;CELLF[k*2]=w[0];CELLF[k*2+1]=w[1];
  if(w[0]<x0)x0=w[0];if(w[0]>x1)x1=w[0];if(w[1]<y0)y0=w[1];if(w[1]>y1)y1=w[1];
 }
 PLOT.sx=W*.9/(x1-x0);PLOT.sy=Hh*.88/(y1-y0);PLOT.ox=-(x0+x1)/2*PLOT.sx;PLOT.oy=-(y0+y1)/2*PLOT.sy;
 PLOT.cell=cell;PLOT.sum=sumCell;
}
// grain i draws part of an arrow: tail, then vector
function arrowAt(i,o,tx,ty,vx,vy,q){
 let x=tx,y=ty;
 if(R[i]<.66){x+=vx*q;y+=vy*q}else{const side=R[i]<.83?1:-1,b=q*.38;x+=vx*(1-b)-side*vy*b*.62;y+=vy*(1-b)+side*vx*b*.62}
 o[0]=x;o[1]=y;
}
const cellOf=i=>i<TRACK?PLOT.sum:i%NC;
const gusting=(k,t)=>{const c=Math.sin(t*1.5-(TX[k]*.86+TY[k]*.5)/U*9);return[.95+.45*c,Math.sin(t*.9+TX[k]/U*6-TY[k]/U*4)*.1]};
function windArrow(i,t,o){
 const k=cellOf(i),[len,turn]=gusting(k,t),c=Math.cos(turn),n=Math.sin(turn),L=PLOT.cell*len*(i<TRACK?2.4:1);
 const vx=(VX0[k]*c-VY0[k]*n)*L,vy=(VX0[k]*n+VY0[k]*c)*L;
 arrowAt(i,o,TX[k]-vx/2,TY[k]-vy/2,vx,vy,S[i]);
 o[2]=i<TRACK?.95:.72;o[3]=i<TRACK?1:0;o[4]=0;
}
/* ---------- 3 · wind: it flows over the map, then is sampled into arrows ---------- */
const A2=[0,0,0,0,0];
const windRep=(i,t,o,age)=>{
 const sample=ease(clamp((age-5.2-S[(i*7)%N]*1.4)/1.3,0,1));
 if(sample>=1){windArrow(i,t,o);return}
 if(i<TRACK){proj(SUM[0],SUM[1],0,o);blob(i,o,o[0],o[1],U*.009)}
 else{const l=i%WL_,tail=S[i]*S[i]*34,head=(t*22+(l*37)%WK)%WK,k=head-tail,j=(l*WK+(((k%WK)+WK)%WK|0))*2;
  set(o,PATHS[j]*W*FX,PATHS[j+1]*Hh*FY,k<0?0:(1-tail/34)*.62*Math.min(1,(WK-head)/14),0,0)}
 if(sample>0){windArrow(i,t,A2);for(let k=0;k<3;k++)o[k]=lerp(o[k],A2[k],sample);if(sample>.5)o[3]=A2[3]}
};
/* ---------- 4 · every arrow moved to one origin: its tip is now a point ---------- */
const plotRep=(i,t,o,age)=>{
 const k=cellOf(i),[len,turn]=gusting(k,t),m=ease(clamp((age-.4-fr(k*.6180339)*.9)/2.2,0,1)),c=ease(clamp((age-4.2-R[(i*5)%N]*.9)/1.5,0,1));
 // two hairlines through the origin
 if(i>=TRACK&&S[(i*3)%N]<.025){const q=R[i]-.5,h=S[i]<.5;set(o,h?q*W:PLOT.ox,h?PLOT.oy:q*Hh,.4*ease(clamp((age-1.4)/1.5,0,1)),0,0);
  if(age<1.4){windArrow(i,t,A2);o[0]=A2[0];o[1]=A2[1]}return}
 const an=turn*(1-m),cs=Math.cos(an),sn=Math.sin(an),L=PLOT.cell*len*(i<TRACK?2.4:1),px=VX0[k]*cs-VY0[k]*sn,py=VX0[k]*sn+VY0[k]*cs;
 const vx=lerp(px*L,VX0[k]*PLOT.sx,m),vy=lerp(py*L,VY0[k]*PLOT.sy,m),tx=lerp(TX[k]-px*L/2,PLOT.ox,m),ty=lerp(TY[k]-py*L/2,PLOT.oy,m);
 const shaft=i<TRACK||fr(i*.7548777)<.07; // a few stay behind as the lines from the origin
 arrowAt(i,o,tx,ty,vx,vy,shaft?S[i]:lerp(S[i],1,c));
 if(!shaft){const r=Math.sqrt(R[(i*9)%N])*D*2.2*c,a=S[(i*11)%N]*TAU;o[0]+=Math.cos(a)*r;o[1]+=Math.sin(a)*r}
 o[2]=i<TRACK?.95:shaft?lerp(.72,.13,c):.72*lerp(1,.55,c*m);o[3]=i<TRACK?1:0;o[4]=0;
};
/* ---------- 5 · embedding: more numbers per spot, more dimensions, then projected flat ---------- */
const E={unfold:0,flat:0,cy:1,sy:0,cb:1,sb:0,sx:1,sy_:1,ray:0};
function embedFrame(age){
 E.unfold=ease(clamp((age-.4)/3,0,1));E.flat=ease(clamp((age-5)/2.2,0,1));
 const face=ease(clamp((age-7.2)/1.8,0,1)),th=(.95+(age-3)*.07)*E.unfold*(1-face),be=.42*E.unfold*(1-face);
 E.cy=Math.cos(th);E.sy=Math.sin(th);E.cb=Math.cos(be);E.sb=Math.sin(be);
 const fit=lerp(.82,1.12,face);E.sx=W*.21/SPAN[0]*fit;E.sy_=Hh*.23/SPAN[1]*fit;
 E.ray=clamp((age-3.6)/.8,0,1)*(1-clamp((age-7)/.8,0,1));
}
const dot=(off,e)=>FG[off]*e[0]+FG[off+1]*e[1]+FG[off+2]*e[2];
function view(a,b,c,o){const x=a*E.cy+c*E.sy,z=-a*E.sy+c*E.cy;o[0]=x*E.sx;o[1]=-(b*E.cb-z*E.sb)*E.sy_;return b*E.sb+z*E.cb}
const embedRep=(i,t,o,age)=>{
 const role=S[(i*13)%N],me=i<TRACK;
 if(!me&&role<.05){ // the plane the points are about to fall onto
  const q=R[i]-.5,line=((S[i]*11)|0)/10-.5,across=fr(S[i]*97)<.5;view((across?q:line)*SPAN[0]*4.4,(across?line:q)*SPAN[1]*4.4,0,o);o[2]=.3*E.ray+0;o[3]=0;o[4]=0;return}
 const ray=!me&&role<.13,j=ray?TRACK+(i%240)*193:i,off=j*DIM,k=cellOf(j);
 const a=dot(off,PC[0]),b=dot(off,PC[1]),c=dot(off,PC[2]),depth=view(a,b,c*(ray?S[i]:1-E.flat),o);
 const m=E.unfold;
 if(m<1){const px=PLOT.ox+PLOT.sx*lerp(CELLF[k*2],MEAN[0]+SD[0]*FG[off],m),py=PLOT.oy+PLOT.sy*lerp(CELLF[k*2+1],MEAN[1]+SD[1]*FG[off+1],m);o[0]=lerp(px,o[0],m);o[1]=lerp(py,o[1],m)}
 if(me){const r=Math.sqrt(S[i])*U*.01,an=R[i]*TAU;o[0]+=Math.cos(an)*r;o[1]+=Math.sin(an)*r;o[2]=.95;o[3]=1;o[4]=0;return}
 o[2]=ray?lerp(.34,.3,E.ray):clamp(.52+depth*.14,.18,.85);if(ray)o[2]*=Math.max(E.ray,1-m);o[3]=ray&&j%3===0?E.ray:0;o[4]=0;
};
/* ---------- 6 · numbers: the grid of heights itself, typeset ---------- */
const DX=new Float32Array(N),DY=new Float32Array(N),DA=new Float32Array(N);
let crisp=0; // how far the typeset digits have taken over from their grains
function typeset(){
 nc.width=W;nc.height=Hh;const x=nc.getContext('2d',{willReadFrequently:true});x.clearRect(0,0,W,Hh);
 const cols=Math.floor(W/D/34),rows=Math.floor(Hh/D/13),cw=W/cols,ch=Hh/rows,s=Math.max(W/1.6,Hh)*CAMS.num.zoom;
 x.font=Math.round(9*D)+'px '+MONO;x.textAlign='center';x.textBaseline='middle';
 const sc=Math.floor((SUM[0]-.5)*1.6*s/cw+cols/2),sr=Math.floor((SUM[1]-.5)*s/ch+rows/2),list=[];
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
  const sx=(c+.5)*cw-W/2,sy=(r+.5)*ch-Hh/2,me=c===sc&&r===sr,h=Math.round(me?SUMH:elev(H0,sx/s/1.6+.5,sy/s+.5));
  if(WALLS.some(w=>wall(w,sx,sy,cw*.4)))continue;
  const k=clamp((h-LO)/(HI-LO),0,1),a=me?1:.32+.68*Math.pow(k,1.7);x.fillStyle=me?'#0071f6':'rgba(0,0,0,'+a.toFixed(3)+')';x.fillText(String(h),sx+W/2,sy+Hh/2);list.push([c,r,a]);
 }
 const img=x.getImageData(0,0,W,Hh).data,key={};
 for(const[c,r,a]of list){const p=[];const x0=Math.floor(c*cw),y0=Math.floor(r*ch);for(let y=y0;y<y0+ch&&y<Hh;y++)for(let q=x0;q<x0+cw&&q<W;q++)if(img[(y*W+q)*4+3]>40)p.push(q-W/2,y-Hh/2);key[r*cols+c]={p,a}}
 for(let i=0;i<N;i++){
  const sx=(PU[i]-.5)*1.6*s,sy=(PV[i]-.5)*s,c=Math.floor((sx+W/2)/cw),r=Math.floor((sy+Hh/2)/ch),cell=key[i<TRACK?sr*cols+sc:r*cols+c];
  if(cell&&cell.p.length&&(i<TRACK||c>=0&&c<cols&&r>=0&&r<rows)){const k=((R[i]*cell.p.length/2)|0)*2;DX[i]=cell.p[k]+S[i];DY[i]=cell.p[k+1]+R[(i*3)%N];DA[i]=cell.a}
  else{DX[i]=sx;DY[i]=sy;DA[i]=0}
 }
}
const numbersRep=(i,t,o)=>set(o,DX[i],DY[i],DA[i]*.85*(1-.93*crisp),i<TRACK?1:0,9);

const DEFS=[['the mountain',flatRep],['the mountain in three dimensions',mountainRep],['the map',mapRep],['the wind',windRep],['every arrow from one origin',plotRep],['projected into fewer dimensions',embedRep],['the numbers',numbersRep]];

/* the mountain's surface, drawn only into the depth buffer so ridges hide what is behind them */
const MW=200,MH=125,MESH=new Float32Array(MW*MH*3),tmp=[0,0,0,0,0];
function buildMesh(){for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const u=x/(MW-1),v=y/(MH-1);proj(u,v,hz(elev(H0,u,v)),tmp);const k=(y*MW+x)*3;MESH[k]=tmp[0];MESH[k+1]=tmp[1];MESH[k+2]=tmp[4]}}

/* ---------- the loop, and the three ways one state bends into the next ---------- */
const HOLD=[6,7,5.5,10,6.5,10.5,6],MORPH=3;
let states=[],cur=0,prev=0,age=0,prevAge=0,mp=1,T=0,held=false;
const nav=root.querySelector('nav');
nav.textContent='';
DEFS.forEach((d,k)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',d[0]);b.onclick=()=>go(k);nav.appendChild(b)});
function label(){[...nav.children].forEach((b,k)=>b.className=k===cur?'on':'')}
function go(k){k=(k+DEFS.length)%DEFS.length;if(k===cur&&mp>=1)return;prev=cur;prevAge=age;cur=k;age=0;mp=0;label()}

/* ---------- mouse: hover pushes, hold whirls, release bursts ---------- */
const P={x:1e9,y:1e9,vx:0,vy:0,down:0};
function burst(x,y,power){
 const r=U*.3;
 for(let i=0;i<N;i++){const dx=X[i]-x,dy=Y[i]-y,d=Math.hypot(dx,dy);if(d<r){const f=(1-d/r)**1.5*power*(.5+S[i]);VX[i]+=dx/(d+1)*f;VY[i]+=dy/(d+1)*f;H[i]=1}}
}
const at=e=>[e.clientX*D-W/2,e.clientY*D-Hh/2];
on(cv,'pointermove',e=>{const[x,y]=at(e);if(P.x<1e8){P.vx=x-P.x;P.vy=y-P.y}P.x=x;P.y=y});
on(cv,'pointerdown',e=>{if(open){hide();return}[P.x,P.y]=at(e);P.down=1e-3;cv.setPointerCapture(e.pointerId)});
const up=e=>{if(P.down)burst(P.x,P.y,U*(1.6+Math.min(P.down,2)*1.4));P.down=0;if(e.pointerType==='touch')P.x=P.y=1e9};
on(cv,'pointerup',up);on(cv,'pointercancel',up);
on(cv,'pointerleave',()=>{if(!P.down)P.x=P.y=1e9});
on(window,'keydown',e=>{if(e.target.closest&&e.target.closest('a,button'))return;if(e.key==='ArrowRight')go(cur+1);else if(e.key==='ArrowLeft')go(cur-1);else if(e.key===' '){e.preventDefault();held=!held}else if(+e.key>=1&&+e.key<=DEFS.length)go(+e.key-1)});


/* ---------- what each word holds (from the server) ---------- */
const panel=root.querySelector('[data-panel]'),words=[...root.querySelectorAll('.hw')];
const isText=i=>R[i]<.62,BX=new Float32Array(N),BY=new Float32Array(N),OX=new Float32Array(N),OY=new Float32Array(N),DL=new Float32Array(N),LI=new Uint8Array(N),WL=new Uint8Array(N);
let open=null,shown=null,g=0,sw=1,kind=0,lines=[],lineD=[],lineO=[],lineX=[],leave=0,flash=0;

// the pixels of real DOM text, in canvas coordinates
function textPixels(els){
 const c=document.createElement('canvas');c.width=W;c.height=Hh;const x=c.getContext('2d',{willReadFrequently:true}),pts=[];
 els.forEach((el,li)=>{const cs=getComputedStyle(el);x.clearRect(0,0,W,Hh);
  x.font=cs.fontWeight+' '+parseFloat(cs.fontSize)*D+'px '+cs.fontFamily;x.textBaseline='middle';
  const spans=el.children.length?[...el.children]:[el];
  for(const s of spans){const r=s.getBoundingClientRect();x.fillText(s.textContent,r.left*D,(r.top+r.height/2)*D)}
  const b=el.getBoundingClientRect(),x0=Math.max(0,b.left*D-4|0),y0=Math.max(0,b.top*D-4|0),w=Math.min(W-x0,b.width*D+8|0),h=Math.min(Hh-y0,b.height*D+8|0);
  if(w<1||h<1)return;const d=x.getImageData(x0,y0,w,h).data;
  for(let j=0;j<h;j++)for(let k=0;k<w;k++)if(d[(j*w+k)*4+3]>110)pts.push([x0+k-W/2,y0+j-Hh/2,li]);
 });
 return pts;
}
// give every grain one pixel. The order they are matched in is what each visual "means"
const KEYS=[ // descent, mountain, clusters, compression, matrix, wind
 [(x,y)=>y,p=>p[1]],[(x,y)=>x,p=>p[0]],[(x,y)=>x+y,p=>p[0]],
 [(x,y)=>Math.round(y/12)*1e5+x,p=>Math.round(p[1]/12)*1e5+p[0]],[(x,y)=>x,p=>p[0]]];
function pair(pts,ids){
 const[kg,kp]=KEYS[kind],gs=ids.map(i=>[kg(X[i],Y[i]),i]).sort((a,b)=>a[0]-b[0]),ps=pts.map(q=>[kp(q),q]).sort((a,b)=>a[0]-b[0]);
 const out=new Array(ids.length);for(let n=0;n<gs.length;n++)out[n]=[gs[n][1],ps[(n*ps.length/gs.length)|0][1]];return out;
}
function fill(name){
 panel.textContent='';
 lines=PANELS[name].map(l=>{const e=document.createElement(l.h?'a':'span');e.className='ln '+l.c;if(l.h){e.href=l.h;if(l.h.startsWith('http')){e.target='_blank';e.rel='noopener noreferrer'}}
  l.s.split(' ').forEach((w,n)=>{if(n)e.append(' ');const s=document.createElement('span');s.textContent=w;e.append(s)});panel.append(e);return e});
 const pts=textPixels(lines),ids=[];for(let i=0;i<N;i++)if(isText(i))ids.push(i);
 const minY=Math.min(...pts.map(q=>q[1])),maxY=Math.max(...pts.map(q=>q[1])),minX=Math.min(...pts.map(q=>q[0])),maxX=Math.max(...pts.map(q=>q[0])),L=lines.length;
 lineD=new Array(L).fill(0);lineO=new Array(L).fill(0);lineX=lines.map(e=>e.getBoundingClientRect().left*D-W/2);
 for(const[i,q]of pair(pts,ids)){
  BX[i]=q[0]+S[i]*.8-.4;BY[i]=q[1]+R[(i*11)%N]*.8-.4;LI[i]=q[2];
  const nx=(q[0]-minX)/(maxX-minX+1),ny=(q[1]-minY)/(maxY-minY+1),n=q[2]/L,z=R[(i*17)%N];
  DL[i]=[n*.6+z*.4, (1-ny)*.7+z*.3, z*.3, n*.72+nx*.28, nx*.75+z*.25][kind];
  if(DL[i]>lineD[q[2]])lineD[q[2]]=DL[i];
  let best=0,bd=1e18;WELLS.forEach(([a,b],k)=>{const d=(X[i]-a*W/2)**2+(Y[i]-b*Hh/2)**2;if(d<bd){bd=d;best=k}});WL[i]=best;
 }
}
function show(name){
 clearTimeout(leave);leave=0;
 if(open===name)return;
 const wasUp=g>.05;
 if(wasUp){OX.set(X);OY.set(Y);sw=0}else{kind=[1,1,0,4,2,2,3][cur];sw=1}
 open=shown=name;flash=1;fill(name);words.forEach(w=>w.classList.toggle('on',w.dataset.p===name));
}
function hide(){open=null;leave=0;words.forEach(w=>w.classList.remove('on'))}

const WELLS=[[-.62,-.45],[.36,.2],[-.2,.52],[.66,-.55],[-.06,-.3],[-.76,.5],[.8,.56]];
// five ways to become words. a: where the grain is in the visual, b: its letter, p: 0..1
const mix=(a,b,p)=>a+(b-a)*p,c1=x=>x<0?0:x>1?1:x,OUT=[0,0];
const MUTATE=[
 (i,p,ax,ay,bx,by)=>{ // descent: spiral down into the nearest valley, pour out of it
  const w=WELLS[WL[i]],wx=w[0]*W/2,wy=w[1]*Hh/2;
  if(p<.55){const q=ease(p/.55),th=q*3.4,c=Math.cos(th),n=Math.sin(th),dx=ax-wx,dy=ay-wy,f=1-q*.96;OUT[0]=wx+(dx*c-dy*n)*f;OUT[1]=wy+(dx*n+dy*c)*f}
  else{const q=ease((p-.55)/.45);OUT[0]=mix(wx,bx,q);OUT[1]=mix(wy,by,q)-Math.sin(q*Math.PI)*U*.07*S[i]}},
 (i,p,ax,ay,bx,by)=>{ // mountain: slide down, lie as sediment, rise as text
  const floor=Hh*.43-R[(i*3)%N]*U*.05*S[i],mx=mix(ax,bx,.35);
  if(p<.5){const q=(p*2)**2;OUT[0]=mix(ax,mx,q);OUT[1]=mix(ay,floor,q)}else{const q=ease(p*2-1);OUT[0]=mix(mx,bx,q);OUT[1]=mix(floor,by,q)}},
 (i,p,ax,ay,bx,by)=>{ // compression: collapse to rank one, rotate flat, split into lines
  const s=(ax+ay)/2;
  if(p<.35){const q=ease(p/.35);OUT[0]=mix(ax,s,q);OUT[1]=mix(ay,s,q)}
  else if(p<.62){const th=-Math.PI/4*ease((p-.35)/.27),c=Math.cos(th),n=Math.sin(th);OUT[0]=s*c-s*n;OUT[1]=s*n+s*c}
  else{const q=ease((p-.62)/.38);OUT[0]=mix(s*Math.SQRT2,bx,q);OUT[1]=mix(0,by,q)}},
 (i,p,ax,ay,bx,by)=>{ // matrix: step along the grid, across then down
  let x=mix(ax,bx,ease(c1(p*1.8))),y=mix(ay,by,ease(c1(p*1.8-.8)));
  if(p>.04&&p<.9){const G=9*D;x=Math.round(x/G)*G;y=Math.round(y/G)*G}OUT[0]=x;OUT[1]=y},
 (i,p,ax,ay,bx,by)=>{ // wind: a gust carries them and the letters catch them
  const e=ease(p),x=mix(ax,bx,e),y=mix(ay,by,e),a=flow(x/U*2.2,y/U*2.2+p*1.5),r=Math.sin(p*Math.PI)*U*.2*(.4+S[i]);
  OUT[0]=x+Math.cos(a)*r;OUT[1]=y+Math.sin(a)*r}];

/* ---------- first paint: grain gathers into the header words ---------- */
const HX=new Float32Array(N),HY=new Float32Array(N),SX=new Float32Array(N),SY=new Float32Array(N),isHead=i=>R[i]>.84;
function headTargets(){const pts=textPixels(words);if(!pts.length)return;for(let i=0;i<N;i++)if(isHead(i)){const q=pts[(S[i]*pts.length)|0];HX[i]=q[0]+R[(i*3)%N]-.5;HY[i]=q[1]+R[(i*5)%N]-.5}}
function ui(){
 const intro=came?1:ease(c1((T-1.5)/.8));words.forEach(w=>w.style.opacity=intro);
 lines.forEach((e,l)=>{const o=c1((c1(g*1.7-lineD[l]*.7)-.8)/.2)*c1(sw*4-3);lineO[l]=o;e.style.opacity=o;e.style.pointerEvents=open&&o>.6?'auto':'none'});
}
const over=(e,el,pad)=>{const r=el.getBoundingClientRect();return{l:r.left-pad,r:r.right+pad,t:r.top-pad,b:r.bottom+pad}};
on(window,'pointermove',e=>{
 if(e.pointerType==='touch'||!states.length||P.down)return;
 const w=e.target.closest&&e.target.closest('.hw');if(w){if(w.dataset.p)show(w.dataset.p);else hide();return}
 if(!open)return;
 // stay open anywhere between the word and its content
 const a=over(e,words.find(x=>x.dataset.p===open),24),b=over(e,panel,40),x=e.clientX,y=e.clientY;
 if(x>Math.min(a.l,b.l)&&x<Math.max(a.r,b.r)&&y>Math.min(a.t,b.t)&&y<Math.max(a.b,b.b)){clearTimeout(leave);leave=0}
 else if(!leave)leave=setTimeout(hide,280);
});
words.filter(w=>!w.dataset.p).forEach(w=>on(w,'pointerenter',()=>flash=1));
words.filter(w=>w.dataset.p).forEach(w=>{on(w,'click',e=>{if(!states.length)return;const touch=matchMedia('(hover: none)').matches;if(w.tagName==='A'){if(touch&&open!==w.dataset.p){e.preventDefault();show(w.dataset.p)}return}if(touch&&open===w.dataset.p)hide();else show(w.dataset.p)});on(w,'focus',()=>{if(states.length&&w.matches(':focus-visible'))show(w.dataset.p)})});
on(window,'keydown',e=>{if(e.key==='Escape')hide()});

/* ---------- invisible walls round each corner word ---------- */
let WALLS=[];
function makeWalls(){
 WALLS=words.map(w=>{const r=w.getBoundingClientRect(),left=r.left<innerWidth/2,top=r.top<innerHeight/2,px=20,py=18,far=1e5;
  return{l:left?-far:(r.left-px)*D-W/2,r:left?(r.right+px)*D-W/2:far,t:top?-far:(r.top+8-py)*D-Hh/2,b:top?(r.bottom-8+py)*D-Hh/2:far}});
}
// signed distance to a wall, and which way is out
const NR=[0,0,0];
function wall(w,x,y,m){
 const dx=Math.max(w.l-x,x-w.r),dy=Math.max(w.t-y,y-w.b);if(dx>m||dy>m)return false;
 const sx=x<(w.l+w.r)/2?-1:1,sy=y<(w.t+w.b)/2?-1:1;
 if(dx>0||dy>0){const ex=Math.max(dx,0),ey=Math.max(dy,0),d=Math.sqrt(ex*ex+ey*ey)||1;NR[0]=d;NR[1]=ex*sx/d;NR[2]=ey*sy/d}
 else{NR[0]=Math.max(dx,dy);NR[1]=dx>dy?sx:0;NR[2]=dx>dy?0:sy}
 return NR[0]<m;
}

/* ---------- simulate ---------- */
const A=[0,0,0,0,0],B=[0,0,0,0,0];
function step(dt){
 T+=dt;age+=dt;prevAge+=dt;
 if(mp<1)mp=Math.min(1,mp+dt/MORPH);else if(!held&&!P.down&&!open&&g===0&&age>HOLD[cur])go(cur+1);
 g=open?Math.min(1,g+dt/1.7):Math.max(0,g-dt/1.3);if(sw<1)sw=Math.min(1,sw+dt/1.1);if(g===0)shown=null;
 flash=Math.max(0,flash-dt/.6);
 camYaw+=dt*.3;
 setCam(mp<1?prev:cur,cur,ease(mp),(cur===1?age:prevAge)*.006);
 if(cur===5||prev===5)embedFrame(cur===5?age:prevAge);
 crisp=(cur===6?clamp((mp-.8)/.2,0,1):prev===6&&mp<1?clamp(1-mp/.2,0,1):0)*(1-clamp(g*3,0,1));
 const fx=MUTATE[kind],sq=ease(sw),headW=came?0:1-ease(c1((T-2.3)/1.1));
 if(P.down)P.down+=dt;
 const to=states[cur],from=states[prev],morphing=mp<1,near=U*(P.down?.34:.11),near2=near*near;
 const k=150*dt,keep=Math.exp(-13*dt),M=48*D,loose=Math.exp(-2.2*dt),cool=dt*.55;
 for(let i=0;i<N;i++){
  to(i,T,B,age);let tx=B[0],ty=B[1],al=B[2],tone=B[3],dp=B[4];
  if(morphing){
   states[prev](i,T,A,prevAge);
   if(prev===2&&cur===3&&i>=TRACK){ // a gust crosses the map: contour grain blows off along the air and comes back as streaks
    const front=mp*1.55,xa=A[0]/W+.5,out=clamp((front-xa)/.22,0,1),gust=U*.14;
    if(out<1){const v=airAt(A[0],A[1]);tx=A[0]+v[0]*gust*out*out;ty=A[1]+v[1]*gust*out*out;al=A[2]*(1-out);tone=A[3];dp=A[4]}
    else{const inn=clamp((front-Math.max(xa,tx/W+.5)-.12)/.3,0,1),v=airAt(tx,ty),back=gust*(1-inn)*(1-inn);tx-=v[0]*back;ty-=v[1]*back;al*=inn;
     if(inn===0){X[i]=tx;Y[i]=ty;VX[i]=VY[i]=0}} // unseen, so it can jump
   }else{
   let p,py;
   if(prev===5&&cur===6){ // tabulate: every point finds its column, then its row
    p=ease(clamp(mp*2.1-S[i]*.5,0,1));py=ease(clamp(mp*2.1-.8-S[i]*.3,0,1))}
   else{const d=prev>=3&&cur>=4&&cur<6?0:Math.min(1,Math.hypot(PU[i]-SUM[0],PV[i]-SUM[1])*1.3);p=py=ease(clamp(mp*1.5-d*.5,0,1))}
   tx=A[0]+(tx-A[0])*p;ty=A[1]+(ty-A[1])*py;al=A[2]+(al-A[2])*py;tone=py<.5?A[3]:tone;dp=py<.5?A[4]:dp;
   if(i>=TRACK&&S[i]<.06)tone=Math.max(tone,Math.sin(p*Math.PI)*.9);
   }
  }
  if(flash>0&&g===0)tone=Math.max(tone,flash*.85);
  let stiff=1;
  if(g>0){
   if(isText(i)){
    const p=c1(g*1.7-DL[i]*.7);
    if(p>0){
     let bx=BX[i],by=BY[i];
     if(sw<1){const bump=Math.sin(sq*Math.PI)*U*.07*S[i],an=R[(i*9)%N]*TAU;bx=mix(OX[i],bx,sq)+Math.cos(an)*bump;by=mix(OY[i],by,sq)+Math.sin(an)*bump}
     fx(i,p,tx,ty,bx,by);tx=OUT[0];ty=OUT[1];
     al=mix(al,.95,c1(p*2))*(1-.995*lineO[LI[i]]);tone=Math.max(p>.5?0:Math.min(tone,1),Math.pow(Math.max(0,Math.sin(p*Math.PI)),.5),flash);stiff=1+2*p;
    }
   }else{al*=1-c1(g*1.5);tone=Math.max(tone,flash)}
  }
  if(T<3.6){
   const head=!came&&isHead(i);
   const q=ease(c1(T/1.7-R[(i*3)%N]*.3));
   if(head&&headW>0){tx=mix(tx,HX[i],headW);ty=mix(ty,HY[i],headW);al=mix(al,.9*(1-.85*ease(c1((T-1.5)/.8))),headW);stiff=2}
   tx=mix(SX[i],tx,q);ty=mix(SY[i],ty,q);
  }
  const hello=!came&&T<3.6&&isHead(i)&&headW>0; // grain still spelling a corner word is allowed inside its wall
  if(!hello)for(const w of WALLS)if(wall(w,tx,ty,M)){const push=M*Math.exp((NR[0]-M)/M)-NR[0];tx+=NR[1]*push;ty+=NR[2]*push;if(NR[0]<0)al*=Math.max(.06,1+NR[0]/M)} // bend round it
  let x=X[i],y=Y[i],vx=VX[i],vy=VY[i],h=H[i];
  const dx=x-P.x,dy=y-P.y,d2=dx*dx+dy*dy;
  if(d2<near2&&g===0){
   const d=Math.sqrt(d2)+1,f=1-d/near;
   if(P.down){ // whirl: pulled in and spun
    vx+=(-dy/d*26-dx/d*11)*f*U*.012*dt*60*(.4+S[i]);vy+=(dx/d*26-dy/d*11)*f*U*.012*dt*60*(.4+S[i]);h=Math.max(h,f*1.4)}
   else{vx+=(dx/d*U*.9+P.vx*30)*f*f*dt*9;vy+=(dy/d*U*.9+P.vy*30)*f*f*dt*9;h=Math.max(h,f)}
  }
  // a disturbed grain forgets its home for a moment, then finds it again
  const calm=1-Math.min(h,1)*.93,damp=h>.05?loose:keep;
  vx=(vx+(tx-x)*k*stiff*calm)*damp;vy=(vy+(ty-y)*k*stiff*calm)*damp;
  x+=vx*dt;y+=vy*dt;
  if(!hello){
   for(const w of WALLS)if(wall(w,x,y,0)){const d=-NR[0],vn=vx*NR[1]+vy*NR[2];x+=NR[1]*d*.6;y+=NR[2]*d*.6;if(vn<0){vx-=1.8*vn*NR[1];vy-=1.8*vn*NR[2]}} // bounce off it
   if(h>.05){if(Math.abs(x)>W/2&&x*vx>0)vx*=-.8;if(Math.abs(y)>Hh/2&&y*vy>0)vy*=-.8} // and off the screen's edges
  }
  X[i]=x;Y[i]=y;VX[i]=vx;VY[i]=vy;H[i]=h>cool?Math.min(h,1)-cool:0;
  buf[i*5]=X[i];buf[i*5+1]=Y[i];buf[i*5+2]=al;buf[i*5+3]=tone;buf[i*5+4]=g>0?9:dp;
 }
 P.vx*=.8;P.vy*=.8;ui();
 nc.style.opacity=crisp;
}

/* ---------- draw ---------- */
const sh=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s};
const link=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);return p};
const prog=link(`attribute vec4 a;attribute float d;uniform vec2 res;uniform float size;varying float al;varying float tone;
void main(){gl_Position=vec4(a.x/res.x*2.,-a.y/res.y*2.,d>8.?-.99:clamp(-d*.35-.012,-.98,.98),1.);gl_PointSize=size;al=a.z;tone=a.w;}`,
`precision mediump float;varying float al;varying float tone;void main(){vec3 c=mix(vec3(0.),vec3(0.,.443,.965),clamp(tone,0.,1.));gl_FragColor=vec4(c*al,al);}`);
const solid=link(`attribute vec3 p;uniform vec2 res;void main(){gl_Position=vec4(p.x/res.x*2.,-p.y/res.y*2.,clamp(-p.z*.35,-.97,.97),1.);}`,`precision mediump float;void main(){gl_FragColor=vec4(0.);}`);
const pb=gl.createBuffer(),mb=gl.createBuffer(),ib=gl.createBuffer(),idx=[];
for(let y=0;y<MH-1;y++)for(let x=0;x<MW-1;x++){const k=y*MW+x;idx.push(k,k+1,k+MW,k+1,k+MW+1,k+MW)}
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,buf.byteLength,gl.DYNAMIC_DRAW);
const la=gl.getAttribLocation(prog,'a'),ld=gl.getAttribLocation(prog,'d'),lp=gl.getAttribLocation(solid,'p');
gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);gl.depthFunc(gl.LEQUAL);
function draw(){
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 if(g===0&&(cur===1&&mp>.55||cur===2&&mp<1&&cam.pitch>.35)){
  buildMesh();gl.useProgram(solid);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.colorMask(false,false,false,false);
  gl.bindBuffer(gl.ARRAY_BUFFER,mb);gl.bufferData(gl.ARRAY_BUFFER,MESH,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);gl.disableVertexAttribArray(lp);gl.colorMask(true,true,true,true);
 }else gl.disable(gl.DEPTH_TEST);
 gl.useProgram(prog);gl.enable(gl.BLEND);gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferSubData(gl.ARRAY_BUFFER,0,buf);
 gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,4,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(ld);gl.vertexAttribPointer(ld,1,gl.FLOAT,false,20,16);
 gl.drawArrays(gl.POINTS,0,N);gl.disableVertexAttribArray(la);gl.disableVertexAttribArray(ld);
}
function resize(){
 D=Math.min(devicePixelRatio||1,2);W=cv.width=innerWidth*D;Hh=cv.height=innerHeight*D;U=Math.min(W,Hh);
 gl.viewport(0,0,W,Hh);makeWalls();
 for(const p of [prog,solid]){gl.useProgram(p);gl.uniform2f(gl.getUniformLocation(p,'res'),W,Hh)}
 gl.useProgram(prog);gl.uniform1f(gl.getUniformLocation(prog,'size'),Math.max(1,D*clamp(U/D/620,.9,1.5)));
}

Promise.all([fetch('/grain/superior.bin').then(r=>{if(!r.ok)throw new Error('no height data');return r.arrayBuffer()}),document.fonts.ready]).then(([bytes])=>{
 if(dead)return;
 H0=Float32Array.from(new Int16Array(bytes));
 resize();prepare();layField();typeset();
 on(window,'resize',()=>{resize();layField();typeset();headTargets();if(shown){fill(shown);sw=1}});
 states=DEFS.map(d=>d[1]);
 // grain starts scattered, or as whatever was on the page you came from
 for(let i=0;i<N;i++){const k=came?((S[(i*7)%N]*came.length/2)|0)*2:0;
  X[i]=SX[i]=came?came[k]*D-W/2+R[i]*2:(rnd()-.5)*W*1.1;Y[i]=SY[i]=came?came[k+1]*D-Hh/2+S[i]*2:(rnd()-.5)*Hh*1.1}
 headTargets();
 label();
 if(Q.has('t')){const end=+Q.get('t'),dt=1/30,run=s=>{for(let k=0;k<s;k+=dt)step(dt)};run(end); // a still: ?t=seconds, &open=blog
  if(Q.has('open')){show(Q.get('open'));run(+(Q.get('o')??2.2))}
  draw();root.dataset.still='1';return}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)held=true;
 let last=performance.now();
 (function frame(now){if(dead)return;const dt=clamp((now-last)/1000,0,1/30);last=now;if(dt>0){step(dt);draw()}raf=requestAnimationFrame(frame)})(last);
}).catch(e=>{console.error(e);if(!dead){root.classList.add('nogl')}});
return()=>{dead=true;cancelAnimationFrame(raf);clearTimeout(leave);ac.abort();nc.remove();panel.textContent='';words.forEach(w=>w.classList.remove('on'))};
}
