// @ts-nocheck
// The home page: one set of grains that moves between five visuals and turns into
// the content of whichever corner word you reach for. Returns a function that stops it.
export function startGrain(root, PANELS) {
const Q=new URLSearchParams(location.search);
const cv=root.querySelector('canvas'),gl=cv.getContext('webgl',{antialias:false,preserveDrawingBuffer:true});
if(!gl){root.classList.add('nogl');return()=>{}}
const ac=new AbortController(),on=(t,type,fn)=>t.addEventListener(type,fn,{signal:ac.signal});
let dead=false,raf=0;
const TAU=Math.PI*2,clamp=(x,a,b)=>x<a?a:x>b?b:x,ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const gauss=()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(TAU*rnd());

const N=Math.min(innerWidth,innerHeight)<500?45000:120000;
// each grain: position, velocity, heat (how disturbed), two fixed random numbers
const X=new Float32Array(N),Y=new Float32Array(N),VX=new Float32Array(N),VY=new Float32Array(N),H=new Float32Array(N),R=new Float32Array(N),S=new Float32Array(N);
const buf=new Float32Array(N*4);
for(let i=0;i<N;i++){R[i]=rnd();S[i]=rnd()}

/* ---------- the picture every state borrows from: three jagged ridges ---------- */
function makeRidge(peaks,rough){
 const n=1025,r=new Float32Array(n);
 for(let i=0;i<n;i++){const u=i/(n-1);let k=1;while(k<peaks.length-1&&peaks[k][0]<u)k++;const[a,va]=peaks[k-1],[b,vb]=peaks[k];r[i]=va+(vb-va)*(u-a)/(b-a)}
 for(let step=64,amp=rough;step>=2;step/=2,amp*=.56){const d=[];for(let i=0;i<=n-1;i+=step)d.push((rnd()-.5)*amp);
  for(let i=0;i<n;i++){const k=(i/step)|0,f=i/step-k;r[i]+=d[k]+((d[k+1]??d[k])-d[k])*f}}
 return r;
}
const RIDGES=[
 makeRidge([[0,.62],[.09,.44],[.16,.55],[.31,.19],[.41,.46],[.52,.36],[.66,.11],[.77,.47],[.87,.29],[1,.54]],.07),
 makeRidge([[0,.58],[.13,.72],[.24,.49],[.38,.74],[.55,.56],[.64,.73],[.82,.52],[.93,.7],[1,.6]],.06),
 makeRidge([[0,.82],[.18,.76],[.34,.9],[.52,.79],[.7,.91],[.86,.8],[1,.86]],.04)];
const ridge=(u,k)=>RIDGES[k][(u*1024)|0];
function ink(u,v){
 for(let k=2;k>=0;k--){const r=ridge(u,k),d=v-r;if(d<0)continue;
  if(k===2)return .8+.17*Math.sin(u*29+Math.sin(v*23)*3)*Math.sin(v*37+u*11);
  const lit=ridge(Math.min(1,u+.006),k)>r?1:.5; // one face of every peak sits in shadow
  return (k?.16:.07)+(k?.8:.72)*lit*Math.exp(-d/(k?.075:.095));}
 return .004;
}

/* ---------- states: each returns a function (i,t,out) -> out=[x,y,alpha,tone] ---------- */
let W,Hh,U,D; // canvas size, short side, pixel ratio

function samplePicture(){
 const u=new Float32Array(N),v=new Float32Array(N);
 for(let i=0;i<N;){const a=rnd(),b=rnd();if(rnd()<Math.pow(ink(a,b),1.5)){u[i]=a;v[i]=b;i++}}
 return[u,v];
}
function mountainState(){
 const[u,v]=samplePicture(),nx=new Float32Array(N),ny=new Float32Array(N);
 for(let i=0;i<N;i++){nx[i]=gauss();ny[i]=gauss()}
 return(i,t,o,age)=>{ // sharp, then one short breath of noise before it leaves
  const n=Math.pow(Math.max(0,Math.sin((age-6)*1.25)),3)*.03*U;
  o[0]=(u[i]-.5)*W+nx[i]*n;o[1]=(v[i]-.5)*Hh+ny[i]*n;o[2]=.6;o[3]=0};
}
// six dimensions squeezed down to one, an axis at a time, then unfolded
function compressState(){
 const DIM=6,a=new Uint8Array(N),axis=new Uint8Array(N),f=new Float32Array(N),jx=new Float32Array(N),jy=new Float32Array(N);
 for(let i=0;i<N;i++){const dot=R[i]<.14;axis[i]=(rnd()*DIM)|0;a[i]=(rnd()*64)|0;f[i]=dot?0:rnd();const j=dot?Math.abs(gauss())*.006:(rnd()-.5)*.0024,an=rnd()*TAU;jx[i]=Math.cos(an)*j;jy[i]=Math.sin(an)*j}
 const GONE=[2.6,7.0,3.5,4.4,5.3,6.1],C=new Float32Array(DIM),FIT=[0,0],CX=new Float32Array(DIM),SY_=new Float32Array(DIM);let seen=-1,seenT=-1,sc=1;
 return(i,t,o,age)=>{
  if(age!==seen||t!==seenT){seen=age;seenT=t;const back=ease(clamp((age-8.2)/1.6,0,1));let sum=0;
   for(let k=0;k<DIM;k++){const c=k===0?1:1-ease(clamp((age-GONE[k])/.7,0,1))*(1-back);C[k]=c;sum+=c;const th=k*Math.PI/DIM+t*.09*(k%3-1)+t*.05;CX[k]=Math.cos(th);SY_[k]=Math.sin(th)}
   let ex=0,ey=0;for(let k=0;k<DIM;k++){ex+=Math.abs(C[k]*CX[k]);ey+=Math.abs(C[k]*SY_[k])}FIT[0]=Math.min(W*.4/(ex||1),Hh*.8/(ex||1));sc=Math.min(Hh*.39/(ey||1),FIT[0]);}
  let x=0,y=0;const v=a[i],ax=axis[i];
  for(let k=0;k<DIM;k++){const c=k===ax?f[i]*2-1:(v>>k&1?1:-1);x+=c*C[k]*CX[k];y+=c*C[k]*SY_[k]}
  const next=age<8.2&&ax>0&&age>GONE[ax]-.8&&C[ax]>.02; // the axis about to be lost turns blue
  o[0]=x*sc*Math.min(1.45,W/Hh)*.9+jx[i]*U;o[1]=y*sc+jy[i]*U;o[2]=f[i]===0?.6:.3;o[3]=next?1:0};
}
const WELLS=[[-.62,-.45,1,.34],[.36,.2,1.25,.42],[-.2,.52,.75,.3],[.66,-.55,.6,.25],[-.06,-.3,.6,.28],[-.76,.5,.7,.3],[.8,.56,.65,.28]];
let AS=1.6; // screen shape the landscape was drawn for
function loss(x,y){
 let f=.11*Math.sin(2.3*x+1)*Math.cos(2.9*y)+.07*Math.sin(3.7*y-2.1*x),gx=.253*Math.cos(2.3*x+1)*Math.cos(2.9*y)-.147*Math.cos(3.7*y-2.1*x),gy=-.319*Math.sin(2.3*x+1)*Math.sin(2.9*y)+.259*Math.cos(3.7*y-2.1*x);
 for(const[a,b,d,s]of WELLS){const dx=x-a*AS,dy=y-b,e=d*Math.exp(-(dx*dx+dy*dy)/(s*s));f-=e;gx+=e*2*dx/(s*s);gy+=e*2*dy/(s*s)}
 return[f,gx,gy];
}
function descentState(){
 AS=clamp(W/Hh,.6,2.4);
 const px=new Float32Array(N),py=new Float32Array(N),tx=new Float32Array(N),ty=new Float32Array(N),M=16,PER=300;
 for(let i=M*PER,tries=0;i<N;){
  let x=(rnd()*2-1)*AS,y=rnd()*2-1,f,gx,gy;[f]=loss(x,y);const L=Math.round(f/.075)*.075;
  for(let k=0;k<5;k++){[f,gx,gy]=loss(x,y);const g=gx*gx+gy*gy+1e-6,st=clamp((f-L)/g,-.1,.1);x-=st*gx;y-=st*gy}
  [f,gx,gy]=loss(x,y);if((Math.abs(f-L)>.004||Math.abs(x)>AS*1.02||Math.abs(y)>1.02)&&++tries<N*4)continue;
  const m=Math.hypot(gx,gy)+1e-6;px[i]=x;py[i]=y;tx[i]=-gy/m;ty[i]=gx/m;i++;
 }
 const paths=[];for(let m=0;m<M;m++){let x=(rnd()*1.7-.85)*AS,y=rnd()*1.6-.8,vx=0,vy=0;const p=[];
  for(let k=0;k<240;k++){const[,gx,gy]=loss(x,y);vx=vx*.94-gx*.0007;vy=vy*.94-gy*.0007;x+=vx;y+=vy;p.push(x,y)}paths.push(p)}
 return(i,t,o,age)=>{
  const sx=W/2/AS,sy=Hh/2;
  if(i<M*PER){const m=(i/PER)|0,p=paths[m],head=clamp(age*24-m*4,0,239),trail=R[i]<.55?0:Math.pow(S[i],2)*60;
   const k=(clamp(head-trail,0,239)|0)*2,r=trail?0:Math.sqrt(S[i])*U*.008;
   o[0]=p[k]*sx+Math.cos(R[i]*99)*r;o[1]=p[k+1]*sy+Math.sin(R[i]*99)*r;o[2]=trail?.45:.85;o[3]=2}
  else{const w=Math.sin(t*.7+R[i]*TAU)*.022;o[0]=(px[i]+tx[i]*w)*sx;o[1]=(py[i]+ty[i]*w)*sy;o[2]=.26;o[3]=0}};
}
function matrixState(){
 const COLS=Math.max(16,Math.round(W/D/32)),ROWS=Math.max(14,Math.round(Hh/D/28)),[u,v]=samplePicture(),dx=new Float32Array(N),dy=new Float32Array(N);
 const CW=44,CH=44,glyph={};
 const c=document.createElement('canvas');c.width=CW;c.height=CH;const x=c.getContext('2d',{willReadFrequently:true});
 x.font='30px '+(getComputedStyle(root).getPropertyValue('--font-geist-mono')||'ui-monospace');x.textAlign='center';x.textBaseline='middle';
 const pts=s=>{if(glyph[s])return glyph[s];x.clearRect(0,0,CW,CH);x.fillText(s,22,23);const d=x.getImageData(0,0,CW,CH).data,p=[];for(let k=0;k<CW*CH;k++)if(d[k*4+3]>110)p.push(k);return glyph[s]=p};
 for(let i=0;i<N;i++){
  const cx=(u[i]*COLS)|0,cy=(v[i]*ROWS)|0,val=Math.round(ink((cx+.5)/COLS,(cy+.5)/ROWS)*99);
  const p=pts(String(val).padStart(2,'0')),k=p[(rnd()*p.length)|0];
  dx[i]=(cx+(k%CW+rnd())/CW)/COLS;dy[i]=(cy+(((k/CW)|0)+rnd())/CH)/ROWS;
 }
 return(i,t,o,age)=>{
  const sw=clamp(.5-.62*Math.cos(Math.max(0,age-.8)*.75),0,1),num=clamp((sw-u[i])*14,0,1);
  o[0]=(u[i]+(dx[i]-u[i])*num-.5)*W;o[1]=(v[i]+(dy[i]-v[i])*num-.5)*Hh;o[2]=.34+num*.2;o[3]=0};
}
const flow=(x,y)=>Math.sin(x*3.1+Math.sin(y*2.3))*1.7+Math.cos(y*3.7-x*1.3)*1.3;
function windState(){
 const L=1400,K=90,p=new Float32Array(L*K*2);
 for(let l=0;l<L;l++){let x=(rnd()*2-1)*1.0,y=(rnd()*2-1)*.65;for(let k=0;k<K;k++){const a=flow(x,y);x+=Math.cos(a)*.006;y+=Math.sin(a)*.006;p[(l*K+k)*2]=x;p[(l*K+k)*2+1]=y}}
 return(i,t,o)=>{
  const l=i%L,tail=S[i]*S[i]*34,head=(t*22+(l*37)%K)%K,k=head-tail;
  const j=(l*K+(((k%K)+K)%K|0))*2;o[0]=p[j]*W*.52;o[1]=p[j+1]*Hh*.8;
  o[2]=k<0?0:(1-tail/34)*.5*Math.min(1,(K-head)/14);o[3]=0};
}

const DEFS=[
 ['finding the valleys',descentState],
 ['mountains',mountainState],
 ['six dimensions to one',compressState],
 ['an image is only numbers',matrixState],
 ['a vector field',windState]];

/* ---------- the loop, and the three ways one state bends into the next ---------- */
const HOLD=[8,8,10,8,7],MORPH=2.8,VERBS=['diffuse','bend','blow'];
let states=[],cur=0,prev=0,age=0,prevAge=0,mp=1,verb=0,T=0,held=false;
const nav=root.querySelector('nav');
nav.textContent='';
DEFS.forEach((d,k)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',d[0]);b.onclick=()=>go(k);nav.appendChild(b)});
function label(){[...nav.children].forEach((b,k)=>b.className=k===cur?'on':'')}
function go(k){k=(k+DEFS.length)%DEFS.length;if(k===cur&&mp>=1)return;prev=cur;prevAge=age;cur=k;age=0;mp=0;verb=(verb+1)%3;label()}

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
 if(wasUp){OX.set(X);OY.set(Y);sw=0}else{kind=cur;sw=1}
 open=shown=name;flash=1;fill(name);words.forEach(w=>w.classList.toggle('on',w.dataset.p===name));
}
function hide(){open=null;leave=0;words.forEach(w=>w.classList.remove('on'))}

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
 const intro=ease(c1((T-1.5)/.8));words.forEach(w=>w.style.opacity=intro);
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
const A=[0,0,0,0],B=[0,0,0,0];
function step(dt){
 T+=dt;age+=dt;prevAge+=dt;
 if(mp<1)mp=Math.min(1,mp+dt/MORPH);else if(!held&&!P.down&&!open&&g===0&&age>HOLD[cur])go(cur+1);
 g=open?Math.min(1,g+dt/1.7):Math.max(0,g-dt/1.3);if(sw<1)sw=Math.min(1,sw+dt/1.1);if(g===0)shown=null;
 flash=Math.max(0,flash-dt/.6);
 const fx=MUTATE[kind],sq=ease(sw),headW=1-ease(c1((T-2.3)/1.1));
 if(P.down)P.down+=dt;
 const to=states[cur],from=states[prev],morphing=mp<1,near=U*(P.down?.34:.11),near2=near*near;
 const k=150*dt,keep=Math.exp(-13*dt),M=48*D,loose=Math.exp(-2.2*dt),cool=dt*.55;
 for(let i=0;i<N;i++){
  to(i,T,B,age);let tx=B[0],ty=B[1],al=B[2],tone=B[3];
  if(morphing){
   const p=ease(clamp(mp*1.45-R[i]*.45,0,1)),bump=Math.sin(p*Math.PI);
   from(i,T,A,prevAge);
   tx=A[0]+(tx-A[0])*p;ty=A[1]+(ty-A[1])*p;al=A[2]+(al-A[2])*p;tone=p<.5?A[3]:tone;
   if(S[i]<.4)tone=Math.max(tone,bump*.9);
   if(verb===0){const r=bump*U*.16*S[i],a=R[(i*13)%N]*TAU;tx+=Math.cos(a)*r;ty+=Math.sin(a)*r}
   else if(verb===1){const th=bump*.7,c=Math.cos(th),s=Math.sin(th),x=tx+ty*bump*.55;tx=x*c-ty*s;ty=x*s+ty*c}
   else{const a=flow(tx/U*1.6,ty/U*1.6),r=bump*U*.13*(.6+S[i]*.4);tx+=Math.cos(a)*r;ty+=Math.sin(a)*r}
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
   const q=ease(c1(T/1.7-R[(i*3)%N]*.3));
   if(isHead(i)&&headW>0){tx=mix(tx,HX[i],headW);ty=mix(ty,HY[i],headW);al=mix(al,.9*(1-.85*ease(c1((T-1.5)/.8))),headW);stiff=2}
   tx=mix(SX[i],tx,q);ty=mix(SY[i],ty,q);
  }
  const hello=T<3.6&&isHead(i)&&headW>0; // grain still spelling a corner word is allowed inside its wall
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
  buf[i*4]=X[i];buf[i*4+1]=Y[i];buf[i*4+2]=al;buf[i*4+3]=tone;
 }
 P.vx*=.8;P.vy*=.8;ui();
}

/* ---------- draw ---------- */
const sh=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s};
const prog=gl.createProgram();
gl.attachShader(prog,sh(gl.VERTEX_SHADER,`attribute vec4 a;uniform vec2 res;uniform float size;varying float al;varying float tone;
void main(){gl_Position=vec4(a.x/res.x*2.,-a.y/res.y*2.,0.,1.);gl_PointSize=a.w>1.5?size*1.35:size;al=a.z;tone=a.w;}`));
gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,`precision mediump float;varying float al;varying float tone;
void main(){vec3 c=mix(vec3(0.),vec3(0.,.443,.965),clamp(tone,0.,1.));gl_FragColor=vec4(c*al,al);}`));
gl.linkProgram(prog);gl.useProgram(prog);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,buf.byteLength,gl.DYNAMIC_DRAW);
const loc=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,4,gl.FLOAT,false,0,0);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
function draw(){gl.clear(gl.COLOR_BUFFER_BIT);gl.bufferSubData(gl.ARRAY_BUFFER,0,buf);gl.drawArrays(gl.POINTS,0,N)}
function resize(){
 D=Math.min(devicePixelRatio||1,2);W=cv.width=innerWidth*D;Hh=cv.height=innerHeight*D;U=Math.min(W,Hh);
 gl.viewport(0,0,W,Hh);makeWalls();
 gl.uniform2f(gl.getUniformLocation(prog,'res'),W,Hh);
 gl.uniform1f(gl.getUniformLocation(prog,'size'),Math.max(1,D*clamp(U/D/560,.9,1.7)));
 draw();
}

