/* StoneStar — escritório 3D isométrico.
 * Renderização sob demanda: só anima enquanto a aba Estúdio está visível.
 * Compatível com Three.js r160 já carregado pelo index.html.
 */
(() => {
 'use strict';
 const host=document.getElementById('office3d');
 if(!host || !window.THREE) return;
 const T=window.THREE;
 const platform=window.StoneStarPlatform||{quality:{dpr:1,fps:30},capabilities:{}};
 const frameInterval=1000/Math.max(20,Math.min(45,Number(platform.quality.fps)||30));
 let renderer,scene,camera,root,raf=0,lastFrame=0,dirty=true;
 let orbit=0.72,tilt=0.82,distance=17,drag=null;
 const workers=[],stations=[];
 const mats={};
 const mat=(color,roughness=.86)=>new T.MeshStandardMaterial({color,roughness,metalness:.04});
 const material=(key,color)=>mats[key]||(mats[key]=mat(color));
 const boxGeo=new T.BoxGeometry(1,1,1);
 const cylGeo=new T.CylinderGeometry(.16,.18,.12,8);
 function cube(parent,w,h,d,color,x,y,z,opts={}){
  const mesh=new T.Mesh(boxGeo,material('c'+color,color));
  mesh.scale.set(w,h,d);mesh.position.set(x,y,z);
  if(opts.rotationY)mesh.rotation.y=opts.rotationY;
  parent.add(mesh);return mesh;
 }
 function cylinder(parent,r1,r2,h,color,x,y,z){
  const mesh=new T.Mesh(new T.CylinderGeometry(r1,r2,h,8),material('c'+color,color));
  mesh.position.set(x,y,z);parent.add(mesh);return mesh;
 }
 function label(text){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#0d1b29';ctx.fillRect(0,0,512,128);
  ctx.strokeStyle='#67d9f3';ctx.lineWidth=8;ctx.strokeRect(5,5,502,118);
  ctx.fillStyle='#ffd77a';ctx.font='bold 42px system-ui';ctx.textAlign='center';
  ctx.fillText(String(text).slice(0,22),256,80);
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
  const sprite=new T.Sprite(new T.SpriteMaterial({map:texture,transparent:false,depthWrite:true}));
  sprite.scale.set(4.8,1.2,1);return sprite;
 }
 function worker(color,index){
  const g=new T.Group();
  cube(g,.46,.62,.34,color,0,.95,0);
  cylinder(g,.23,.23,.35,0xe4b48e,0,1.42,0);
  cube(g,.48,.13,.4,0x342b2a,0,1.63,0);
  const armL=cube(g,.14,.5,.16,color,-.32,1.02,0);
  const armR=cube(g,.14,.5,.16,color,.32,1.02,0);
  const legL=cube(g,.17,.46,.18,0x25384a,-.13,.4,0);
  const legR=cube(g,.17,.46,.18,0x25384a,.13,.4,0);
  g.userData={armL,armR,legL,legR,phase:index*.9};
  root.add(g);workers.push(g);return g;
 }
 function makeDesk(x,z,index){
  const g=new T.Group();g.position.set(x,0,z);root.add(g);
  cube(g,1.45,.12,.86,0x875b3d,0,.86,0);
  for(const dx of [-.58,.58])for(const dz of [-.3,.3])cube(g,.09,.83,.09,0x3d4b58,dx,.4,dz);
  cube(g,.68,.06,.43,0x202d3b,0,1.02,-.12);
  cube(g,.61,.39,.06,0x101a26,0,1.25,-.27);
  cube(g,.52,.29,.025,0x49b8dc,0,1.26,-.23);
  cube(g,.2,.035,.13,0xd5e8ee,0,1.02,.2);
  stations.push(g);
  return g;
 }
 function build(){
  scene=new T.Scene();scene.background=new T.Color(0x15283b);scene.fog=new T.Fog(0x15283b,24,48);
  root=new T.Group();scene.add(root);
  scene.add(new T.HemisphereLight(0xe4f5ff,0x465365,2.05));
  const key=new T.DirectionalLight(0xffe1b2,2.1);key.position.set(-7,12,8);scene.add(key);
  cube(root,13,.35,10,0x596b78,0,-.22,0);
  cube(root,12.6,.06,9.6,0x9b9a8d,0,-.015,0);
  // Piso modular e rodapé.
  for(let x=-5;x<=5;x+=2)for(let z=-4;z<=4;z+=2)
   cube(root,1.94,.018,1.94,(x+z)%4===0?0xb5b0a2:0xa6a394,x,.025,z);
  cube(root,12,.18,.22,0x263e50,0,.08,4.85);
  // Paredes em corte isométrico, deixando a frente aberta.
  cube(root,12,3.4,.22,0x526879,0,1.55,-4.8);
  cube(root,.22,3.4,9.5,0x526879,-6,1.55,0);
  cube(root,12,.12,.3,0x1c2d3d,0,3.3,-4.75);
  cube(root,.3,.12,9.5,0x1c2d3d,-6,3.3,0);
  // Janelas e divisórias.
  for(let x=-4.6;x<=4.7;x+=2.3){
   cube(root,1.25,1.1,.035,0x8bd8e9,x,2.25,-4.66);
   cube(root,1.35,.08,.08,0x26394a,x,2.82,-4.61);
  }
  // Identidade da empresa.
  const sign=label('STONE STAR · ESTÚDIO');sign.position.set(0,2.65,-4.55);root.add(sign);
  // Mesas, computadores e servidores.
  for(let i=0;i<8;i++){
   const x=-3.8+(i%4)*2.45,z=-2.5+Math.floor(i/4)*2.65;
   makeDesk(x,z,i);
  }
  // Rack de servidores.
  for(let i=0;i<2;i++){
   cube(root,.72,2.15,.72,0x172431,4.85,.98,-2.9+i*1.1);
   for(let k=0;k<5;k++)cube(root,.76,.045,.04,k%2?0x54d8a0:0x43bde4,4.85,.25+k*.36,-2.51+i*1.1);
  }
  // Recepção, sofá e plantas.
  cube(root,2.1,.68,.72,0x31536b,-3.9,.4,3.55);
  cube(root,2.2,.12,.78,0x8c6242,-3.9,.8,3.55);
  cylinder(root,.22,.3,.55,0x9b7047,4.6,.3,3.45);
  for(let i=0;i<4;i++){
   const leaf=cube(root,.12,.85,.12,0x399768,4.6,.9,3.45);
   leaf.rotation.z=(i-1.5)*.35;leaf.rotation.x=(i-1.5)*.2;
  }
  for(let i=0;i<8;i++)worker([0xe5a04a,0x4aa8d0,0x5cc69b,0x9b83d8,0xd56d82][i%5],i);
  camera=new T.OrthographicCamera(-9,9,6.2,-6.2,.1,100);
  positionCamera();
  if(!renderer){
   renderer=new T.WebGLRenderer({antialias:false,alpha:false,powerPreference:'low-power',stencil:false,depth:true});
   renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,Number(platform.quality.dpr)||1));
   renderer.outputColorSpace=T.SRGBColorSpace;
   renderer.setClearColor(0x15283b,1);
   renderer.domElement.setAttribute('aria-label','Cena tridimensional do escritório Stone Star');
   host.appendChild(renderer.domElement);
  }
  resize();sync();
 }
 function positionCamera(){
  if(!camera)return;
  const horizontal=Math.cos(tilt)*distance;
  camera.position.set(Math.sin(orbit)*horizontal,Math.sin(tilt)*distance,Math.cos(orbit)*horizontal);
  camera.lookAt(0,.6,0);camera.updateProjectionMatrix();
 }
 function resize(){
  if(!renderer||!camera)return;
  const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);
  renderer.setSize(w,h,false);
  const aspect=w/h,span=6.5;
  camera.left=-span*aspect;camera.right=span*aspect;camera.top=span;camera.bottom=-span;
  positionCamera();
 }
 function sync(){
  if(!root)return;
  const count=Math.min(workers.length,Math.max(0,Number(S.employees)||0));
  workers.forEach((w,i)=>{w.visible=i<count;if(i<stations.length){const desk=stations[i];w.position.set(desk.position.x,0,desk.position.z+.78);w.rotation.y=Math.PI;}});
  const pcs=Math.min(stations.length,Math.max(0,Number(S.computers)||0));
  stations.forEach((s,i)=>{s.visible=i<pcs});
  const level=Math.max(0,Math.min(3,Number(S.office)||0));
  const palettes=[0x9b9a8d,0x9bb3c0,0x8b9f9b,0x777fa8];
  const floor=root.children.find(o=>o.isMesh&&Math.abs(o.position.y+.22)<.001);if(floor)floor.material=material('floorLevel'+level,palettes[level]);
  dirty=true;
 }
 function active(){return !document.hidden&&!document.body.classList.contains('city-mode')&&!host.closest('.hide')&&getComputedStyle(host).display!=='none'}
 function frame(now){
  raf=0;if(!active())return;
  if(now-lastFrame>=frameInterval){
   const t=now/1000;
   workers.forEach(w=>{
    if(!w.visible)return;
    const p=w.userData.phase,arm=Math.sin(t*1.8+p)*.12;
    w.userData.armL.rotation.z=arm;w.userData.armR.rotation.z=-arm;
    w.userData.legL.rotation.x=Math.sin(t*1.8+p)*.06;w.userData.legR.rotation.x=-Math.sin(t*1.8+p)*.06;
    w.position.y=Math.abs(Math.sin(t*1.5+p))*.025;
   });
   if(dirty){resize();dirty=false}
   renderer.render(scene,camera);lastFrame=now;
  }
  raf=requestAnimationFrame(frame);
 }
 function wake(){dirty=true;if(!scene)build();if(active()&&!raf)raf=requestAnimationFrame(frame)}
 host.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};host.setPointerCapture?.(e.pointerId)});
 host.addEventListener('pointermove',e=>{
  if(!drag)return;orbit-=(e.clientX-drag.x)*.006;tilt=Math.max(.48,Math.min(1.12,tilt+(e.clientY-drag.y)*.004));
  drag={x:e.clientX,y:e.clientY};positionCamera();dirty=true;
 });
 const end=()=>{drag=null};host.addEventListener('pointerup',end);host.addEventListener('pointercancel',end);
 host.addEventListener('wheel',e=>{e.preventDefault();distance=Math.max(13,Math.min(23,distance+e.deltaY*.012));positionCamera();dirty=true},{passive:false});
 const observer=new MutationObserver(()=>{if(active())wake()});
 observer.observe(document.getElementById('officeV'),{attributes:true,attributeFilter:['class']});
 observer.observe(document.getElementById('game'),{attributes:true,attributeFilter:['class']});
 observer.observe(document.body,{attributes:true,attributeFilter:['class']});
 window.addEventListener('resize',()=>{dirty=true;if(active())wake()},{passive:true});
 document.addEventListener('visibilitychange',()=>{if(active())wake()});
 // O observador de estado acompanha atualizações do HUD sem manter um loop ativo fora do Estúdio.
 const statsObserver=new MutationObserver(()=>{sync()});
 const stats=document.getElementById('stats');if(stats)statsObserver.observe(stats,{childList:true,subtree:true,characterData:true});
 wake();
})();
