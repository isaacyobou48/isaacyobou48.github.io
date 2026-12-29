// Réalisation : transforme un épisode (scénario) en images de cinéma, à n'importe quel instant t.
import{Moteur,image}from'./moteur3d.js';import{POSES,MIMES,mimique,marche}from'./gestes.js';import{poser}from'./poses3d.js';import{Plateau,VUES,cadrePlein,surPlaque,voile,FOV,PW,PH}from'./plateau.js';import{geometrie,TENUE,OBJETS,PENDUS}from'./objets3d.js';import{socle}from'./garderobe.js';import{gesteBete}from'./betes.js';import*as X from'./textes.js';import{estime}from'./voix-moteur.js';import{TROUPE,COIFFES,EXTRAS,TETE}from'./fiches.js';import{DECORS}from'./decors.js';import{repeindre}from'./habillage.js';
export{POSES,MIMES};const RAD=Math.PI/180,{borne,mix,lisse,rebond}=X,n3=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
export const FORMATS={vertical:[1080,1920],large:[1920,1080],carre:[1080,1160]};export const taille=ep=>FORMATS[ep?.format]||FORMATS.vertical;
/** la fiche, avec la tenue choisie pour une scène */
export const habit=(P,t)=>t&&t!==P.acteur&&socle(t)===socle(P.acteur)?{...P,acteur:t}:P;
export const fiche=(ep,id)=>{const b=TROUPE[id],o=ep?.troupe?.[id];return b?(o?{...b,...o}:b):o||TROUPE.petit};
// ---- le studio 3D : un seul moteur, acteurs et décors gardés en mémoire
let M=null,PL=null;const actes=new Map(),objs=new Map(),amis=new Set();
export const quandPret=f=>{amis.add(f);return()=>amis.delete(f)};const dit=()=>{for(const f of amis)f()};
export function moteur(){if(M&&M.g.isContextLost()){M=null;PL=null;actes.clear();objs.clear();flous.clear()}if(!M){M=new Moteur();PL=new Plateau('decors/',DECORS)}return M}
export const plateau=()=>{moteur();return PL};
let photos=null;export const brancherPhotos=f=>photos=f;      // (id de photo) -> {tex: image, h: corrections}
const petit=()=>Math.min(screen.width,screen.height)<900;
export function acteur(n){const m=moteur();let a=actes.get(n);if(!a){a={pret:null};actes.set(n,a);a.p=(async()=>{const x=await m.charger('acteurs/'+n,petit()?1536:2048);a.pret=x;return x})().catch(e=>{actes.delete(n);throw e})}a.vu=performance.now();return a}
function objet(n){let o=objs.get(n);if(!o){o=moteur().objet(geometrie(n));objs.set(n,o)}return o}
/** tout ce qu'il faut pour jouer ce personnage : modèle, coiffure empruntée, photo */
const besoins=P=>{const L=[P.acteur];for(const q of P.plus||[])L.push(q.de);const c=COIFFES[P.coiffe];if(c?.de&&(P.photo||P.coiffe!==TROUPE[P.base||P.id]?.coiffe))L.push(c.de);for(const e of P.extras||[])if(EXTRAS[e])L.push(EXTRAS[e].de);return[...new Set(L)]};
const clef=P=>P.photo?['ph',P.photo.id,P.photo.v||0,P.acteur,P.teinte||0].join(':'):P.teinte||P.peau?P.acteur+'~'+(P.teinte||0)+(P.peau||''):P.acteur;
function habiller(P){const a=actes.get(clef(P))?.pret;if(!a)return null;const org=P.photo?'':TROUPE[P.base||P.id]?.coiffe,x={a,cache:[],plus:[]};const mets=q=>{const o=actes.get(q.de)?.pret;if(o)x.plus.push({a:o,parts:q.parts})};
 if(P.coiffe&&P.coiffe!==org){x.cache.push(...TETE);const c=COIFFES[P.coiffe];if(c?.de)mets(c)}for(const e of P.extras||[]){const q=EXTRAS[e];if(q)mets(q)}if(P.photo)x.cache.push('sourcils','cils','lunettes','verres','barbe');return x}
