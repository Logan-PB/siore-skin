/* 첫 화면 애니메이션: 성분 톱니 -> 합체 -> 돋보기 -> 해부 -> 첫 화면 */
(()=>{
const $=i=>document.getElementById(i),cv=$('mo'),img=$('moimg'),col=$('mocol'),strip=$('mostrip'),again=$('moagain');
if(!cv)return;
const T0=250,CW=520,CH=470,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const c=cv.getContext('2d');let D=1;
const size=()=>{D=2;cv.width=CW*D;cv.height=CH*D};
const base=(document.currentScript&&document.currentScript.src||'mo/mo.js').replace(/[^/]*$/,'');
const names=['cap','neck','A','B','C','base','shell','lens','m0','m1','m2','m3','m4','m5','g0','g1','g2','g3','g4','g5','h0','h1','h2','h3','h4','h5'],S={};
const box={cap:[206,0],neck:[172,550],A:[146,733],B:[146,888],C:[146,1052],base:[146,1211],m0:[76,214],m1:[482,564],m2:[0,1015],m3:[512,1026],m4:[52,584],m5:[427,360]};
const load=n=>new Promise((r,j)=>{const i=new Image;i.onload=()=>{S[n]=i;r()};i.onerror=j;i.src=base+n+'.webp'});
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),seg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,p)=>a+(b-a)*p;
const io=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,out=p=>1-Math.pow(1-p,3),back=p=>1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2);
/* 합체했을 때 각 부품이 움직이는 거리(원본 그림 기준) */
const off={cap:547,neck:162,A:132,B:88,C:44,base:0};
const ORDER=['base','C','B','A','neck','cap'];
/* 톱니 */
const N=[14,12,13,15,17,14],U=7.1,TX=[['NMN'],['레티날'],['PDRN'],['히알루론산'],['나이아신','아마이드'],['펩타이드']],FS=[20,16,18,14.5,16,16];
const GP=[];{const st=[[83,62],[-78,62],[93,62],[-104,75],[108,60]],k=U/8;let x=128,y=70;GP.push([x,y]);st.forEach(s=>{x+=s[0];y+=s[1];GP.push([x,y])});
 const mx=175;GP.forEach((p,i)=>{p[0]=195+(p[0]-mx)*k;p[1]=T0+18+(p[1]-6)*k});
 for(let i=1;i<6;i++){const d=Math.hypot(GP[i][0]-GP[i-1][0],GP[i][1]-GP[i-1][1]),w=(N[i]+N[i-1])/2*U,a=Math.atan2(GP[i][1]-GP[i-1][1],GP[i][0]-GP[i-1][0]);const ex=[GP[i-1][0]+w*Math.cos(a)-GP[i][0],GP[i-1][1]+w*Math.sin(a)-GP[i][1]];for(let j=i;j<6;j++){GP[j][0]+=ex[0];GP[j][1]+=ex[1]}}}