document.fonts.ready.finally(()=>{
 if(dead)return;
 resize();on(window,'resize',()=>{resize();if(states.length){headTargets();if(shown){fill(shown);sw=1}}});
 states=DEFS.map(d=>d[1]());
 for(let i=0;i<N;i++){X[i]=SX[i]=(rnd()-.5)*W*1.1;Y[i]=SY[i]=(rnd()-.5)*Hh*1.1}
 headTargets();
 label();
 if(Q.has('t'))return setTimeout(()=>{resize();headTargets(); // deterministic still: ?t=seconds, &open=blog&o=seconds after opening, &then=work&o2=s, &poke=1
  const end=+Q.get('t'),dt=1/30,run=s=>{for(let k=0;k<s;k+=dt)step(dt)};run(end);
  if(Q.has('open')){show(Q.get('open'));run(+(Q.get('o')??2.2))}
  if(Q.has('then')){show(Q.get('then'));run(+(Q.get('o2')??2.2))}
  if(Q.has('poke')){burst(-U*.1,0,U*3);run(7*dt)}
  draw();
 },400);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)held=true;
 let last=performance.now();
 (function frame(now){if(dead)return;const dt=clamp((now-last)/1000,0,1/30);last=now;if(dt>0){step(dt);draw()}raf=requestAnimationFrame(frame)})(last);
});
return()=>{dead=true;cancelAnimationFrame(raf);clearTimeout(leave);ac.abort();panel.textContent='';words.forEach(w=>w.classList.remove('on'))};
}
