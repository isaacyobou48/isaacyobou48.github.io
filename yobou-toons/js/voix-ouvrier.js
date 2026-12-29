// Ouvrier des voix : télécharge le modèle une seule fois, puis fabrique les répliques une par une.
// Il tourne à part de la page ; si l'appareil le refuse, voix.js l'appelle directement dans la page.
import{creerMoteur,gonfle}from'./voix-moteur.js';import{jouer}from'./timbres.js';
let moteur=null,enCours=null,poste=null;const file=[];
const RESERVE='yobou-toons-voix';
async function morceau(url,cle,avance,livree){ // réserve du téléphone d'abord, réseau sinon
  let res=null;if(!livree)try{res=await caches.open(RESERVE)}catch{}
  if(res){try{const r=await res.match(cle);if(r){const b=new Uint8Array(await r.arrayBuffer());avance(b.length,1);return b}}catch{}}
  let essai=0;for(;;){try{
    const r=await fetch(url);if(!r.ok)throw Error('réseau '+r.status);
    const L=[];let n=0;if(r.body?.getReader){const g=r.body.getReader();for(;;){const{done,value}=await g.read();if(done)break;L.push(value);n+=value.length;avance(value.length,0)}}else{const b=new Uint8Array(await r.arrayBuffer());L.push(b);n=b.length;avance(n,0)}
    const o=new Uint8Array(n);let p=0;for(const b of L){o.set(b,p);p+=b.length}
    if(res){try{await res.put(cle,new Response(o.slice(),{headers:{'content-type':'application/octet-stream'}}))}catch{}}
    return o}catch(e){if(++essai>2)throw e;await new Promise(f=>setTimeout(f,900*essai));avance(0,2)}}}
async function charger({base,wasm,meta}){
  if(moteur)return;if(enCours)return enCours;
  enCours=(async()=>{const total=meta.tailles.reduce((a,b)=>a+b.z,0);let recu=0,vu=0,cache=true;
    const dit=(n,c)=>{recu+=n;if(!c)cache=false;const t=performance.now();if(t-vu>90||recu>=total){vu=t;poste({type:'avance',recu:Math.min(recu,total),total,cache})}};
    const lire=n=>{let part=0;return morceau(base+n,'/voix/'+meta.version+'/'+n,(k,c)=>{if(c===2){recu-=part;part=0}part+=k;dit(k,c)},meta.livree)};
    const w=await(await fetch(wasm)).arrayBuffer(),f=await gonfle(await lire(meta.fichiers[0]));
    moteur=await creerMoteur({wasm:w,meta,flottants:f,octets:async poser=>{let o=0;for(const n of meta.fichiers.slice(1)){const b=await gonfle(await lire(n));poser(o,b);o+=b.length}}});
    if(!meta.livree)try{const c=await caches.open(RESERVE);for(const k of await c.keys())if(!k.url.includes('/voix/'+meta.version+'/'))await c.delete(k)}catch{}
    poste({type:'pret'})})();
  try{await enCours}finally{enCours=null}}
let actif=false,pasAuto=8;   // 8 passes : voix plus nette ; un appareil lent descend jusqu'à 5
async function suite(){if(actif||!moteur)return;actif=true;try{while(file.length){const q=file.shift();
    try{const a=performance.now(),r=jouer(moteur,{...q.r,pas:q.r.pas||pasAuto},k=>poste({type:'pas',id:q.id,k}));if((performance.now()-a)/1000/r.duree>5.5)pasAuto=Math.max(5,pasAuto-1);poste({type:'dit',id:q.id,son:r.son,mots:r.mots,vis:r.vis,duree:r.duree,ms:performance.now()-a},[r.son.buffer])}
    catch(e){poste({type:'erreur',id:q.id,m:String(e?.message||e)})}
    await new Promise(f=>setTimeout(f))}}finally{actif=false}}
async function recoit(d){
  if(d.type==='charger'){try{await charger(d);suite()}catch(e){poste({type:'panne',m:String(e?.message||e)})}}
  else if(d.type==='dire'){file.push(d);suite()}
  else if(d.type==='annuler')file.length=0}
export const dansLaPage=f=>{poste=f;return recoit};
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope){poste=(m,t)=>postMessage(m,t);onmessage=({data})=>recoit(data);poste({type:'la'})}
