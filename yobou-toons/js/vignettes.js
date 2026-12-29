// Petites images : visages, gestes, décors, scènes (pour choisir avec les yeux)
import{dessiner,portrait,chargerPerso,persoPret,quandPret,moteur}from'./film.js';import{TROUPE}from'./fiches.js';import{TENUE}from'./objets3d.js';
const dpr=()=>Math.min(2.5,devicePixelRatio||1),prep=(cv,w,h)=>{const d=dpr();cv.width=Math.round(w*d);cv.height=Math.round(h*d);return cv.getContext('2d')};
const pur=P=>{const T=TROUPE[P.id];return T&&!P.photo&&!(P.extras||[]).length&&P.coiffe===T.coiffe&&(P.taille||1)===1&&P.acteur===T.acteur};
const images=new Map(),image=u=>{let p=images.get(u);if(!p){p=(async()=>{const i=new Image();i.src=u;await i.decode();return i})().catch(e=>{images.delete(u);throw e});images.set(u,p)}return p};
const memo=new Map(),garde=(k,f)=>{let v=memo.get(k);if(!v){v=f();if(!v)return null;memo.set(k,v);if(memo.size>140)memo.delete(memo.keys().next().value)}return v};
let file=Promise.resolve();const tour=()=>file=file.then(()=>new Promise(r=>setTimeout(r,1)));   // un portrait à la fois, pour que le doigt reste libre
const signe=P=>[P.id,P.acteur,P.coiffe,(P.extras||[]).join('+'),P.photo?.id||'',P.photo?.v||'',P.taille||1].join('.');
function fond(x,w,h){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f2a35e');g.addColorStop(1,'#c9546a');x.fillStyle=g;x.fillRect(0,0,w,h)}
async function rendre(cv,P,w,h,o){const jeton=cv._j=(cv._j||0)+1,x=prep(cv,w,h),W=cv.width,H=cv.height,k=[signe(P),o.cadre,o.humeur,o.geste,o.objet||'',W,H].join('|');const mets=()=>{const v=garde(k,()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');fond(q,W,H);return portrait(q,P,W,H,o)?c:null});if(v&&cv._j===jeton){x.drawImage(v,0,0);return true}return false};
 if(memo.has(k)){x.drawImage(memo.get(k),0,0);return cv}fond(x,W,H);
 if(o.cadre==='visage'&&o.humeur==='content'&&pur(P)){try{const i=await image('portraits/'+P.acteur+'.webp');if(cv._j===jeton)x.drawImage(i,0,0,W,H)}catch{}return cv}
 try{if(!persoPret(P))await chargerPerso(P);await tour();if(cv._j===jeton)mets()}catch(e){console.warn('portrait',e.message)}return cv}
export const visage=(cv,P,h='content',t=64)=>rendre(cv,P,t,t,{cadre:'visage',humeur:h||'neutre',geste:'repos'});
export const corps=(cv,P,h='neutre',g='repos',w=90,ht=130,o={})=>rendre(cv,P,w,ht,{cadre:'corps',humeur:h||'neutre',geste:g||'repos',objet:o.objet});
export const buste=(cv,P,h='neutre',g='repos',w=84,ht=96)=>rendre(cv,P,w,ht,{cadre:'buste',humeur:h||'neutre',geste:g||'repos'});
/** le personnage qui tient un objet */
export const tenu=(cv,P,ob,w=78,ht=92)=>rendre(cv,P,w,ht,{cadre:'buste',humeur:'content',geste:ob?TENUE[ob][1]:'repos',objet:ob||undefined});
export async function decor(cv,nom,moment='jour',w=96,h=72){const j=cv._j=(cv._j||0)+1,x=prep(cv,w,h);try{const i=await image(`decors/mini/${nom}_${moment}.webp`);if(cv._j===j)x.drawImage(i,0,0,cv.width,cv.height)}catch{}return cv}
export function scene(cv,film,s,w=72,h=128,ech,t=null){const x=prep(cv,w,h),z=cv.width/film.W;x.scale(z,z);const u=t??Math.min(s.d-.1,Math.max(.9,s.d*.55));dessiner(x,film,s.T+u,{ech:z,st:false,mention:false,fige:true});return cv}
export function image2(film,t,w=270,h=480,o={}){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d'),z=w/film.W;x.scale(z,z);dessiner(x,film,t,{ech:z,fige:true,...o});return cv}
export const oublierPortraits=id=>{for(const k of memo.keys())if(k.startsWith(id+'.'))memo.delete(k)};
