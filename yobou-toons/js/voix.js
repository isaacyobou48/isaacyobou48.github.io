// Les voix, côté page : charger, demander une réplique, garder ce qui est déjà fait
import{SR}from'./voix-moteur.js';import*as stock from'./stock.js';import{livree}from'./maison.js';
let w=null,meta=null,etat='absent',attente=null,num=0;const demandes=new Map(),ecoute=new Set(),faits=new Map();
let avance={recu:0,total:58759075,cache:false};   // octets
export const infos=()=>({etat,...avance,mo:Math.round(avance.total/1e6)});
export const suivre=f=>{ecoute.add(f);return()=>ecoute.delete(f)};
const dit=()=>{for(const f of ecoute)f(infos())};
export async function dejaLa(){if(livree)return true;try{const c=await caches.open('yobou-toons-voix');meta??=await(await fetch('modeles/voix.json')).json();for(const n of meta.fichiers)if(!await c.match('/voix/'+meta.version+'/'+n))return false;return true}catch{return false}}
export function charger(){
  if(etat==='pret')return Promise.resolve();if(attente)return attente;
  attente=(async()=>{meta??=await(await fetch('modeles/voix.json')).json();avance.total=meta.tailles.reduce((a,b)=>a+b.z,0);etat='charge';dit();
    const ordre={type:'charger',base:new URL('modeles/',document.baseURI).href,wasm:new URL('voix.wasm',document.baseURI).href,meta:{...meta,table:undefined,livree}};
    await new Promise((ok,non)=>{
      const recoit=d=>{
        if(d.type==='avance'){avance={...avance,...d};dit()}
        else if(d.type==='pret'){etat='pret';dit();ok()}
        else if(d.type==='panne'){if(livree&&!w.page)ici().catch(non);else non(Error(d.m))}
        else if(d.type==='la')w.vivant=true;
        else{const q=demandes.get(d.id);if(!q)return;if(d.type==='pas')q.pas?.(d.k);else{demandes.delete(d.id);d.type==='dit'?q.ok({son:d.son,mots:d.mots,vis:d.vis,duree:d.duree}):q.non(Error(d.m))}}};
      // l'ouvrier refuse de démarrer : même travail, dans la page (l'écran se fige un peu pendant chaque réplique)
      const ici=async()=>{if(w?.page)return;w?.terminate?.();const f=(await import('./voix-ouvrier.js')).dansLaPage(d=>recoit(d));w={page:true,vivant:true,postMessage:d=>{f(d)},terminate(){}};w.postMessage(ordre)};
      try{w=new Worker(new URL('./voix-ouvrier.js',import.meta.url),{type:'module'});w.onerror=e=>{e.preventDefault?.();if(!w.vivant)ici().catch(non);else non(Error(e.message||'voix indisponibles'))};w.onmessage=({data})=>recoit(data);w.postMessage(ordre)}catch{ici().catch(non)}})})();
  attente.catch(()=>{etat='panne';w?.terminate();w=null;attente=null;dit()});return attente}
// la signature d'une réplique : même texte + même voix + même ton = même son
export const cle=r=>['n2',r.texte,r.timbre,r.ton||'normal',r.graine||1,r.hauteurPlus||0,r.debit||1].join('¦');
const i16=x=>{const o=new Int16Array(x.length);for(let i=0;i<x.length;i++)o[i]=Math.max(-32768,Math.min(32767,Math.round(x[i]*32767)));return o};
const f32=x=>{const o=new Float32Array(x.length);for(let i=0;i<x.length;i++)o[i]=x[i]/32767;return o};
export function ajouter(k,v){faits.set(k,v)}
export const faite=r=>faits.get(cle(r));
export const ranger=r=>{const k=cle(r),v=faits.get(k);if(v)return stock.ecrire('voix',k,{pcm:i16(v.son),mots:v.mots,vis:v.vis,duree:v.duree,quand:Date.now()}).catch(()=>{})};   // garde une voix livrée avec l'appli
export async function dire(r,pas){
  const k=cle(r);if(faits.has(k))return faits.get(k);
  const g=await stock.lire('voix',k).catch(()=>null);if(g){const v={son:f32(g.pcm),mots:g.mots,vis:g.vis,duree:g.duree};faits.set(k,v);return v}
  await charger();const id=++num,v=await new Promise((ok,non)=>{demandes.set(id,{ok,non,pas});w.postMessage({type:'dire',id,r:{texte:r.texte,timbre:r.timbre,ton:r.ton||'normal',graine:r.graine||1,hauteurPlus:r.hauteurPlus||0,debit:r.debit||1,pas:r.pas||0}})});
  faits.set(k,v);stock.ecrire('voix',k,{pcm:i16(v.son),mots:v.mots,vis:v.vis,duree:v.duree,quand:Date.now()}).catch(()=>{});return v}
export function annuler(){w?.postMessage({type:'annuler'});for(const[,q]of demandes)q.non(Error('annulé'));demandes.clear()}
export{SR};
