// Où tourne l'appli : dans Claude, dans un programme pour ordinateur, sur Android, ou dans un navigateur (iPhone). Ici se règle tout ce qui change d'un endroit à l'autre.
import{copier}from'./dom.js';
/** vrai pour l'appli indépendante, celle qui vit hors de Claude */
export const autonome=document.querySelector('meta[name="yobou"]')?.content==='autonome';
export const bureau=self.yobouBureau||null,android=self.YobouAndroid||null;
/** voix et outils déjà livrés avec le programme : rien à télécharger */
export const livree=!!(bureau||android);
const na=navigator,U=na.userAgent;
export const ios=/iPhone|iPad|iPod/.test(U)||na.platform==='MacIntel'&&na.maxTouchPoints>1;
export const installee=()=>livree||matchMedia('(display-mode:standalone)').matches||na.standalone===true;
export const ouvrirLien=u=>{if(bureau)bureau.ouvrir(u);else if(android)android.ouvrir(u);else self.open(u,'_blank','noopener')};
export const mettrePapier=async t=>{try{if(bureau){await bureau.copier(t);return true}if(android){android.copier(t);return true}}catch{}return copier(t)};
export async function lirePapier(){try{if(bureau)return await bureau.coller();if(android)return android.coller()||'';return await na.clipboard.readText()}catch{return''}}
/** empêcher l'appareil de s'endormir pendant une longue fabrication */
export const eveil=on=>{try{bureau?.veille(on);android?.veille(on)}catch{}};
/** range la vidéo là où l'appareil range ses vidéos ; rend {etat:'garde'|'annule'|'partage'|'telecharge', ou} */
export async function enregistrer(blob,nom){
  if(bureau)return bureau.enregistrer(nom,await blob.arrayBuffer());
  if(android){const id=android.debut(nom,blob.type||'video/mp4');if(!id)throw Error('écriture');const P=768*1024;
    for(let o=0;o<blob.size;o+=P){const b=new Uint8Array(await blob.slice(o,o+P).arrayBuffer());let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));if(!android.morceau(id,btoa(s))){android.rater(id);throw Error('écriture')}if(o%(P*8)===0)await new Promise(f=>setTimeout(f))}
    const ou=android.fin(id);if(!ou)throw Error('écriture');return{etat:'garde',ou}}
  const f=new File([blob],nom,{type:blob.type||'video/mp4'});
  if((ios||/Android/.test(U))&&na.canShare?.({files:[f]})){try{await na.share({files:[f]});return{etat:'partage'}}catch(e){if(e?.name==='AbortError')return{etat:'annule'}}}
  const u=URL.createObjectURL(blob),a=Object.assign(document.createElement('a'),{href:u,download:nom});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);return{etat:'telecharge'}}
/** après l'enregistrement : voir le dossier (ordinateur) ou envoyer à quelqu'un (Android) */
export const suiteDe=r=>r?.etat==='garde'&&r.ou?bureau?['Voir le dossier',()=>bureau.montrer(r.ou)]:android?['Partager',()=>android.partager(r.ou)]:null:null;