/** la peinture d'un acteur, décodée, pour la modifier */
export const atlas=async n=>moteur().peinture('acteurs/'+n,petit()?1536:2048);
export async function chargerPerso(P){const L=besoins(P).map(n=>acteur(n).p),k=clef(P);if(k!==P.acteur){if(!actes.has(k)){const e={pret:null};actes.set(k,e);e.p=(async()=>{const base=await acteur(P.acteur).p,m=moteur();let x;if(P.photo&&photos)x=await photos(P,base,m).catch(er=>{console.warn('photo',er);return null});if(!x){const c=repeindre(await atlas(P.acteur),{teinte:P.teinte,peau:P.peau||P.photo?.peau});x=m.clone(base,{tex:m.texture(c)})}e.pret=x;return x})().catch(er=>{actes.delete(k);throw er})}L.push(actes.get(k).p)}await Promise.all(L)}
export const oublierPerso=id=>{for(const k of actes.keys())if(k.startsWith('ph:'+id))actes.delete(k)};
const cours=new Map();
/** charge acteurs et décors d'un film ; pas(fait, total) */
export async function charger(film,pas){moteur();const T=[],vus=new Set();for(const s of film.S)if(s.fond!=='image'){for(const p of s.ps){const k=clef(p.P)+JSON.stringify([p.P.coiffe,p.P.extras]);if(!vus.has(k)){vus.add(k);T.push(()=>chargerPerso(p.P))}}for(const v of vuesDe(s)){const d=[s.decor,v,s.moment].join('|');if(!vus.has(d)){vus.add(d);T.push(()=>PL.preparer(s.decor,[v],s.moment||'jour'))}}}let n=0;await Promise.all(T.map(f=>f().then(()=>pas?.(++n,T.length))))}
const vuesDe=s=>s.vues||(s.vues=[...new Set(['face',...s.pl.filter(p=>p.type!=='large').map(p=>PL.derriere(camera(s,p,p.a+.01),s.W,s.H,s.decor).vue)])]);
const scenePrete=s=>s.fond==='image'||(vuesDe(s).every(v=>PL.fond(s.decor,v,s.moment||'jour'))&&s.ps.every(p=>persoPret(p.P)));
function demander(film,s){const k=s.id+s.decor+s.moment+s.ps.map(p=>p.id).join();if(cours.has(k))return;cours.set(k,1);charger({S:[s]}).then(()=>{cours.delete(k);dit()},e=>{console.warn('chargement',e.message);setTimeout(()=>cours.delete(k),2500)})}
const flous=new Map();function fondFlou(decor,vue,mo,niv){const k=[decor,vue,mo,niv].join('|');let f=flous.get(k);if(!f){const src=PL.fond(decor,vue,mo);if(!src)return null;const c=document.createElement('canvas');c.width=PW/2;c.height=PH/2;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(src,0,0,PW/2,PH/2);f=M.flouter(c,niv?3.6:1.7);flous.set(k,f);if(flous.size>8)flous.delete(flous.keys().next().value)}return f}
export const oublier=()=>flous.clear();
// ---- mise en place : positions, minutage, réactions, découpage en plans
const PLACES={vertical:{1:[[0,0,14]],2:[[-.46,0,50],[.46,0,-50]],3:[[-.62,.12,52],[.02,-.62,4],[.62,.12,-52]],4:[[-.66,.22,52],[-.27,-.62,22],[.29,-.72,-22],[.66,.22,-52]]},large:{1:[[0,0,14]],2:[[-.60,0,52],[.60,0,-52]],3:[[-1.02,.08,52],[.03,-.42,4],[1.02,.08,-52]],4:[[-1.42,.12,52],[-.48,-.42,24],[.50,-.48,-24],[1.42,.12,-52]]}};
const H0={djo:1.83,go:1.76,tantie:1.68,tonton:1.81,costaud:1.83,petit:1.42,petite:1.32,voisine:1.75,patron:1.82,apprenti:1.8,grace:1.68,fatim:1.68,prisca:1.70,junior:1.43,princesse:1.10,yao:.96,chien:.50,chat:.39,chevre:.67,mouton:.80,coq:.52,poule:.44,boeuf:1.21,ane:1.03};
export const grandeur=P=>(H0[socle(P.acteur)]||1.75)*(P.taille||1);
export function monter(ep,voix={}){const[W,H]=taille(ep),V=W>H,S=[];let T=0;const connus=new Set();
 ep.scenes.forEach((s,si)=>{
  const ps=(s.persos||[]).slice(0,4).map(p=>({...p,P:habit(fiche(ep,p.id),p.tenue)})),n=ps.length,cours=s.action==='poursuite'&&n>1;
  const Q=PLACES[V?'large':'vertical'][Math.max(1,n)]||[];ps.forEach((p,i)=>{const q=Q[i];p.x=q[0];p.z=q[1];p.cap=q[2];p.h=grandeur(p.P);if(n>1&&!cours&&ps.every(p=>p.P.bete)){const g=borne(Math.max(...ps.map(p=>grandeur(p.P)))/1.05,.55,1.5);p.x*=g;p.z*=g}if(p.sens)p.cap=Math.abs(p.cap)*(p.sens==='gauche'?-1:1);if(cours){p.x=(i===n-1?.75:-.75-.5*(n-2-i))*(V?1.25:.62);p.z=i%2*.25;p.cap=78}p.X=540+p.x*380});
  // enfants : un peu plus près de la caméra quand un adulte est à côté
  if(!cours&&n===2&&Math.abs(ps[0].h-ps[1].h)>.25)ps.find(p=>p.h===Math.min(...ps.map(q=>q.h))).z+=.16;
  const deb=(s.bandeau?1.25:s.titre&&s.bruit==='choc'?.8:s.titre&&!si?.55:si?.32:.5),rep=[];let t=deb+(ps.some(p=>/marche|court/.test(p.entree||''))?.8:0);
  (s.repliques||[]).forEach((r,ri)=>{const v=voix[s.id+':'+ri]||estime(r.texte||'…',r.ton==='crie'?1.08:1),q={...r,...v,qui:r.qui,texte:r.texte,t0:t,t1:t+v.duree,i:ri};q._pages=null;rep.push(q);const re=r.reactions&&Object.keys(r.reactions).some(k=>k!==r.qui&&ps.some(p=>p.id===k));q.re=re;t+=v.duree+(r.pause??(re?.72:.22))});
  const mini=+s.duree||(rep.length?0:(s.titre||s.bandeau||s.onomatopee?2.8:2.4)),d=Math.max(mini,(rep.length?rep.at(-1).t1:0)+(s.queue??(rep.at(-1)?.re?1.0:.75)));
  ps.forEach(p=>{const K=[{t:-9,h:p.humeur||'neutre',g:p.geste||'repos',o:p.objet}];rep.forEach(r=>{if(r.qui===p.id)K.push({t:r.t0-.14,h:r.humeur||K.at(-1).h,g:r.geste||K.at(-1).g,o:r.objet||K.at(-1).o});const x=r.reactions?.[p.id];if(x)K.push({t:x.apres!=null?r.t0+x.apres:Math.max(r.t0+.3,r.t1-Math.min(.6,(r.t1-r.t0)*.3)),h:x.humeur||K.at(-1).h,g:x.geste||K.at(-1).g,o:K.at(-1).o})});if(p.fin)K.push({t:Math.max(.5,d-(p.fin.avant??1)),h:p.fin.humeur||K.at(-1).h,g:p.fin.geste||K.at(-1).g,o:K.at(-1).o});p.K=K.sort((a,b)=>a.t-b.t)});
  const sc={...s,decor:DECORS[s.decor]?s.decor:'cour',ps,rep,d,T,si,cours,W,H,V,tt:s.titre&&s.bruit==='choc'?.4:.22,obj:[]};sc.pl=decouper(sc);sc.noms=[];if(ep.noms!==false)for(const p of ps)if(!connus.has(p.id)){const pl=sc.pl.find(q=>q.qui===p.id&&q.type!=='large'&&q.b-q.a>1.1);if(pl){connus.add(p.id);sc.noms.push({p,a:pl.a+.12,b:Math.min(pl.b,pl.a+2.3)})}}
  if(s.onomatopee?.texte){const q=s.onomatopee;sc.onomatopee={...q,t:q.t??(q.quand==='debut'?.25:q.quand==='fin'?Math.max(.3,d-1.45):Math.max(.3,d*.42)),x:si%2?.66:.34,y:V?.30:.40}}
  S.push(sc);T+=d});
 const fin=ep.fin===false?0:3;return{ep,S,duree:T+fin,fin,tFin:T,W,H,V}}
