// L'épisode ouvert et tout ce qui en découle : voix, film, bande-son, historique, sauvegarde
import{monter,fiche,brancherImages,oublier,charger,quandPret}from'./film.js';import*as Voix from'./voix.js';import*as Son from'./son.js';import*as stock from'./stock.js';import{decoupe,estime}from'./voix-moteur.js';import{neuf}from'./scenariste.js';import*as V from'./vignettes.js';import{livree}from'./maison.js';
export const E={ep:null,film:null,V:{},son:null,manque:0,sale:false,sel:0,exemple:false,avant:[],apres:[],mixe:null};
quandPret(()=>dit('image'));
const amis=new Set();export const quand=f=>{amis.add(f);return()=>amis.delete(f)};const dit=(q,d)=>{for(const f of amis)f(q,d)};
export const troupeDe=()=>E.ep?.troupe||{};
// ---- voix
const persos=new Map();
export const reglage=(r,ep=E.ep)=>{const P=r.qui==='narrateur'?{voix:'narrateur',...(ep.troupe?.narrateur||{})}:fiche(ep,r.qui);return{texte:r.texte.trim(),timbre:r.timbre||P.voix||'narrateur',ton:r.ton||'normal',graine:r.graine||1,hauteurPlus:P.hauteur||0,debit:P.debit||1}};
const cleP=r=>r.sonId+'¦'+r.texte;
export function carte(ep=E.ep){const C={},manque=[];for(const s of ep.scenes)(s.repliques||[]).forEach((r,i)=>{if(!r.texte?.trim())return;const v=r.sonId?persos.get(cleP(r)):Voix.faite(reglage(r,ep));if(v)C[s.id+':'+i]=v;else manque.push(r)});return{C,manque}}
// une voix enregistrée par l'utilisateur : on répartit les mots sur les moments où il parle
export async function voixPerso(r){const k=cleP(r);if(persos.has(k))return persos.get(k);const g=await stock.lire('sons',r.sonId);if(!g)return null;const b=await Son.decoder(await g.blob.arrayBuffer());let x=b.getChannelData(0).slice();if(b.numberOfChannels>1){const y=b.getChannelData(1);for(let i=0;i<x.length;i++)x[i]=(x[i]+y[i])/2}
  const H=441,N=Math.ceil(x.length/H),e=new Float32Array(N);let m=0;for(let i=0;i<N;i++){let s=0;const z=Math.min(x.length,(i+1)*H);for(let j=i*H;j<z;j++)s+=x[j]*x[j];e[i]=Math.sqrt(s/H);m=Math.max(m,e[i])}
  let a=0,z=N-1;while(a<z&&e[a]<m*.08)a++;while(z>a&&e[z]<m*.06)z--;a=Math.max(0,a-6);z=Math.min(N-1,z+12);x=x.slice(a*H,Math.min(x.length,(z+1)*H));let q=0;for(const v of x)q+=v*v;const gain=.125/Math.max(1e-4,Math.sqrt(q/x.length));for(let i=0;i<x.length;i++)x[i]=Math.tanh(x[i]*gain*1.1);
  const plein=[];let tot=0;for(let i=a;i<=z;i++){if(e[i]>m*.1)tot++;plein.push(tot)}const ou=k=>{const c=k*tot;let i=0;while(i<plein.length&&plein[i]<c)i++;return i*H/Son.SR};
  const est=estime(r.texte),fin=est.mots.at(-1)?.t1||1,D=x.length/Son.SR;const mots=est.mots.map(w=>({m:w.m,t0:+ou(w.t0/fin).toFixed(3),t1:+Math.max(ou(w.t0/fin)+.05,ou(w.t1/fin)).toFixed(3)})),vis=est.vis.map(([t,v,l])=>[+ou(t/fin).toFixed(3),v,+Math.max(.04,l*D/fin).toFixed(3)]);
  const v={son:x,mots,vis,duree:D};persos.set(k,v);return v}
