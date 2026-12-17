/* ========================================================
   GAME
   Packet Catcher. Change lives and speed in config.js.
   ======================================================== */
/* game: packet catcher */
const gc=document.getElementById('game'),gx=gc.getContext('2d'),gb=document.getElementById('gbtn'),gs=document.getElementById('gstat');
let GW,GH,gv=true,gstate='ready',px=0,tx=0,items=[],score=0,lives=GAME.lives,combo=0,best=0,gt=0,spawn=0,flash=0,keys={};
try{best=+localStorage.getItem('eloi_best')||0}catch(e){}
function gsize(){const r=gc.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);GW=r.width;GH=r.height;gc.width=GW*d;gc.height=GH*d;gx.setTransform(d,0,0,d,0,0);px=tx=Math.min(Math.max(px||GW/2,32),GW-32)}
gsize();addEventListener('resize',gsize);
new IntersectionObserver(e=>gv=e[0].isIntersecting).observe(gc);
function gaim(cx){const r=gc.getBoundingClientRect();tx=Math.max(32,Math.min(GW-32,cx-r.left))}
gc.addEventListener('pointermove',e=>gaim(e.clientX));
gc.addEventListener('pointerdown',e=>{gaim(e.clientX);if(gstate!=='play')gstart()});
gc.addEventListener('keydown',e=>{const k=e.key;if(k==='ArrowLeft'||k==='ArrowRight'||k==='a'||k==='d'){keys[k]=1;e.preventDefault()}if((k===' '||k==='Enter')&&gstate!=='play'){gstart();e.preventDefault()}});
gc.addEventListener('keyup',e=>{delete keys[e.key]});
gc.addEventListener('blur',()=>{keys={}});
gb.addEventListener('click',()=>{gstart();gc.focus({preventScroll:true})});
function gstart(){items=[];score=0;lives=GAME.lives;combo=0;gt=0;spawn=0;flash=0;gstate='play';gb.textContent='Restart';gs.textContent='Game started.'}
function gover(){gstate='over';if(score>best){best=score;try{localStorage.setItem('eloi_best',best)}catch(e){}}gb.textContent='Play again';gs.textContent='Game over. Score '+score+'. Best '+best+'.'}
function grank(){return score<100?'Trainee technician':score<300?'Field engineer':score<600?'Network engineer':'Chief architect'}
function gupdate(){
 gt++;
 if(keys.ArrowLeft||keys.a)tx-=7;if(keys.ArrowRight||keys.d)tx+=7;
 tx=Math.max(32,Math.min(GW-32,tx));px+=(tx-px)*.25;
 if(--spawn<=0){spawn=Math.max(GAME.minSpawn,GAME.spawnEvery-gt/40);const r=Math.random();items.push({x:20+Math.random()*(GW-40),y:-20,t:r<.62?'p':r<.93?'n':'r',v:(2+Math.random()*1.2)*Math.min(2.4,1+gt/2400),b:Math.random()>.5?'1':'0'})}
 const keep=[];
 for(const i of items){i.y+=i.v;
  if(i.y>GH-44&&i.y<GH-12&&Math.abs(i.x-px)<38){
   if(i.t==='p'){combo++;score+=10*(1+(combo/5|0))}
   else if(i.t==='n'){lives--;combo=0;flash=14;if(lives<=0){gover();return}}
   else lives=Math.min(GAME.lives,lives+1);
   continue}
  if(i.y>GH+20){if(i.t==='p')combo=0;continue}
  keep.push(i)}
 items=keep;if(flash>0)flash--;
}
function gtext(s,x,y,font,col){gx.font=font;gx.fillStyle=col;gx.textAlign='center';gx.fillText(s,x,y)}
function gdraw(){
 gx.clearRect(0,0,GW,GH);
 gx.strokeStyle='rgba(92,225,230,.07)';gx.lineWidth=1;
 for(let y=(gt*1.5)%40;y<GH;y+=40){gx.beginPath();gx.moveTo(0,y);gx.lineTo(GW,y);gx.stroke()}
 for(const i of items){
  if(i.t==='p'){gx.fillStyle='#ffb547';gx.fillRect(i.x-10,i.y-10,20,20);gtext(i.b,i.x,i.y+5,'bold 13px monospace','#0d1230')}
  else if(i.t==='n'){gx.strokeStyle='#ff6b8b';gx.lineWidth=3;gx.beginPath();gx.moveTo(i.x-12,i.y-6);gx.lineTo(i.x-4,i.y+6);gx.lineTo(i.x+4,i.y-6);gx.lineTo(i.x+12,i.y+6);gx.stroke()}
  else{gx.strokeStyle='#5ce1e6';gx.lineWidth=2;gx.beginPath();gx.arc(i.x,i.y,11,0,7);gx.moveTo(i.x-5,i.y);gx.lineTo(i.x+5,i.y);gx.moveTo(i.x,i.y-5);gx.lineTo(i.x,i.y+5);gx.stroke()}
 }
 gx.fillStyle='rgba(92,225,230,.25)';gx.strokeStyle='#5ce1e6';gx.lineWidth=3;
 gx.beginPath();gx.arc(px,GH-40,30,0,Math.PI);gx.closePath();gx.fill();gx.stroke();
 gx.strokeStyle='#ffb547';gx.lineWidth=3;gx.beginPath();gx.moveTo(px,GH-40);gx.lineTo(px,GH-62);gx.stroke();
 gx.fillStyle='#ffb547';gx.beginPath();gx.arc(px,GH-64,4,0,7);gx.fill();
 gx.strokeStyle='#9aa0c8';gx.beginPath();gx.moveTo(px,GH-10);gx.lineTo(px,GH-6);gx.moveTo(px-12,GH-6);gx.lineTo(px+12,GH-6);gx.stroke();
 gtext('Score '+score,16+36,26,'500 15px DM Sans,sans-serif','#f2efe9');
 gtext('Best '+best,GW-16-28,26,'500 15px DM Sans,sans-serif','#9aa0c8');
 for(let k=0;k<GAME.lives;k++){gx.beginPath();gx.arc(GW/2-20+k*20,20,6,0,7);if(k<lives){gx.fillStyle='#5ce1e6';gx.fill()}else{gx.strokeStyle='#5ce1e6';gx.lineWidth=1.5;gx.stroke()}}
 if(combo>=5)gtext('x'+(1+(combo/5|0))+' combo',GW/2,48,'500 13px DM Sans,sans-serif','#ffb547');
 if(flash>0){gx.fillStyle='rgba(255,107,139,'+flash/35+')';gx.fillRect(0,0,GW,GH)}
 if(gstate!=='play'){
  gx.fillStyle='rgba(7,10,31,.8)';gx.fillRect(0,0,GW,GH);
  if(gstate==='ready'){gtext('Packet Catcher',GW/2,GH/2-30,'800 30px Bricolage Grotesque,sans-serif','#f2efe9');gtext('Catch amber packets, dodge red noise',GW/2,GH/2+4,'15px DM Sans,sans-serif','#9aa0c8');gtext('Tap, click or press Space to start',GW/2,GH/2+30,'15px DM Sans,sans-serif','#ffb547')}
  else{gtext('Signal lost',GW/2,GH/2-40,'800 30px Bricolage Grotesque,sans-serif','#ff6b8b');gtext('Score '+score+'  Best '+best,GW/2,GH/2-6,'16px DM Sans,sans-serif','#f2efe9');gtext('Rank: '+grank(),GW/2,GH/2+20,'16px DM Sans,sans-serif','#5ce1e6');gtext('Tap or press Space to play again',GW/2,GH/2+50,'15px DM Sans,sans-serif','#ffb547')}
 }
}
function gloop(){if(gv){if(gstate==='play')gupdate();gdraw()}requestAnimationFrame(gloop)}
gloop();