const phase=f=>{const r=[f];for(let i=1;i<6;i++){const th=Math.atan2(GP[i][1]-GP[i-1][1],GP[i][0]-GP[i-1][0]),t1=2*Math.PI/N[i-1],t2=2*Math.PI/N[i];const p1=(th-r[i-1])/t1;r.push(th+Math.PI-(.5-p1)*t2)}return r};
const PART=['cap','neck','A','B','C','base'];
/* 튀어나오는 성분 */
const POP=[['NMN','A',-1,0,'coral'],['PDRN','A',1,.1,'coral'],['나이아신아마이드','B',-1,.2,'amber'],['레티날','B',1,.3,'amber'],['히알루론산','C',-1,.4,'pink'],['펩타이드','C',1,.5,'pink']];
const HB={coral:'h0',amber:'h1',pink:'h2'},CY={A:815,B:975,C:1140};
/* 1: 톱니-합체-돋보기-해부 / 2: 본체에서 바로 해부 / 3: 돋보기 속 톱니 */
const V={1:{step:.2,fly:1.4,snap:2.05,shut:2.55,lens:2.5,lensE:3.75,open:3.7,hold:5.6,end:6.3},
2:{step:.2,fly:-3,snap:-2,shut:-1,lens:-9,lensE:-8,open:.75,hold:2.9,end:3.6,intro:1},
3:{step:.2,fly:-3,snap:-2,shut:-1,lens:.35,lensE:3.35,open:3.2,hold:5.2,end:5.9,intro:1,big:1}};
const E={...V[window.MOV||3]};
const cam={x:195,y:470,s:.44,my:988};
const P=(nx,ny)=>[cam.x+(nx-308)*cam.s,cam.y+(ny-cam.my)*cam.s];
function sprite(n,dy=0,dx=0,sx=1){const b=box[n],im=S[n],[x,y]=P(b[0],b[1]+dy);const w=im.width*cam.s,h=im.height*cam.s;c.save();c.translate(x+w/2+dx,y+h/2);c.scale(sx,1);c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
function cap(dy,a){/* 뚜껑은 앞, 스포이드는 뒤 */const im=S.cap,b=box.cap,[x,y]=P(b[0],b[1]+dy),k=cam.s,cut=262;
 return{back(){c.drawImage(im,0,cut,im.width,im.height-cut,x,y+cut*k,im.width*k,(im.height-cut)*k)},front(){c.drawImage(im,0,0,im.width,cut+14,x,y,im.width*k,(cut+14)*k)}}}
function bottle(ex,shell,open,t){/* ex: 부품별 벌어짐 */
 const o=n=>off[n]*(1-ex[n]),fl=(i)=>ex.f*Math.sin(t*1.5+i*.9)*5,cp=cap(o('cap')+fl(0));
 cp.back();
 sprite('base',o('base')+fl(5));sprite('C',o('C')+fl(4));sprite('B',o('B')+fl(3));sprite('A',o('A')+fl(2));
 if(shell>0){const im=S.shell,h=1212+40-(733+132)+44,[x,y]=P(146,733+132-8);const w=324*cam.s,H=h*cam.s*1.02;
  for(const d of[-1,1]){c.save();c.globalAlpha=shell*(1-seg(open,.55,1));const mx=x+w/2;c.translate(mx+d*out(open)*95*cam.s*2.2,y+H/2);c.rotate(d*out(open)*.16);
   c.beginPath();c.rect(d<0?-w/2-2:0,-H/2-20,w/2+2,H+40);c.clip();c.drawImage(im,-w/2,-H/2,w,H);
   if(open<.02&&d>0){}c.restore()}}
 sprite('neck',o('neck')+fl(1));cp.front()}
function mole(p,t,f){/* 분자들 */for(let i=0;i<6;i++){const n='m'+i,b=box[n],im=S[n],q=out(seg(p,i*.05,.7+i*.05));if(q<=0)continue;const cx=b[0]+im.width/2,cy=b[1]+im.height/2;const [x0,y0]=P(308,950),[x1,y1]=P(cx,cy);const k=cam.s*mix(.2,1,q);c.save();c.globalAlpha*=cl(q*3);c.translate(mix(x0,x1,q),mix(y0,y1,q)+f*Math.sin(t*1.2+i*1.7)*3);c.rotate((1-q)*2.5*(i%2?1:-1)+f*Math.sin(t*.7+i)*.1);c.drawImage(im,-im.width*k/2,-im.height*k/2,im.width*k,im.height*k);c.restore()}}
const font=(s,w=800)=>c.font=`${w} ${s}px Pretendard,'Apple SD Gothic Neo',sans-serif`;
function rr(x,y,w,h,r){c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)}
function gears(t){const rot=phase(t*1.15),fly=t>E.fly;
 for(let i=0;i<6;i++){const a=back(seg(t,i*E.step,i*E.step+.42));if(t<i*E.step)continue;
  const q=seg(t,E.fly+i*.03,E.fly+i*.03+.5),p=io(q);let[x,y]=GP[i];const n=PART[i];
  if(q>=.5)continue;
  const b=box[n],im=S[n],save={...cam};const[tx,ty]=P(b[0]+im.width/2,b[1]+im.height/2);x=mix(x,tx,p);y=mix(y,ty,p);
  const R=(N[i]/2+1.27)*U*a*(1-p*.5),sx=Math.cos(p*Math.PI);c.save();c.translate(x,y);c.scale(Math.max(.03,sx),1);
  c.drawImage(SH(),-R*1.25,-R*1.25+9,R*2.5,R*2.5);c.save();c.rotate(rot[i]);
  /* 그림자는 회전과 무관하게 아래로 */c.drawImage(S['g'+i],-R,-R,2*R,2*R);c.restore();c.drawImage(S['h'+i],-R,-R,2*R,2*R);
  c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';font(FS[i]*Math.max(.01,a)*(1-p*.5));const L=TX[i],lh=FS[i]*1.12*(1-p*.5);L.forEach((s,j)=>c.fillText(s,0,(j-(L.length-1)/2)*lh+1));c.restore()}
 if(fly)for(const n of ORDER){const i=PART.indexOf(n),q=seg(t,E.fly+i*.03,E.fly+i*.03+.5),p=io(q);if(q<.5)continue;const b=box[n],im=S[n],[tx,ty]=P(b[0]+im.width/2,b[1]+im.height/2);sprite(n,(mix(GP[i][1],ty,p)-ty)/cam.s,mix(GP[i][0],tx,p)-tx,Math.max(.03,-Math.cos(p*Math.PI)))}}
let sh;const SH=()=>{if(sh)return sh;sh=document.createElement('canvas');sh.width=sh.height=200;const k=sh.getContext('2d'),g=k.createRadialGradient(100,100,55,100,100,98);g.addColorStop(0,'rgba(140,50,20,.30)');g.addColorStop(.45,'rgba(140,50,20,.16)');g.addColorStop(1,'rgba(140,50,20,0)');k.fillStyle=g;k.fillRect(0,0,200,200);return sh};
function biglens(t){const p=seg(t,E.lens,E.lensE);if(p<=0||p>=1)return;const e=io(seg(p,0,.2)),x_=io(seg(p,.86,1)),s=io(seg(p,.2,.84));
 const R=mix(70,122,e)*mix(1,.7,x_),x=mix(mix(520,192,e),540,x_),y=mix(mix(330,455,e),380,x_);
 c.drawImage(SH(),x-R*1.35,y-R*1.35+12,R*2.7,R*2.7);c.save();c.beginPath();c.arc(x,y,R*.96,0,7);c.clip();const g=c.createRadialGradient(x-30,y-40,10,x,y,R);g.addColorStop(0,'#FFF6F1');g.addColorStop(1,'#FFBFA2');c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R);
 const z=1.02;c.translate(x,y);c.scale(z,z);c.translate(-195,-mix(GP[0][1]+46,GP[5][1]-46,s));const rot=phase(t*1.5);
 for(let i=0;i<6;i++){const r=(N[i]/2+1.27)*U,[a,b]=GP[i];c.save();c.translate(a,b);c.drawImage(SH(),-r*1.25,-r*1.25+9,r*2.5,r*2.5);c.save();c.rotate(rot[i]);c.drawImage(S['g'+i],-r,-r,2*r,2*r);c.restore();c.drawImage(S['h'+i],-r,-r,2*r,2*r);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';font(FS[i]);const L=TX[i];L.forEach((w,j)=>c.fillText(w,0,(j-(L.length-1)/2)*FS[i]*1.12+1));c.restore()}
 c.restore();c.save();c.beginPath();c.arc(x,y,R*.93,0,7);c.clip();const h=c.createLinearGradient(x-R,y-R,x+R,y+R);h.addColorStop(0,'rgba(255,255,255,.5)');h.addColorStop(.26,'rgba(255,255,255,0)');h.addColorStop(1,'rgba(140,50,20,.12)');c.fillStyle=h;c.fillRect(x-R,y-R,2*R,2*R);c.restore();
 const W=R*3.24;c.drawImage(S.lens,x-W*1.12/3.24,y-W*1.12/3.24,W,W)}
function lens(t){if(E.big)return biglens(t);const p=seg(t,E.lens,E.lensE);if(p<=0||p>=1)return;const e=io(seg(p,0,.24)),x_=io(seg(p,.86,1));
 const s=seg(p,.16,.88);let x=mix(470,195,e),y=mix(330,455,e);if(p>.16){y=mix(455,585,.5-.5*Math.cos(s*Math.PI));x=195+Math.sin(s*Math.PI*2)*26}x=mix(x,480,x_);
 const R=66;c.drawImage(SH(),x-R*1.35,y-R*1.35+10,R*2.7,R*2.7);c.save();c.beginPath();c.arc(x,y,R*.96,0,7);c.clip();const g=c.createRadialGradient(x-20,y-24,8,x,y,R);g.addColorStop(0,'#FFF4EE');g.addColorStop(1,'#FFC0A4');c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R);
 const z=1.75;c.translate(x,y);c.scale(z,z);c.translate(-x,-y);bottle({cap:0,neck:0,A:0,B:0,C:0,base:0,f:0},0,0,t);
 for(let i=0;i<9;i++){const k=['m1','m4','m2','m3','m0'][i%5],im=S[k],[bx,by]=P(210+((i*83)%200),900+((i*137)%300)),q=.17;c.save();c.globalAlpha=.95;c.translate(bx+Math.sin(t*1.6+i)*5,by+Math.cos(t*1.3+i*2)*5);c.rotate(t*.6+i);c.drawImage(im,-im.width*q/2,-im.height*q/2,im.width*q,im.height*q);c.restore()}
 c.restore();c.save();c.beginPath();c.arc(x,y,R*.93,0,7);c.clip();const h=c.createLinearGradient(x-R,y-R,x+R,y+R);h.addColorStop(0,'rgba(255,255,255,.55)');h.addColorStop(.32,'rgba(255,255,255,.06)');h.addColorStop(1,'rgba(140,50,20,.12)');c.fillStyle=h;c.fillRect(x-R,y-R,2*R,2*R);c.restore();
 /* 돋보기 틀: 그림 안 렌즈 중심 = (1.12/3.24) */const W=R*3.24;c.save();c.drawImage(S.lens,x-W*1.12/3.24,y-W*1.12/3.24,W,W);c.restore()}
