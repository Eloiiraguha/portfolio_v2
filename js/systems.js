/* ========================================================
   SYSTEMS PANELS
   Network animation, typing code widget and the troubleshooting diagnostic.
   ======================================================== */
/* network */
const nc=document.getElementById('net'),nx=nc.getContext('2d');let NW,NH,nodes=[],pk=[],vis=true;
function nsize(){const r=nc.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);NW=r.width;NH=r.height;nc.width=NW*d;nc.height=NH*d;nx.setTransform(d,0,0,d,0,0);nodes=Array.from({length:13},()=>({x:Math.random()*NW,y:Math.random()*NH,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
addEventListener('resize',nsize);nsize();
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(nc);
function ndraw(){
 if(vis){nx.clearRect(0,0,NW,NH);const L=[];
  nodes.forEach((a,i)=>{a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>NW)a.vx*=-1;if(a.y<0||a.y>NH)a.vy*=-1;
   for(let j=i+1;j<nodes.length;j++){const b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<95){L.push([a,b]);nx.strokeStyle='rgba(92,225,230,'+(1-d/95)*.6+')';nx.lineWidth=1;nx.beginPath();nx.moveTo(a.x,a.y);nx.lineTo(b.x,b.y);nx.stroke()}}});
  if(L.length&&Math.random()<.12){const l=L[Math.random()*L.length|0];pk.push({a:l[0],b:l[1],t:0})}
  pk=pk.filter(p=>(p.t+=.025)<1);nx.fillStyle='#ffb547';
  pk.forEach(p=>{nx.beginPath();nx.arc(p.a.x+(p.b.x-p.a.x)*p.t,p.a.y+(p.b.y-p.a.y)*p.t,3,0,7);nx.fill()});
  nx.fillStyle='#f2efe9';nodes.forEach(n=>{nx.beginPath();nx.arc(n.x,n.y,3.2,0,7);nx.fill()})}
 if(!still)requestAnimationFrame(ndraw)}
ndraw();

/* typing code */
const SNIP=CODE_LINES.join('\n');
const pre=document.getElementById('code');let n=0;
function hl(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/(#.*)/g,'<span class="c">$1</span>').replace(/("[^"]*"?)/g,'<span class="s">$1</span>').replace(/\b(def|if|return)\b/g,'<span class="k">$1</span>').replace(/\b(\d+)\b/g,'<span class="n">$1</span>')}
function tick(){n++;pre.innerHTML=hl(SNIP.slice(0,n))+'<b class="cur"></b>';
 if(n>SNIP.length){n=0;setTimeout(tick,2800)}else setTimeout(tick,n%7?38:90)}
if(still)pre.innerHTML=hl(SNIP);else tick();

/* diagnostic */
document.getElementById('chks').innerHTML=DIAG.map(d=>'<div class="chk"><i class="dot"></i><span>'+d.part+'</span><em>idle</em></div>').join('');
const rows=[...document.querySelectorAll('.chk')],log=document.getElementById('log'),go=document.getElementById('run');let busy=false;
const FIX=DIAG.map(d=>d.fix);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function run(){
 if(busy)return;busy=true;go.disabled=true;
 rows.forEach(r=>{r.className='chk';r.lastElementChild.textContent='waiting'});
 const bad=Math.random()*rows.length|0;log.textContent='> Starting diagnostic...';
 for(let i=0;i<rows.length;i++){
  const r=rows[i],s=r.lastElementChild,name=r.querySelector('span').textContent;
  r.className='chk run';s.textContent='checking';await sleep(750);
  if(i===bad){r.className='chk bad';s.textContent='fault';log.textContent='> '+name+': fault found. Isolating the cause...';await sleep(1200);
   log.textContent='> '+FIX[i]+'. Re-testing...';r.className='chk run';s.textContent='retesting';await sleep(1100)}
  r.className='chk ok';s.textContent=i===bad?'fixed':'ok';await sleep(250)}
 log.textContent='> All systems verified. Fault fixed and logged in the status report.';
 busy=false;go.disabled=false;go.textContent='Run again'}
go.addEventListener('click',run);

