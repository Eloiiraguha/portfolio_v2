/* ========================================================
   EFFECTS
   3D tilt on panels, cursor glow and heading reveal.
   ======================================================== */
/* 3D tilt, glow and heading reveal */
if(!still){
 document.querySelectorAll('.pane,.diag,.me').forEach(el=>{
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform='perspective(700px) rotateY('+x*10+'deg) rotateX('+-y*10+'deg) translateZ(6px)'});
  el.addEventListener('pointerleave',()=>{el.style.transform=''})});
 const gl=document.getElementById('glow');
 addEventListener('pointermove',e=>{gl.style.transform='translate3d('+(e.clientX-260)+'px,'+(e.clientY-260)+'px,0)'});
}
document.querySelectorAll('h2').forEach(h=>{h.classList.add('rv');io.observe(h)});
