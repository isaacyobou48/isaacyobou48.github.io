// La vidéo finale : chaque image est dessinée, encodée en H.264 puis rangée avec le son dans un MP4, vertical ou large
import{dessiner,oublier,charger}from'./film.js';
let lib=null;const biblio=()=>lib??=import('../lib/mediabunny.min.mjs');
const attends=()=>new Promise(f=>{const c=new MessageChannel();c.port1.onmessage=()=>{c.port1.close();f()};c.port2.postMessage(0)});
export async function possible(){return typeof VideoEncoder!=='undefined'&&typeof VideoFrame!=='undefined'}
async function aac(M){if(await M.canEncodeAudio('aac',{numberOfChannels:2,sampleRate:44100,bitrate:160000}).catch(()=>false))return;const{registerAacEncoder}=await import('../lib/aac-encoder.min.mjs');
  // la page n'autorise pas forcément les ouvriers « blob: » : on donne le fichier hébergé avec l'appli
  globalThis[Symbol.for('@mediabunny/aac-encoder:workerUrl')]=new URL('../lib/aac-encoder.worker.js',import.meta.url).href;registerAacEncoder()}
export async function exporter({film,son,hauteur=1920,ips=30,mention=true,avance,signal,preparer}){
  const k=hauteur/1920,larg=Math.round(film.W*k/2)*2,haut=Math.round(film.H*k/2)*2,ech=larg/film.W,c=document.createElement('canvas');c.width=larg;c.height=haut;await charger(film);const x=c.getContext('2d',{alpha:false});
  const M=await biblio(),n=Math.round(film.duree*ips);await aac(M);oublier();
  const essais=[['avc',hauteur>=1900?9e6:hauteur>=1200?5e6:3e6],['avc',4e6],['hevc',6e6],['vp9',6e6]];let codec=null;for(const[k,b]of essais)if(await M.canEncodeVideo(k,{width:larg,height:haut,bitrate:b}).catch(()=>false)){codec=[k,b];break}
  if(!codec)throw Object.assign(Error('codec'),{code:'codec'});
  const but=new M.BufferTarget(),sortie=new M.Output({format:new M.Mp4OutputFormat({fastStart:'in-memory'}),target:but});
  const V=new M.CanvasSource(c,{codec:codec[0],bitrate:codec[1],keyFrameInterval:2,latencyMode:'quality'});sortie.addVideoTrack(V,{frameRate:ips});
  const A=son?new M.AudioBufferSource({codec:'aac',bitrate:160000}):null;if(A)sortie.addAudioTrack(A);
  sortie.setMetadataTags?.({title:film.ep.titre||'Yobou Toons',comment:'Créé avec l’IA — Yobou Toons'});
  await sortie.start();const deb=performance.now();
  try{
    let poseSon=null;if(A)poseSon=A.add(son).then(()=>A.close());
    for(let i=0;i<n;i++){if(signal?.aborted)throw Object.assign(Error('arrêté'),{code:'arret'});
      if(preparer)await preparer(i/ips);x.setTransform(ech,0,0,ech,0,0);dessiner(x,film,i/ips,{ech,mention});await V.add(i/ips,1/ips);
      if(i%3===0){const k=(i+1)/n,s=(performance.now()-deb)/1000;avance?.(k,k>.04?s/k*(1-k):null,c);await attends()}}
    V.close();await poseSon;await sortie.finalize();
  }catch(e){try{await sortie.cancel()}catch{}throw e}finally{oublier()}
  avance?.(1,0,c);return{blob:new Blob([but.buffer],{type:'video/mp4'}),codec:codec[0],largeur:larg,hauteur:haut,duree:film.duree,secondes:(performance.now()-deb)/1000}}
