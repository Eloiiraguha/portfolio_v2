/* ========================================================
   SPACE
   The telescope (Long vision) and the space probe (Searching for new worlds).
   ======================================================== */
/* telescope */
const tube=document.getElementById('tube'),sc=document.querySelector('.scope'),sg=document.getElementById('stars'),vs=document.getElementById('vision');
for(let i=0;i<16;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',30+Math.random()*320);c.setAttribute('cy',8+Math.random()*130);c.setAttribute('r',Math.random()*1.4+.5);c.setAttribute('class','st');c.style.animationDelay=Math.random()*3+'s';sg.appendChild(c)}
let aim=null,ang=-30,idle=0;
vs.addEventListener('pointermove',e=>{const r=sc.getBoundingClientRect(),px=r.left+r.width*150/360,py=r.top+r.height*170/300;const a=Math.atan2(e.clientY-py,e.clientX-px)*180/Math.PI;aim=Math.max(-60,Math.min(-5,a));clearTimeout(idle);idle=setTimeout(()=>aim=null,2500)});
function sweep(ts){const target=aim!==null?aim:-32+Math.sin(ts/2500)*20;ang+=(target-ang)*.06;tube.style.transform='rotate('+ang+'deg)';if(!still)requestAnimationFrame(sweep)}
requestAnimationFrame(sweep);

/* space probe */
const sp=document.getElementById('probe'),sx=sp.getContext('2d');
const PL=PLANETS;
let SW,SH,spv=true,stars=[],P={x:0,y:0},mode='go',tm=0,ti=0,pa=0,trail=[],fc=0;
function ssize(){const r=sp.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);SW=r.width;SH=r.height;sp.width=SW*d;sp.height=SH*d;sx.setTransform(d,0,0,d,0,0);stars=Array.from({length:55},()=>({x:Math.random(),y:Math.random(),s:Math.random()*1.3+.3,o:Math.random()*6}))}
ssize();P.x=SW*.5;P.y=SH*.06;
addEventListener('resize',ssize);
new IntersectionObserver(e=>spv=e[0].isIntersecting).observe(sp);
if(still){PL.forEach(p=>p.done=true);P.x=SW*.45}
function sdraw(ts){
 if(spv){
  sx.clearRect(0,0,SW,SH);
  stars.forEach(s=>{sx.globalAlpha=.25+.6*Math.abs(Math.sin(ts/1200+s.o));sx.fillStyle='#fff';sx.fillRect(s.x*SW,s.y*SH,s.s,s.s)});
  sx.globalAlpha=1;
  const T=PL[ti],tx=T.x*SW,ty=T.y*SH,dx=tx-P.x,dy=ty-P.y,d=Math.hypot(dx,dy)||1;
  PL.forEach(p=>{
   const x=p.x*SW,y=p.y*SH,R=p.r*SW,g=sx.createRadialGradient(x-R*.35,y-R*.35,R*.1,x,y,R);
   g.addColorStop(0,p.c[0]);g.addColorStop(1,p.c[1]);sx.fillStyle=g;sx.beginPath();sx.arc(x,y,R,0,7);sx.fill();
   if(p.done){sx.strokeStyle='#5ce1e6';sx.lineWidth=2;sx.globalAlpha=.8;sx.beginPath();sx.arc(x,y,R+6,0,7);sx.stroke();sx.globalAlpha=1}
   sx.fillStyle='#c9cdea';sx.font='12px DM Sans,sans-serif';sx.textAlign='center';sx.fillText(p.n,x,y+R+18);
   const scanning=mode==='scan'&&p===T;
   if(p.done||scanning){const wait=scanning&&tm<110;sx.fillStyle=wait?'#ffb547':'#5ce1e6';sx.fillText(wait?'Scanning':'Habitable',x,y+R+33)}
  });
  if(mode==='go'){const v=Math.min(1.5,d*.012+.35);P.x+=dx/d*v+Math.cos(ts/700)*.25;P.y+=dy/d*v+Math.sin(ts/600)*.25;pa=Math.atan2(dy,dx);if(d<T.r*SW+46){mode='scan';tm=0}}
  else{tm++;for(let k=0;k<3;k++){const ph=(tm/40+k/3)%1;sx.strokeStyle='#5ce1e6';sx.globalAlpha=(1-ph)*.7;sx.lineWidth=1.5;sx.beginPath();sx.arc(P.x,P.y,ph*d,pa-.3,pa+.3);sx.stroke()}sx.globalAlpha=1;
   if(tm>150){T.done=true;mode='go';ti=(ti+1)%PL.length;if(PL[ti].done)PL.forEach(p=>p.done=false)}}
  if(++fc%4===0){trail.push({x:P.x,y:P.y});if(trail.length>45)trail.shift()}
  trail.forEach((q,i)=>{sx.globalAlpha=i/trail.length*.5;sx.fillStyle='#ffb547';sx.fillRect(q.x,q.y,2,2)});
  sx.globalAlpha=1;sx.save();sx.translate(P.x,P.y);sx.rotate(pa);
  sx.fillStyle='#5ce1e6';sx.fillRect(-4,-17,8,10);sx.fillRect(-4,7,8,10);
  sx.fillStyle='#f2efe9';sx.fillRect(-7,-5,14,10);
  sx.strokeStyle='#ffb547';sx.lineWidth=2;sx.beginPath();sx.arc(10,0,5,-1.2,1.2);sx.stroke();
  sx.restore();
 }
 if(!still)requestAnimationFrame(sdraw)}
requestAnimationFrame(sdraw);

