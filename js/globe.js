/* ========================================================
   3D GLOBE
   The WebGL globe, arcs and satellite in the hero. Needs the three.js script in index.html.
   ======================================================== */
/* 3D globe */
(()=>{try{
 if(typeof THREE==='undefined')return;
 const cv=document.getElementById('globe'),ren=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
 ren.setPixelRatio(Math.min(devicePixelRatio||1,2));
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,100),G=new THREE.Group();sc.add(G);
 const P=Math.PI,ll=(la,lo,r)=>{const p=(90-la)*P/180,t=(lo+180)*P/180;return new THREE.Vector3(-r*Math.sin(p)*Math.cos(t),r*Math.cos(p),r*Math.sin(p)*Math.sin(t))};
 G.add(new THREE.Mesh(new THREE.SphereGeometry(2.18,48,48),new THREE.MeshBasicMaterial({color:0x090d28})));
 G.add(new THREE.Mesh(new THREE.SphereGeometry(2.5,48,48),new THREE.MeshBasicMaterial({color:0x5ce1e6,transparent:true,opacity:.07,side:THREE.BackSide})));
 const N=2600,pos=new Float32Array(N*3);
 for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;pos.set([Math.cos(a)*r*2.2,y*2.2,Math.sin(a)*r*2.2],i*3)}
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
 G.add(new THREE.Points(pg,new THREE.PointsMaterial({color:0x5ce1e6,size:.032,transparent:true,opacity:.85})));
 const K=ll(HOME.lat,HOME.lon,2.2),mk=new THREE.Mesh(new THREE.SphereGeometry(.06,16,16),new THREE.MeshBasicMaterial({color:0xffb547}));
 mk.position.copy(K);G.add(mk);
 const rg=new THREE.Mesh(new THREE.RingGeometry(.08,.1,32),new THREE.MeshBasicMaterial({color:0xffb547,transparent:true,side:THREE.DoubleSide}));
 rg.position.copy(K);rg.lookAt(K.clone().multiplyScalar(2));G.add(rg);
 const pulses=[];
 CITIES.forEach(([la,lo])=>{
  const b=ll(la,lo,2.2),m=K.clone().add(b).multiplyScalar(.5).normalize().multiplyScalar(2.2+K.distanceTo(b)*.32),cu=new THREE.QuadraticBezierCurve3(K,m,b);
  G.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(cu.getPoints(48)),new THREE.LineBasicMaterial({color:0x5ce1e6,transparent:true,opacity:.4})));
  const d=new THREE.Mesh(new THREE.SphereGeometry(.04,10,10),new THREE.MeshBasicMaterial({color:0xf2efe9}));d.position.copy(b);G.add(d);
  const pm=new THREE.Mesh(new THREE.SphereGeometry(.055,10,10),new THREE.MeshBasicMaterial({color:0xffb547}));G.add(pm);pulses.push({cu,pm,t:Math.random()})});
 const orb=new THREE.Group();orb.rotation.set(.5,0,.35);sc.add(orb);
 orb.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({length:128},(_,i)=>new THREE.Vector3(Math.cos(i/128*2*P)*3.2,0,Math.sin(i/128*2*P)*3.2))),new THREE.LineBasicMaterial({color:0xffb547,transparent:true,opacity:.35})));
 const bm=(w,h,d,c)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:c})),sat=new THREE.Group();
 sat.add(bm(.16,.1,.1,0xf2efe9));const p1=bm(.3,.02,.12,0x5ce1e6),p2=bm(.3,.02,.12,0x5ce1e6);p1.position.x=-.25;p2.position.x=.25;sat.add(p1,p2);orb.add(sat);
 const fit=()=>{const w=cv.clientWidth,h=cv.clientHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.position.z=9.5/Math.min(1,cam.aspect*1.1);cam.updateProjectionMatrix()};
 fit();new ResizeObserver(fit).observe(cv);
 const base=Math.atan2(-K.x,K.z);let t=0;
 const frame=()=>{
  const fade=Math.max(0,1-scrollY/(innerHeight*.9));cv.style.opacity=innerWidth<761?fade*.5:fade;
  if(fade>.02){t+=.016;
   G.rotation.y=base+Math.sin(t*.3)*.7+(mx-.5)*.6;G.rotation.x=.2+(my-.5)*.35;
   const a=t*.8;sat.position.set(Math.cos(a)*3.2,0,Math.sin(a)*3.2);sat.rotation.y=-a;
   pulses.forEach(p=>{p.t=(p.t+.004*tf)%1;p.pm.position.copy(p.cu.getPoint(p.t))});
   const s=(t*1.4)%1;rg.scale.setScalar(1+s*2.2);rg.material.opacity=1-s;
   ren.render(sc,cam)}
  if(!still)requestAnimationFrame(frame)};
 frame();
}catch(e){}})();