function pops(t){const o=E.open+.35,f=1-seg(t,E.hold,E.hold+.3);if(t<o||f<=0)return;
 POP.forEach(([s,n,d,dl,h])=>{const q=seg(t,o+dl,o+dl+.5);if(q<=0)return;const p=back(q),up=d<0?0:26;const[x0,y0]=P(308+d*60,CY[n]),x1=195+d*mix(40,118,p),y1=y0-14+up*p;
  c.save();c.globalAlpha=f*cl(q*4);c.strokeStyle='#C2340F';c.lineWidth=1.5;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.fillStyle='#C2340F';c.beginPath();c.arc(x0,y0,3.2,0,7);c.fill();
  c.translate(x1,y1);const k=Math.max(.05,mix(.3,1,p));c.scale(k,k);font(s.length>6?14:16);const w=c.measureText(s).width+(s.length>6?18:26);c.fillStyle='rgba(140,50,20,.18)';rr(-w/2+1,-12,w-2,34,17);c.fill();c.fillStyle={coral:'#C2340F',amber:'#9A4E00',pink:'#B23B2A'}[h];rr(-w/2,-17,w,34,17);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,1);c.restore()})}
function tags(a){/* 마지막 화면: 층마다 성분 이름 */if(a<=0)return;[['NMN','A'],['PDRN','B'],['펩타이드','C']].forEach(([s,n],i)=>{const q=back(seg(a,i*.2,.6+i*.2));if(a<=i*.2)return;const[x,y]=P(306,CY[n]+8);c.save();c.translate(x,y);c.scale(q,q);font(14);const w=c.measureText(s).width+16;c.fillStyle='rgba(255,255,255,.94)';rr(-w/2,-11.5,w,23,11.5);c.fill();c.fillStyle='#8F2508';c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,1);c.restore()})}
function draw(t){c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,CW,CH);c.translate(0,-T0);
 const F={x:290.3,y:489.2,s:.3126,my:714};
 if(t<E.snap){Object.assign(cam,{x:195,y:474,s:.29,my:714});gears(t)}
 else{const j=io(seg(t,E.snap,E.shut)),o=out(seg(t,E.open+.1,E.open+.95)),m=io(seg(t,E.hold,E.end));
  cam.s=mix(mix(.29,.44,j),.3,o);cam.my=mix(mix(714,988,j),714,o);cam.x=195;cam.y=mix(mix(474,468,j),478,o);
  cam.s=mix(cam.s,F.s,m);cam.x=mix(cam.x,F.x,m);cam.y=mix(cam.y,F.y,m);
  const ex={f:seg(t,E.open+1,E.open+2)};PART.forEach((n,i)=>{const k=(5-i)*.045,a=back(seg(t,E.snap+k,E.snap+k+.36)),b=back(seg(t,E.open+.12+(5-i)*.02,E.open+.75+(5-i)*.02));ex[n]=t<E.open?1-a:b});
  c.save();if(t>E.open){mole(seg(t,E.open+.15,E.open+1.3),t,ex.f)}
  if(E.intro&&t<.6){const q=back(seg(t,0,.5));c.globalAlpha=cl(t*6);c.translate(195,664);c.scale(mix(1.08,1,q),mix(.86,1,q));c.translate(-195,-664-(1-out(seg(t,0,.35)))*60)}bottle(ex,seg(t,E.shut-.2,E.shut+.1),seg(t,E.open,E.open+.5),t);c.restore();
  lens(t);pops(t);tags(seg(t,E.end-.1,E.end+.7))}
 const v=seg(t,E.hold+.25,E.end+.1);col.style.opacity=v;col.style.transform=`translateX(${(1-out(v))*-18}px)`;col.style.visibility=v>0?'visible':'hidden';
 const s=seg(t,.1,.3)*(1-seg(t,E.open-.35,E.open-.05));strip.style.opacity=s;strip.style.visibility=s>0?'visible':'hidden';again.hidden=t<E.end+.5}
