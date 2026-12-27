/* StoneStar V2 — ponte WebAssembly, Worker e telemetria de navegador. */
(() => {
 'use strict';
 const state = { ready:false, worker:null, seq:0, pending:new Map(), fps:0, memoryMB:null, battery:null, batteryCharging:null, errors:[] };
 const workerUrl = new URL('./simulation.worker.js', document.baseURI);
 try {
  if (window.Worker && window.StoneStarPlatform?.capabilities?.wasm) {
   state.worker = new Worker(workerUrl, { type:'module', name:'StoneStarSimulation' });
   state.worker.onmessage = event => {
    const data=event.data||{};
    if(data.type==='ready'){state.ready=true;window.dispatchEvent(new CustomEvent('stonestar:wasm-ready',{detail:data}));}
    if(data.type==='error'){state.errors.push(data.message);console.error('[StoneStar WASM]',data.message);}
    if(data.type==='simulation-result'){
     const resolve=state.pending.get(data.id);
     if(resolve){state.pending.delete(data.id);resolve(data);}
     window.dispatchEvent(new CustomEvent('stonestar:simulation-result',{detail:data}));
    }
   };
   state.worker.onerror = error => {state.errors.push(error.message||'Worker error');console.error('[StoneStar Worker]',error);};
  }
 } catch(error) { state.errors.push(String(error)); }
 function simulateDay(input={}) {
  if(!state.worker||!state.ready)return Promise.resolve(null);
  const id=++state.seq;
  return new Promise(resolve=>{
   state.pending.set(id,resolve);
   state.worker.postMessage({type:'simulate-day',id,...input});
   setTimeout(()=>{if(state.pending.has(id)){state.pending.delete(id);resolve(null);}},3000);
  });
 }
 let frames=0,last=performance.now(),lastSample=last;
 function sample(now){
  frames++;
  if(now-lastSample>=2000){
   state.fps=Math.round(frames*1000/(now-lastSample));frames=0;lastSample=now;
   const mem=performance.memory;
   state.memoryMB=mem?Math.round(mem.usedJSHeapSize/1048576):null;
   window.dispatchEvent(new CustomEvent('stonestar:performance',{detail:diagnostics()}));
  }
  if(!document.hidden)requestAnimationFrame(sample);
 }
 function diagnostics(){return {fps:state.fps,memoryMB:state.memoryMB,battery:state.battery,batteryCharging:state.batteryCharging,batterySupported:!!navigator.getBattery,wasmReady:state.ready,worker:!!state.worker,webgpu:!!navigator.gpu,errors:state.errors.slice(-3)};}
 function installMonitor(){
  if(document.getElementById('stonestar-perf'))return;
  const box=document.createElement('aside');box.id='stonestar-perf';
  box.style.cssText='position:fixed;right:8px;bottom:8px;z-index:50;font:12px system-ui;color:#eef;background:#101c2beF;border:1px solid #78cce5;border-radius:8px;padding:7px 9px;max-width:190px;box-shadow:0 3px 12px #0008';
  box.innerHTML='<button type="button" id="stonestar-perf-toggle" style="padding:5px 8px">Desempenho ▾</button><div id="stonestar-perf-data" hidden style="padding-top:6px;line-height:1.6"></div>';
  document.body.append(box);
  box.querySelector('button').addEventListener('click',()=>{const p=box.querySelector('#stonestar-perf-data');p.hidden=!p.hidden;});
  window.addEventListener('stonestar:performance',()=>{const d=diagnostics(),p=box.querySelector('#stonestar-perf-data');p.innerHTML='FPS: '+d.fps+'<br>Memória JS: '+(d.memoryMB===null?'não exposta':d.memoryMB+' MB')+'<br>Bateria: '+(d.batterySupported?(d.battery===null?'indisponível':d.battery+'%'+(d.batteryCharging?' · carregando':'')):'API não disponível')+'<br>Rust/WASM: '+(d.wasmReady?'ativo':'iniciando')+'<br>Web Worker: '+(d.worker?'ativo':'indisponível')+'<br>WebGPU: '+(d.webgpu?'disponível':'indisponível');});
 }
 installMonitor();
 if(!document.hidden)requestAnimationFrame(sample);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){frames=0;lastSample=performance.now();requestAnimationFrame(sample);}});
 if(navigator.getBattery){
  navigator.getBattery().then(b=>{
   const read=()=>{state.battery=Math.round(b.level*100);state.batteryCharging=b.charging;};
   read();b.addEventListener('levelchange',read);b.addEventListener('chargingchange',read);
  }).catch(()=>{});
 }
 window.StoneStarHybrid=Object.freeze({simulateDay,diagnostics});
})();
