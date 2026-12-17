/* ========================================================
   CORE
   Fills the contact buttons from config.js and runs the scroll line reveal.
   ======================================================== */
document.getElementById('mail').href='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(CONFIG.email)+'&su='+encodeURIComponent('Hello from your portfolio');
const cp=document.getElementById('copy');
cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(CONFIG.email);cp.textContent='Copied: '+CONFIG.email}catch(e){cp.textContent=CONFIG.email}setTimeout(()=>{cp.textContent='Copy email address'},5000)});
document.getElementById('li').href=CONFIG.linkedin;
if(CONFIG.phone){const t=document.getElementById('tel');t.href='tel:'+CONFIG.phone;t.hidden=false}
if(CONFIG.cv){const c=document.getElementById('cv');c.href=CONFIG.cv;c.hidden=false}
document.getElementById('yr').textContent=new Date().getFullYear();

/* cartoon portrait colors and optional real photo */
Object.entries(AVATAR).forEach(([k,v])=>document.documentElement.style.setProperty('--'+k,v));
if(CONFIG.photo){const i=new Image();i.alt='Iraguha Euro Eloi';i.onload=()=>document.querySelector('.hero-photo .me').appendChild(i);i.src=CONFIG.photo}

/* scroll line reveal */
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.4});
document.querySelectorAll('.row').forEach(r=>io.observe(r));