let t0=0,raf=0,on=false,seen=true;
const now=()=>performance.now()/1000;
const loop=()=>{raf=0;if(!on)return;draw(now()-t0);if(seen&&!document.hidden)raf=requestAnimationFrame(loop)};
const kick=()=>{if(on&&!raf)raf=requestAnimationFrame(loop)};
const play=()=>{t0=now();on=true;kick()},end=()=>{if(now()-t0<E.end){t0=now()-E.end;kick()}};
const giveup=()=>{cv.hidden=true;img.style.visibility='visible';col.style.cssText+=';opacity:1;transform:none;visibility:visible';strip.style.visibility='hidden'};
if(still){giveup();return}
size();let dead=false;const lim=setTimeout(()=>{dead=true;giveup()},4000);
Promise.all([...names.map(load),document.fonts?document.fonts.load("800 16px Pretendard",'가'):0]).then(()=>{clearTimeout(lim);if(dead)return;
 window.moDraw=draw;window.moSet=v=>{for(const k in E)delete E[k];Object.assign(E,V[v])};window.moPlay=v=>{moSet(v);play()};window.moStop=()=>{on=false};
 /* 들어올 때마다 자동 재생. 화면이 실제로 보이는 순간 시작 */
 let began=false;const begin=()=>{if(!began&&seen&&!document.hidden){began=true;play()}else kick()};seen=false;
 cv.addEventListener('click',end);again.addEventListener('click',play);
 new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen)begin()}).observe(cv);
 document.addEventListener('visibilitychange',begin);
 addEventListener('pageshow',e=>{if(e.persisted&&seen)play()});
}).catch(e=>{console.warn('mo',e&&(e.type?e.target.src:e));clearTimeout(lim);giveup()});
})();