/** le découpage : quel plan montre quoi, et quand */
function decouper(s){const L=[],R=s.rep,n=s.ps.length,met=(a,b,o)=>{if(b-a<.3&&L.length){L.at(-1).b=b;return}L.push({a,b,...o})},force={serre:'gros',gros:'gros',moyen:'moyen',large:'large',epaule:'epaule'};
 if(s.cours||s.action==='danse'||!n||s.fond==='image'){met(0,s.d,{type:'large'});return L}
 if(!R.length){const t=force[s.plan];if(t&&t!=='large')met(0,s.d,{type:t,qui:s.ps[0].id});else{met(0,s.d>2.2?s.d*.5:s.d,{type:'large'});if(s.d>2.2)met(s.d*.5,s.d,{type:/rage|panique|choc|pleure|peur/.test(s.ps[0].humeur)?'gros':'moyen',qui:s.ps[0].id})}return L}
 let t=0;R.forEach((r,i)=>{const f=R[i+1]?R[i+1].t0-.10:s.d,q=s.ps.find(p=>p.id===r.qui),lg=r.t1-r.t0;if(!q){met(t,f,{type:'large'});t=f;return}
  const hu=q.K.filter(k=>k.t<=r.t0+.1).at(-1).h,fort=/rage|panique|choc|pleure|peur/.test(hu);let type=force[r.plan],a=t;
  if(!i&&(type!=='gros'||s.bandeau||s.titre)&&type!=='large'){const e=Math.min(f,r.t0+(lg>2.6?1.25:lg>1.7?.85:s.bandeau?.0:lg));met(t,e,{type:'large'});if(f-e<.85){L.at(-1).b=f;t=f;return}a=e}
  if(!type)type=fort?'gros':i===R.length-1&&i>1?'gros':n>1&&s.V&&i%3===1?'epaule':i%2?'gros':'moyen';if(type==='epaule'&&(!s.V||n<2||s.ps.some(p=>p.P.bete)))type='moyen';
  const k=q.K.filter(k=>k.t<=r.t0+.1).at(-1);if(type==='gros'&&k.o&&OBJETS.includes(k.o)&&!/^(repos|appel|boit|micro|telephone)$/.test(k.g)&&k.o!=='sac')type='moyen';
  const re=r.re&&s.ps.find(p=>r.reactions[p.id]);if(re&&f-a>1.5){const c=Math.max(a+.8,Math.min(r.t1-Math.min(.45,lg*.22),f-.95));met(a,c,{type,qui:q.id});met(c,f,{type:'gros',qui:re.id})}
  else if(f-a>4.6&&type!=='large'){const c=a+(f-a)*.52;met(a,c,{type:type==='gros'?'moyen':type,qui:q.id});met(c,f,{type:'gros',qui:q.id})}else met(a,f,{type,qui:type==='large'?undefined:q.id});t=f});if(L.length)L.at(-1).b=s.d;return L}