export const pret=async()=>Voix.infos().etat==='pret'||livree||stock.petit.lire('voix-ok',false)&&await Voix.dejaLa();
let encours=null;
export async function fabriquerVoix({pas,signal}={}){ // fabrique tout ce qui manque, réplique par réplique
  if(encours){await encours.catch(()=>{});}const ep=E.ep;
  encours=(async()=>{const{manque}=carte(ep);let i=0;for(const r of manque){if(signal?.aborted)throw Object.assign(Error('arrêté'),{code:'arret'});pas?.(i,manque.length,r,0);if(r.sonId){await voixPerso(r)||(delete r.sonId,await Voix.dire(reglage(r,ep)))}else await Voix.dire(reglage(r,ep),k=>pas?.(i,manque.length,r,k));i++;if(E.ep===ep)film()}stock.petit.ecrire('voix-ok',true);pas?.(i,manque.length,null,0)})();
  try{await encours}finally{encours=null}if(E.ep===ep)await mixer()}
// ---- film et bande-son
export function film(){const{C,manque}=carte();E.V=C;E.manque=manque.length;E.film=monter(E.ep,C);E.sale=true;dit('film')}
/** acteurs et décors de l'épisode ouvert ; pas(fait, total) */
export const chargerFilm=pas=>charger(E.film,pas);
let jeton=0;
export function mixer(){const n=++jeton;const p=(async()=>{const f=E.film,b=await Son.mixer(f,E.V,E.ep.volumes);if(n===jeton){E.son=b;E.sale=false;dit('son')}})();E.mixe=p;p.catch(e=>console.error(e));return p}
let attV=0,attS=0,attM=0;
const bientot=async()=>{clearTimeout(attM);attM=setTimeout(()=>{if(E.ep)mixer()},260);clearTimeout(attV);if(E.manque)attV=setTimeout(async()=>{const ep=E.ep;if(!E.manque||!await pret()||ep!==E.ep)return;dit('voix',{etat:'travail'});try{await fabriquerVoix({pas:(i,n)=>dit('voix',{etat:'travail',i,n})});dit('voix',{etat:'fini'})}catch(e){dit('voix',{etat:'panne',e})}},750)};
// ---- modifier, annuler, garder
export function modifier(f,{lot}={}){const avant=JSON.stringify(E.ep);f(E.ep);const ap=JSON.stringify(E.ep);if(ap===avant)return;
  if(!(lot&&E.lot===lot&&performance.now()-E.lotT<1500))E.avant.push(avant);E.lot=lot;E.lotT=performance.now();if(E.avant.length>60)E.avant.shift();E.apres.length=0;detacher();film();bientot();garder();dit('historique')}
function detacher(){if(!E.exemple)return;E.exemple=false;E.ep.id=neuf('ep');for(const s of JSON.parse(E.avant.at(-1)).scenes)for(const r of s.repliques||[])Voix.ranger(reglage(r));dit('copie')}
const bouge=(de,vers)=>{if(!de.length)return;vers.push(JSON.stringify(E.ep));const id=E.ep.id;E.ep=JSON.parse(de.pop());E.ep.id=id;E.sel=Math.min(E.sel,E.ep.scenes.length-1);E.lot=null;film();bientot();garder();dit('historique');dit('scenes')};
export const annuler=()=>bouge(E.avant,E.apres),retablir=()=>bouge(E.apres,E.avant);
export function garder(tout){clearTimeout(attS);const go=async()=>{if(!E.ep||E.exemple)return;const ep=E.ep;let affiche;try{const s=E.film.S[0];const L=E.film.V;await charger({S:[s]}).catch(()=>{});affiche=V.image2(E.film,s.T+Math.min(s.d-.1,Math.max(1,s.d*.5)),L?384:216,L?216:384,{st:false,mention:false}).toDataURL('image/jpeg',.74)}catch{}await stock.ecrire('episodes',ep.id,{...JSON.parse(JSON.stringify(ep)),affiche,modifie:Date.now()});dit('garde')};if(tout)return go();attS=setTimeout(go,900)}
export function ouvrir(ep,{exemple=false}={}){ep.scenes.forEach(s=>{s.id||=neuf('s')});E.ep=ep;E.exemple=exemple;E.sel=0;E.avant=[];E.apres=[];E.son=null;E.lot=null;E.V={};film();dit('ouvre');images(ep)}
export async function preparer(){ // voix déjà faites, voix perso, puis mélange
  const ep=E.ep;for(const s of ep.scenes)for(const r of s.repliques||[]){if(r.sonId)await voixPerso(r).catch(()=>{});else if(r.texte?.trim()&&!Voix.faite(reglage(r,ep))){const k=Voix.cle(reglage(r,ep)),g=await stock.lire('voix',k).catch(()=>null);if(g)await Voix.dire(reglage(r,ep))}}
  if(E.ep!==ep)return;film();await mixer()}
