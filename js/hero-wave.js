/* ========================================================
   HERO WAVE
   The 2D signal waves behind your name and the "Tune the signal" slider.
   ======================================================== */
/* signal hero */
const cv=document.getElementById('wave'),ctx=cv.getContext('2d'),fr=document.getElementById('freq'),hz=document.getElementById('hz');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,dpr,mx=.5,my=.5,f=+fr.value,tf=f,t=0;
function size(){dpr=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
addEventListener('resize',size);size();
addEventListener('pointermove',e=>{mx=e.clientX/W;my=e.clientY/H});
fr.addEventListener('input',()=>{tf=+fr.value;hz.textContent=tf.toFixed(1)+' Hz'});
const layers=[{c:'#5ce1e6',a:.55,p:0,s:1,w:2.2},{c:'#ffb547',a:.4,p:1.7,s:1.5,w:1.6},{c:'#ff6b8b',a:.25,p:3.1,s:.7,w:1.2}];
function draw(){
 f+=(tf-f)*.06;t+=.012;
 ctx.clearRect(0,0,W,H);
 const base=H*.72,amp=H*(.06+(1-my)*.1);
 layers.forEach((L,i)=>{
  ctx.beginPath();ctx.strokeStyle=L.c;ctx.globalAlpha=L.a+.3;ctx.lineWidth=L.w;
  for(let x=0;x<=W;x+=4){
   const u=x/W,env=Math.exp(-Math.pow((u-mx)*2.4,2))*1.4+.35;
   const y=base+Math.sin(u*f*Math.PI*2*L.s+t*(1+i*.4)+L.p)*amp*env*L.a*1.6+Math.sin(u*f*5+t*2)*amp*.08*L.a;
   x?ctx.lineTo(x,y):ctx.moveTo(x,y);
  }
  ctx.stroke();
 });
 ctx.globalAlpha=.07;ctx.fillStyle='#fff';
 for(let x=0;x<W;x+=48)ctx.fillRect(x,base-H*.3,1,H*.6);
 ctx.globalAlpha=1;
 if(!still)requestAnimationFrame(draw);
}
draw();
if(still)fr.addEventListener('input',draw);