// ---- caméra
const mesure=p=>{const c=(actes.get(clef(p.P))||actes.get(p.P.acteur))?.pret?.h,k=.1*(p.P.taille||1);if(!c)return{haut:p.h,yeux:p.h-.125,menton:p.h-.24};return{haut:(c.crane[1]-c.sol)*k,yeux:(c.crane[2]-c.sol)*k,menton:(c.crane[8]-c.sol)*k}};
/** où va la tête dans un geste, par rapport au corps bien droit (m, dans le décor) : la caméra recadre dessus */
const ecarts=new WeakMap(),bete=p=>{const h=(actes.get(clef(p.P))||actes.get(p.P.acteur))?.pret?.h;return h?.bete?h:null};
function ecart(p,g){const a=(actes.get(clef(p.P))||actes.get(p.P.acteur))?.pret;if(!a)return[0,0,0];let m=ecarts.get(a);if(!m)ecarts.set(a,m={});if(!m[g]){const I=a.h.os.indexOf('head'),B=a.h.bete,b=poser(a.h,B?gesteBete(a.h,g,.35):POSES[g](.35)).pos[I],r=B?poser(a.h,gesteBete(a.h,'repos',.35)).pos[I]:a.h.tete[I];m[g]=[b[0]-r[0],b[1]-r[1],b[2]-r[2]+(B?a.h.crane[3]*.62+a.h.crane[4]*.38:0)]}return m[g]}
function suivi(p,u){let i=0;p.K.forEach((k,j)=>{if(u>=k.t)i=j});const A=ecart(p,gesteDe(p.K[Math.max(0,i-1)],false)),B=ecart(p,gesteDe(p.K[i],false)),k=i?lisse((u-p.K[i].t)/.5):1,z=.1*(p.P.taille||1),e=A.map((v,j)=>mix(v,B[j],k)*z),c=Math.cos(p.cap*RAD),s=Math.sin(p.cap*RAD);return[e[0]*c+e[2]*s,e[1],-e[0]*s+e[2]*c]}
function camera(s,pl,u){const k=borne((u-pl.a)/Math.max(.3,pl.b-pl.a)),m=s.camera||'zoom',A=s.W/s.H,act=s.rep.find(r=>u>=r.t0&&u<r.t1);let se=0;if(m==='tremble')se=1;if(act?.ton==='crie')se=Math.max(se,.55);if(s.titre&&u>s.tt&&u<s.tt+.3)se=1.6*(1-(u-s.tt)/.3);const sx=Math.sin(u*83)*.010*se,sy=Math.cos(u*71)*.010*se;
 const vif=m==='choc'&&u-pl.a<.22?1-rebond((u-pl.a)/.22):0;
 if(pl.type==='large'){const que=s.ps.length&&s.ps.every(p=>p.P.bete),hm=Math.max(que?.62:1.2,...s.ps.map(p=>p.h+(p.K.some(k=>k.t<pl.b-.2&&/^(leve|victoire)$/.test(AVEC[k.o]?.[k.g]||k.g))?.40:0))),xs=s.ps.map(p=>p.x),span=(Math.max(0,...xs)-Math.min(0,...xs))+(s.V?1.1:.86);const HM=3.91*(s.V?.75:1);let z=Math.min(HM/(hm*(s.V?1.30:1.52)),HM*A/span,que?2.7:2.1);z=Math.max(A>PW/PH?1:1,z);let cx=.5,cy=.5;const h=1/z*(A>PW/PH?(PW/PH)/A:1),pied=surPlaque([0,0,.2],VUES.face)[1];cy=s.V?surPlaque([0,hm,0],VUES.face)[1]+h*(s.titre?.315:.37):Math.max(pied+.205-h/2,.5-(1-h)/2*.4);
  if(m==='zoom'||m==='choc')z*=1+.055*lisse(k);else if(m==='recul')z*=1.09-.08*lisse(k);else if(m==='travelling'){z*=1.08;cx+=mix(-.035,.035,lisse(k))}z*=1+vif*.6;if(s.cours)z=Math.min(z,1.25);return{large:true,...VUES.face,fov:FOV,asp:PW/PH,cadre:cadrePlein(s.W,s.H,z,cx+sx*.6,cy+sy*.6),k}}
 const p=s.ps.find(q=>q.id===pl.qui)||s.ps[0],q=s.ps.filter(z=>z!==p).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0],e=mesure(p),gr=p.P.bete?borne((e.haut-e.menton)/.235,.34,2.6)*(s.V?(pl.type==='gros'?1.42:1.18):1):Math.min(1,.45+.55*p.h/1.8),se2=Math.sign(p.cap)||1,av=(m==='recul'?-1:1),sv=suivi(p,u);
 if(pl.type==='epaule'&&q){const dx=p.x-q.x,dz=p.z-q.z,l=Math.hypot(dx,dz)||1,d=[dx/l,dz/l],lat=[-d[1]*Math.sign(dx),d[0]*Math.sign(dx)],eq=mesure(q),Y=Math.max(eq.yeux,e.yeux-.12)+.02;const la=lat[1]>0?lat:[-lat[0],-lat[1]];return{ou:[q.x-d[0]*.95+la[0]*.64+sx,Y+sy,q.z-d[1]*.95+la[1]*.64],vise:[p.x-d[0]*.10-la[0]*.17+sv[0]*.7+sx,mix(e.yeux,e.menton,.6)-.06+sv[1]*.6+sy,p.z+sv[2]*.7],fov:27*(1-.04*k*av)*(1+vif*.5),flou:0,k,de:q.id}}
 const G=pl.type==='gros',h=(G?(s.V?.50:.64):(s.V?1.05:1.28))*gr*(1-(G?.08:.06)*lisse(k)*av)*(1+vif*.55),fov=G?(s.V?21:24):(s.V?25:29),D=h/2/Math.tan(fov*RAD/2),lac=p.cap*(G?.86:.78)*RAD,larg=h*A,fy=p.cap*1.3*RAD,av2=.05*gr,ld=larg*(s.V?(G?.10:.12):(G?.03:.05)),ps=G?1:.75,tx=p.x+sv[0]*ps+av2*Math.sin(fy)+se2*ld*Math.cos(lac),tz=p.z+sv[2]*ps+av2*Math.cos(fy)-se2*ld*Math.sin(lac),y=sv[1]*ps+(p.P.bete?(G?mix(e.haut,e.menton,.55)-h*(s.V?.02:.055):e.haut-h*(s.V?.34:.26)):G?mix(e.yeux,e.menton,.45)-h*(s.V?.02:.075):e.haut-h*(s.V?.42:.355));return{ou:[tx+Math.sin(lac)*D+sx*h,y+(G?.02:.06)*D+sy*h,tz+Math.cos(lac)*D],vise:[tx+sx*h,y+sy*h,tz],fov,flou:G?1:0,k}}
