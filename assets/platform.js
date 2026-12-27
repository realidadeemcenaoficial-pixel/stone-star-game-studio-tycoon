/* StoneStar V2 — camada de capacidades e qualidade adaptativa.
 * Usa APIs nativas da Web quando disponíveis; não exige bibliotecas extras.
 */
(() => {
 'use strict';
 const canvas=document.createElement('canvas');
 const gl=canvas.getContext('webgl2',{antialias:false})||canvas.getContext('webgl',{antialias:false});
 const nav=navigator;
 const memory=Number(nav.deviceMemory)||4;
 const cores=Number(nav.hardwareConcurrency)||4;
 const mobile=/Android|iPhone|iPad|Mobile/i.test(nav.userAgent||'');
 const reduced=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 const profile=memory<=2||cores<=4?'economia':memory<=4||cores<=6?'equilibrado':'alto';
 const quality={
  economy:{dpr:0.75,fps:24,shadows:false,particles:0,far:22},
  balanced:{dpr:1,fps:30,shadows:false,particles:12,far:32},
  high:{dpr:Math.min(devicePixelRatio||1,1.5),fps:45,shadows:true,particles:32,far:48}
 };
 const selected=quality[profile==='economia'?'economy':profile==='equilibrado'?'balanced':'high'];
 const api={
  version:'2.0',
  capabilities:{
   webgl:!!gl,webgl2:!!(gl&&typeof WebGL2RenderingContext!=='undefined'&&gl instanceof WebGL2RenderingContext),
   webgpu:!!nav.gpu,workers:typeof Worker!=='undefined',
   wasm:typeof WebAssembly!=='undefined',indexedDB:!!window.indexedDB,
   audio:!!(window.AudioContext||window.webkitAudioContext),
   memory,cores,mobile,reducedMotion:reduced
  },
  profile,quality:selected,
  renderer:nav.gpu?'webgpu-available':gl?'webgl-fallback':'canvas-fallback'
 };
 window.StoneStarPlatform=Object.freeze(api);
 window.dispatchEvent(new CustomEvent('stonestar:platform-ready',{detail:api}));
})();