// ---- images et vidéos importées
const im=new Map();
export async function images(ep=E.ep){for(const s of ep.scenes)if(s.image&&!im.has(s.image)){const g=await stock.lire('images',s.image);if(!g)continue;await brancher(s.image,g.blob)}oublier();if(E.ep===ep)dit('film')}
export async function brancher(id,blob){const u=URL.createObjectURL(blob);if(blob.type.startsWith('video')){const v=document.createElement('video');Object.assign(v,{src:u,muted:true,playsInline:true,preload:'auto',loop:true});v.setAttribute('playsinline','');await new Promise(r=>{v.onloadeddata=r;v.onerror=r;setTimeout(r,6000)});const g={v,u};im.set(id,g);v.addEventListener('seeked',()=>{if(!g.fixe)g.fixe=arret(v);if(!lecture.joue&&!lecture.pasApas)dit('image')});try{v.currentTime=Math.min(.4,(v.duration||1)/3)}catch{}}else{const i=new Image();i.src=u;await i.decode().catch(()=>{});im.set(id,{i,u})}}
const arret=v=>{const c=document.createElement('canvas'),k=Math.min(1,540/Math.max(1,v.videoWidth));c.width=Math.max(2,v.videoWidth*k|0);c.height=Math.max(2,v.videoHeight*k|0);try{c.getContext('2d').drawImage(v,0,0,c.width,c.height)}catch{}return c};   // image fixe d'une vidéo, pour les vignettes
export const imageDe=id=>im.get(id);
export const lecture={joue:false,pasApas:false};
brancherImages((id,u,o)=>{const g=im.get(id);if(!g)return null;if(g.i)return g.i;const v=g.v;if(o?.fige)return g.fixe||null;if(!v.duration)return v.readyState>1?v:g.fixe;if(lecture.pasApas)return v;const t=u%v.duration;if(lecture.joue){if(v.paused){v.currentTime=t;v.play().catch(()=>{})}else if(Math.abs(v.currentTime-t)>.35)v.currentTime=t}else{if(!v.paused)v.pause();if(Math.abs(v.currentTime-t)>.08&&!v.seeking)v.currentTime=t}return v.readyState>1&&!v.seeking?v:g.fixe||null});
export const pauseVideos=()=>{for(const g of im.values())if(g.v&&!g.v.paused)g.v.pause()};
// pour l'export : la vidéo importée est avancée image par image
export async function caler(t){const s=E.film.S.find((s,i,L)=>t>=s.T&&(!L[i+1]||t<L[i+1].T));const g=s?.fond==='image'&&im.get(s.image);if(!g?.v||!g.v.duration)return;const v=g.v,q=Math.min(v.duration-.02,(t-s.T)%v.duration);if(Math.abs(v.currentTime-q)<.008)return;await new Promise(r=>{const f=()=>{v.removeEventListener('seeked',f);r()};v.addEventListener('seeked',f);setTimeout(f,700);v.currentTime=q})}
// ---- épisodes prêts : leurs voix sont livrées avec l'appli
let bank=null;
export async function voixExemple(ep){bank??=fetch('exemples/voix.json').then(r=>r.json());const L=(await bank)[ep.id];if(!L)return;const b=await Son.decoder(await(await fetch('exemples/'+ep.id+'.mp3')).arrayBuffer()),x=b.getChannelData(0);for(const q of L){const[sid,i]=q.k.split(':'),r=ep.scenes.find(s=>s.id===sid)?.repliques?.[+i];if(!r)continue;const a=Math.round(q.t*Son.SR);Voix.ajouter(Voix.cle(reglage(r,ep)),{son:x.slice(a,a+Math.round(q.d*Son.SR)),mots:q.mots,vis:q.vis,duree:q.d})}}
export{decoupe};