// ---- jeu d'acteur à l'instant u
const VIS={A:[1,0,.12,0],E:[.5,0,.5,0],I:[.14,0,.9,0],O:[.5,.7,0,0],U:[.18,1,0,0],M:[0,0,0,1],F:[.06,0,.25,.45],S:[.12,.05,.42,0],C:[.3,.05,.12,0],_:[0,0,0,0]};
const ajoute=(P,o)=>{const q={...P};for(const k in o){const a=P[k]||[0,0,0];q[k]=o[k].map((x,i)=>x+(a[i]||0))}return q};
const CALME=/^(repos|debout|hanches|croises)$/,AVEC={verre:{leve:'trinque',victoire:'trinque',salue:'trinque'},sac:{tient:'tend',montre:'tend',leve:'tend',victoire:'tend',explique:'tend'},assiette:{leve:'tient1',montre:'tient1',tient:'tient1',explique:'tient1'}};
const tenu=(o,g)=>o&&OBJETS.includes(o)?{a:objet(o==='telephone'&&g==='appel'?'telephone_oreille':o),main:TENUE[o]?.[0]||'r',pend:PENDUS.has(o),joue:o==='telephone'&&g==='appel'}:null;
const gesteDe=(k,on,dos)=>{let g=POSES[k.g]?k.g:'repos';if(k.o&&CALME.test(g)&&TENUE[k.o]&&POSES[TENUE[k.o][1]])g=TENUE[k.o][1];if(on&&CALME.test(g)&&g!=='croises'&&!k.o&&!/pleure|triste|peur|dort/.test(k.h))g='explique';if(dos&&!CALME.test(g))g='repos';return AVEC[k.o]?.[g]||g};
function jeu(s,p,u,tg,dos){const i0=s.ps.indexOf(p),gr=(p.id.charCodeAt(0)*7+i0*13)%10/10;let i=0;p.K.forEach((k,j)=>{if(u>=k.t)i=j});const a=p.K[Math.max(0,i-1)],b=p.K[i],ck=i?borne((u-b.t)/.32):1,h=b.h;
 const parle=s.rep.find(r=>r.qui===p.id&&u>=r.t0-.02&&u<r.t1+.05),autre=s.rep.find(r=>r.qui!==p.id&&u>=r.t0-.1&&u<r.t1+.1),ent=arrivee(s,p,u);
 let bouche=null,vol=0;if(parle){const w=u-parle.t0,q=[0,0,0,0];let n=0;for(const[t,v,l]of parle.vis){if(w<t-.07||w>t+l+.07)continue;const z=lisse((w-(t-.055))/.055)*lisse((t+l+.055-w)/.055),V=VIS[v]||VIS.C;for(let j=0;j<4;j++)q[j]+=V[j]*z;n+=z}const f=(parle.ton==='crie'||/rage|panique/.test(h)?1.35:parle.ton==='chuchote'?.62:1)/Math.max(1,n);bouche={a:borne(q[0]*f,0,1.25),o:borne(q[1]*f),e:borne(q[2]*f,0,1.2),m:borne(q[3])};vol=Math.min(1,n)}
 const te=Math.floor(tg*15)/15,gk=(k,on)=>gesteDe(k,on,dos);
 const tb=te-(s.T+Math.max(0,b.t)),A=gk(a,false),on=parle&&u>parle.t0+.15&&u<parle.t1-.1,B=gk(b,false),amp=parle?.ton==='crie'?1.6:1;
 const sg=Math.sign(p.cap)||1,cib=autre?s.ps.find(z=>z.id===autre.qui):s.ps.length>1?(parle&&parle.a?s.ps.find(z=>z.id===parle.a):s.ps.filter(z=>z!==p).sort((x,y)=>Math.abs(x.x-p.x)-Math.abs(y.x-p.x))[0]):null;
 let yaw=0,pit=0,ry=0,rx=0;if(cib&&!s.cours&&!/dort|gene|triste|pleure/.test(h)){const ang=Math.atan2(cib.x-p.x,cib.z-p.z)/RAD;let d=((ang-p.cap+540)%360)-180;d=borne(d,-70,70);yaw=d*.36;ry=d*.22*RAD;const dy=(cib.h-p.h)/(Math.hypot(cib.x-p.x,cib.z-p.z)+.2);pit=borne(-dy*22,-16,16)*(p.P.bete?.42:1);rx=borne(-dy*.28,-.2,.2)}else if(/gene|triste/.test(h)){pit=9;yaw=-sg*8;rx=.16;ry=-sg*.12}
 if(/malin|reflechit/.test(h)){ry+=sg*-.18;rx-=.05}
 const resp=Math.sin(te*1.9+gr*6)*.8,oc=vol?{tete:[Math.sin(te*6.3+gr)*2.6*amp*vol,Math.sin(te*3.1+gr)*2.4,Math.sin(te*2.3+gr)*1.8]}:{tete:[Math.sin(te*.9+gr*4)*.8,Math.sin(te*.6+gr*5)*1.4,Math.sin(te*.7+gr)*1]};const plus={tete:[oc.tete[0]+pit,oc.tete[1]+yaw,oc.tete[2]],buste:[resp+(h==='rire'?4+3*Math.sin(te*17):0),yaw*.18,Math.sin(te*.8+gr*3)*.7],epaules:[resp*.5+(h==='rire'?3+3*Math.sin(te*17):0),resp*.5+(h==='rire'?3+3*Math.sin(te*17):0)]};
 const an=bete(p),geste=(g,t)=>an?gesteBete(an,g,t,h,te+gr*3):POSES[g](t),pas=(t,c)=>an?gesteBete(an,c?'cours':'marche',t,h,te):marche(t,c);
 let pose;if(ent.v)pose=pas(te+gr,ent.v>1?1:0);else if(s.cours)pose=an||i0===s.ps.length-1||!/menace|frappe|accuse/.test(B)?pas(te+gr*.4,1):{...marche(te+gr*.4,1),bras_r:POSES.menace(te).bras_r,main_r:'poing'};else if(s.action==='danse')pose=geste('danse',te+i0*.17);
 else{const PA=geste(A,te-(s.T+Math.max(0,a.t))+gr),PB=geste(B,tb+gr),kk=lisse(ck);pose=A===B||kk>=1?PB:{de:PA,vers:PB,k:kk};if(parle&&CALME.test(B)&&!pose.de){const g=gk(b,true),z=lisse((u-parle.t0-.05)/.35)*lisse((parle.t1+.05-u)/.35);if(g!==B&&z>.01)pose={de:PB,vers:geste(g,te+gr),k:z}}}
 pose=pose.de?{de:ajoute(pose.de,plus),vers:ajoute(pose.vers,plus),k:pose.k}:ajoute(pose,plus);
 const c=(tg*.36+gr*.7)%1,cl=c<.045?1-Math.abs(c/.0225-1):0,vis=mimique(h,{de:a.h,k:lisse(ck),cligne:MIMES[h]?.eyeBlinkLeft>.7?0:cl,parle:bouche});
 return{pose,visage:vis,regard:[ry+Math.sin(te*.7+gr*9)*.03,rx],ou:[p.x+ent.x,ent.y,p.z],cap:ent.cap??p.cap,h,parle,ent,o:ck>.72?b.o:a.o,g:ck>.72?B:A}}
function arrivee(s,p,u){let x=0,y=0,v=0,cap;const c=p.x<0||(p.x===0&&p.cap>0)?-1:1,L=(s.V?3.3:1.9);if(p.entree==='marche'||p.entree==='court'){const D=p.entree==='court'?.8:1.6,k=borne(u/D);x=(1-(p.entree==='court'?1-(1-k)**1.5:lisse(k)*.35+k*.65))*c*L;if(k<1){v=p.entree==='court'?2:1;cap=-c*78}}else if(p.entree==='surgit'){const k=rebond(borne((u-.05)/.34));x=(1-k)*c*1.6}else if(p.entree==='tombe'){const k=borne(u/.3);y=(1-k*k)*3}
 if(p.sortie&&u>s.d-1){const k=borne((u-(s.d-1))/1);x+=c*k*k*L;v=p.sortie==='marche'?1:2;cap=c*78}return{x,y,v,cap}}
// ---- une image du film
let imgs=null;export const brancherImages=f=>imgs=f;
function couvrir(c,W,H,im,z,cx,cy){const iw=im.displayWidth||im.videoWidth||im.naturalWidth||im.width,ih=im.displayHeight||im.videoHeight||im.naturalHeight||im.height;if(!iw)return;const k=Math.max(W/iw,H/ih)*z,w=iw*k,h=ih*k;c.drawImage(im,(W-w)*cx,(H-h)*cy,w,h)}
export function dessiner(c,film,t,o={}){const{S,W,H}=film;c.save();c.lineJoin='round';c.lineCap='round';if(t>=film.tFin&&film.fin){const s=S.at(-1);if(s)scene(c,film,s,s.d-.03,film.tFin,{...o,st:false,mention:false,nu:true});X.fin(c,W,H,film.ep,t-film.tFin);X.mention(c,W,H,film.ep,o);c.restore();return}let s=S[0];for(const q of S)if(t>=q.T)s=q;if(s)scene(c,film,s,t-s.T,t,o);c.restore()}
function attente(c,W,H,s){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5a4a9c');g.addColorStop(.5,'#e0685f');g.addColorStop(1,'#ffb366');c.fillStyle=g;c.fillRect(0,0,W,H)}
function scene(c,film,s,u,tg,o){const{W,H,ep}=film,ech=o.ech||1;
 if(s.fond==='image'&&s.image&&imgs){const im=imgs(s.image,u,o),k=borne(u/s.d),m=s.camera||'zoom';let z=1.02,x=.5,y=.42;if(m==='zoom')z+=.12*lisse(k);else if(m==='recul')z+=.14*(1-lisse(k));else if(m==='travelling'){z+=.12;x=lisse(k)}else if(m==='choc')z+=.2*rebond(borne((u-.3)/.18));if(im)couvrir(c,W,H,im,z,x,y);else attente(c,W,H,s);dessus(c,film,s,u,tg,o,null);return}
 let ok=false;try{moteur();ok=scenePrete(s)}catch(e){o.panne?.(e)}if(!ok){attente(c,W,H,s);if(M)demander(film,s);dessus(c,film,s,u,tg,o,null);return}
 const pl=s.pl.find(p=>u<p.b)||s.pl.at(-1),cam=camera(s,pl,u),mo=s.moment||'jour',lum={...PL.lumiere(s.decor,mo)},w=Math.max(16,Math.round(W*ech)),h=Math.max(16,Math.round(H*ech));c.imageSmoothingQuality='high';
 if(cam.large){const f=PL.fond(s.decor,'face',mo),k=cam.cadre;if(s.cours){const v=.42*u,dx=((v%2)+2)%2,wk=k[2]-k[0];for(let i=-1;i<4;i++){const x0=(i-dx-k[0]+.0)/wk*W,ww=W/wk;if(x0>W||x0+ww<0)continue;c.save();if(i&1){c.translate(x0+ww,0);c.scale(-1,1)}else c.translate(x0,0);c.drawImage(f,0,k[1]*PH,PW,(k[3]-k[1])*PH,0,0,ww+1,H);c.restore()}}else c.drawImage(f,k[0]*PW,k[1]*PH,(k[2]-k[0])*PW,(k[3]-k[1])*PH,0,0,W,H)}
 else{const{vue,cadre:k}=PL.derriere(cam,W,H,s.decor),v=vuesDe(s).includes(vue)?vue:'face',f=fondFlou(s.decor,v,mo,cam.flou)||PL.fond(s.decor,v,mo),fw=f.width,fh=f.height;c.drawImage(f,k[0]*fw,k[1]*fh,(k[2]-k[0])*fw,(k[3]-k[1])*fh,0,0,W,H);
  const p=s.ps.find(q=>q.id===pl.qui)||s.ps[0],fa=[Math.sin(p.cap*RAD),0,Math.cos(p.cap*RAD)],vc=n3([cam.ou[0]-cam.vise[0],0,cam.ou[2]-cam.vise[2]]);const L=[0,1,2].map(i=>fa[i]*.30+vc[i]*.34+lum.soleil[i]*.62);L[1]+=.26;const l=n3(L),la=[vc[2],0,-vc[0]],cote=l[0]*la[0]+l[2]*la[2]>0?-1:1;lum.soleil=l;lum.dirContre=n3([-vc[0]*.62+la[0]*cote*.85,.34,-vc[2]*.62+la[2]*cote*.85]);lum.sol=0}
 if(!DECORS[s.decor]?.interieur&&mo!=='nuit')lum.taches={x:s.si*.37,y:s.si*.21,t:tg,force:(mo==='jour'?.60:.80)*(cam.large?.40:1),coul:mo==='jour'?[1.42,1.30,1.08]:[1.60,1.30,.92]};
 const J=s.ps.map(p=>({p,...jeu(s,p,u,tg,cam.de===p.id)})),L=[];for(const j of J){const x=habiller(j.p.P);if(!x)continue;if(!cam.large&&j.p.id!==pl.qui&&j.p.id!==cam.de&&!visible(cam,j,W/H))continue;L.push({...x,pose:j.pose,visage:j.visage,regard:j.regard,ou:j.ou,cap:j.cap,taille:j.p.P.taille||1,tient:x.a.h.bete?null:tenu(j.o,j.g),j})}
 if(L.length){const ss=o.ss||(o.fige?2:ech>.9?(petit()?1.3:1.6):1.5);M.acteurs(L,cam,lum,w,h,{ss,ep:Math.max(.9,Math.min(W,H)*ech/1080*1.55)});c.drawImage(M.sortir(w,h),0,0,w,h,0,0,W,H)}
 if(s.cours)X.vitesse(c,W,H,tg,-1,.35);voile(c,W,H,mo,tg,{interieur:!!DECORS[s.decor]?.interieur,fort:cam.large?1:.8});
 for(const x of L)if(/pleure|gene|panique|peur/.test(x.j.h)&&(cam.large||x.j.p.id===pl.qui)){const r=repere(x,ech,cam,x.j.h==='pleure'?'pleure':'sueur');if(r)(x.j.h==='pleure'?X.larmes:X.sueur)(c,r,tg)}
 if(!o.nu)dessus(c,film,s,u,tg,o,cam)}
function visible(cam,j,A){const z=n3([cam.vise[0]-cam.ou[0],0,cam.vise[2]-cam.ou[2]]),dx=j.ou[0]-cam.ou[0],dz=j.ou[2]-cam.ou[2],pr=dx*z[0]+dz*z[2],la=Math.abs(dx*z[2]-dz*z[0]);if(pr<.35)return false;return la-.42<pr*Math.tan(cam.fov*RAD/2)*A}
/** chemins sur la peau du visage (repères 3D de l'acteur), projetés à l'écran ; un côté tourné vers l'arrière est caché */
const CHEMINS={pleure:[[145,230,119,101,205,207],[374,450,348,330,425,427]],sueur:[[71,139,34,227,137,177],[301,368,264,447,366,401]]};
function repere(x,ech,cam,genre){const a=x.a,h=a.h,I=h.os.indexOf('head'),s=a.sq;if(!s||!h.lm)return null;const R=s.R[I],P=s.pos[I],T=h.tete[I],Mx=x.M,vers=v=>{const d=[v[0]-T[0],v[1]-T[1],v[2]-T[2]],q=[0,1,2].map(l=>P[l]+R[l*3]*d[0]+R[l*3+1]*d[1]+R[l*3+2]*d[2]);return[0,1,2].map(l=>Mx[l]*q[0]+Mx[4+l]*q[1]+Mx[8+l]*q[2]+Mx[12+l])},ec=w=>{const e=M.ecran(w);return[e[0]/ech,e[1]/ech]};
 const cz=(h.crane[3]+h.crane[4])/2,ou=cam.ou,haut=ec(vers([0,h.crane[1],cz])),bas=ec(vers([0,h.crane[8],cz])),r=Math.max(10,Math.hypot(haut[0]-bas[0],haut[1]-bas[1])*.62);
 const L=(CHEMINS[genre]||CHEMINS.sueur).map(c=>{const pts=c.map(i=>{const v=[h.lm[i*3],h.lm[i*3+1],h.lm[i*3+2]],n=[v[0],0,v[2]-cz],l=Math.hypot(n[0],n[2])||1,w=vers(v),w2=vers([v[0]+n[0]/l,v[1],v[2]+n[2]/l]),q=n3([w2[0]-w[0],w2[1]-w[1],w2[2]-w[2]]),o=n3([ou[0]-w[0],ou[1]-w[1],ou[2]-w[2]]);return{p:ec(w),v:q[0]*o[0]+q[1]*o[1]+q[2]*o[2]}});return{p:pts.map(q=>q.p),v:borne((Math.min(...pts.map(q=>q.v))-.06)/.16)}});return{r,L}}
function dessus(c,film,s,u,tg,o,cam){const{W,H,ep}=film;for(const f of s.effets||[]){if(f==='pluie')X.pluie(c,W,H,tg);else if(f==='confettis')X.confettis(c,W,H,tg);else if(f==='vitesse')X.vitesse(c,W,H,tg,-1,.45);else if(f==='concentre')X.concentre(c,W,H,W/2,H*.42,tg,.5);else if(f==='flash'&&u>.25&&u<.6)X.eclair(c,W,H,(1-(u-.25)/.35)*.9)}
 if(s.onomatopee?.texte){const q=s.onomatopee;X.onomatopee(c,W,H,q.texte,q.x*W,q.y*H,u-q.t,tg,{f:q.couleur})}
 if(s.titre){const f=Math.min(3.4,Math.max(1.5,s.pl[0]?.b||3));if(u<f)X.titre(c,W,H,s.titre,u-s.tt,tg,{al:lisse((f-u)/.25),f:s.couleurTitre})}
 if(s.bandeau)X.bandeau(c,W,H,s.bandeau,u-.15,Math.min(2.6,s.d-.2));else for(const n of s.noms||[])X.nom(c,W,H,n.p.P.nom,null,u-n.a,n.b-n.a);
 if(o.st!==false){const r=s.rep.find((r,i)=>u>=r.t0-.02&&u<(s.rep[i+1]?.t0??r.t1+.35)-.02);if(r&&r.mots.length&&u<r.t1+.35)X.sousTitres(c,W,H,r,u,{px:o.pxSt})}
 if(!s.si&&u<.35&&film.ep.fondu!==false)X.eclair(c,W,H,0);X.mention(c,W,H,ep,o)}

// ---- portraits : visage, buste ou corps entier d'un personnage, pour choisir avec les yeux
const LUMP={soleil:[-.45,.55,.72],clair:[1.08,.97,.86],ombre:[.58,.44,.50],ombrePeau:[.72,.54,.51],contre:[1,.74,.44],dirContre:[.78,.32,-.45],force:.9,sol:0,trait:[.11,.04,.03]};
export const persoPret=P=>{try{moteur()}catch{return false}return!!habiller(P)&&besoins(P).every(n=>actes.get(n)?.pret)};
/** dessine dans c (contexte 2D, w×h pixels). cadre : visage | buste | corps */
export function portrait(c,P,w,h,{humeur='content',geste='repos',cadre='visage',objet:ob,cap,zoom=0,zx=0,zy=0}={}){if(!persoPret(P))return false;const x=habiller(P);if(x.a.h.bete)return portraitBete(c,x,P,w,h,{humeur,geste,cadre,cap});const e=mesure({P,h:grandeur(P)}),k=P.taille||1;let ou,vise,fov;const A=w/h;
 if(cadre==='visage'){const coif=/foulard|chignon|kufi|afro|couettes|grand/.test(P.coiffe||'')?.16:.07,H=(e.haut-e.menton)*1.42+coif,y=(e.haut+coif+e.menton)/2-.052;fov=18;const D=H/2/Math.tan(fov*RAD/2)/Math.min(1,A);ou=[.20*D,y+.03*D,D*.98];vise=[.015,y,0]}
 else{const y1=e.haut+(cadre==='corps'?.16:.13)+(/leve|victoire|salue|panique/.test(geste)?.42:0),y0=cadre==='corps'?-.06:e.haut*.47,H=y1-y0;fov=24;const D=H/2/Math.tan(fov*RAD/2)/Math.min(1,A*(cadre==='corps'?1.75:1.15));ou=[.24*D,(y0+y1)/2+.06*D,D*.97];vise=[0,(y0+y1)/2,0]}
 if(zoom){fov/=zoom;vise=[vise[0]+zx,vise[1]+zy,vise[2]]}
 const pose=ajoute(POSES[geste]?POSES[geste](.35):POSES.repos(0),{tete:[0,cadre==='visage'?6:4,0]}),o=tenu(ob,geste);
 M.acteurs([{...x,pose,visage:mimique(humeur),regard:[.05,0],ou:[0,0,0],cap:cap??(cadre==='visage'?0:8),taille:k,tient:o}],{ou,vise,fov},LUMP,w,h,{ss:2,ep:Math.max(.8,Math.min(w,h)/300)});c.drawImage(M.sortir(w,h),0,0,w,h,0,0,w,h);return true}
/** portrait d'un animal : de trois quarts, le corps part vers l'arrière ; l'image se règle sur la vraie place de la tête dans le mouvement */
function portraitBete(c,x,P,w,h,{humeur,geste,cadre,cap}){const H=x.a.h,q=H.crane,k=.1*(P.taille||1),A=w/h,a=cap??(cadre==='corps'?38:27),s=Math.sin(a*RAD),o=Math.cos(a*RAD),po=gesteBete(H,geste||'repos',.9,humeur,.9);let vise,D,fov=20;const t=Math.tan(fov*RAD/2);
 if(cadre==='visage'||cadre==='buste'){const J=poser(H,po),I=H.os.indexOf('head'),R=J.R[I],p=J.pos[I],b=H.tete[I],B=H.boite||[-q[0],q[8],q[4],q[0],q[1],q[3]],L=[];
  for(let i=0;i<8;i++){const v=[B[i&1?3:0]-b[0],B[i&2?4:1]-b[1],B[i&4?5:2]-b[2]],u=[0,1,2].map(l=>(R[l*3]*v[0]+R[l*3+1]*v[1]+R[l*3+2]*v[2]+p[l])*k);L.push([u[0]*o+u[2]*s,u[1],-u[0]*s+u[2]*o])}
  const mi=l=>(Math.min(...L.map(v=>v[l]))+Math.max(...L.map(v=>v[l])))/2,et=l=>Math.max(...L.map(v=>v[l]))-Math.min(...L.map(v=>v[l]));vise=[mi(0),mi(1),mi(2)];const g=cadre==='buste'?1.5:1.10;D=Math.max(...L.map(v=>Math.max(Math.abs(v[0]-vise[0])/A,Math.abs(v[1]-vise[1]))*g/t+v[2]-vise[2]));vise[1]-=et(1)*(cadre==='buste'?.18:.05)}
 else{const[z0,z1]=H.long,W=(z1-z0)*k*s+q[0]*2*k*o,ht=H.taille*k*(/leve|victoire|danse/.test(geste)&&!H.oiseau?1.55:1.12);vise=[(z0+z1)/2*k*s,ht*.46,(z0+z1)/2*k*o];D=Math.max(ht/2/t,W*.56/t/A)+(z1-z0)*k*.35}
 M.acteurs([{...x,pose:po,visage:mimique(humeur),regard:[0,0],ou:[0,0,0],cap:a,taille:P.taille||1}],{ou:[vise[0]-D*.02,vise[1]+D*.09,vise[2]+D],vise,fov},LUMP,w,h,{ss:2,ep:Math.max(.8,Math.min(w,h)/300)});c.drawImage(M.sortir(w,h),0,0,w,h,0,0,w,h);return true}
export{habiller,mesure};
