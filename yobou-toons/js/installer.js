// L'appli ouverte dans un navigateur : la garder sur l'écran d'accueil, et la faire marcher sans internet
import{$,h,ico,bouton,feuille,annonce}from'./dom.js';import{ios,installee}from'./maison.js';import*as stock from'./stock.js';
let garde=null;const mo=o=>Math.round(o/1e6);
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>{garde=r}).catch(e=>console.warn('garde',e.message)));
const carte=(texte,...k)=>{$('installer')?.remove();const z=h('div',{id:'installer'},ios&&ico('importe'),h('p',{},texte),...k);$('f-idee').before(z);return z};
const fermer=()=>h('button',{type:'button',class:'nu','aria-label':'Plus tard',onclick:()=>{$('installer')?.remove();stock.petit.ecrire('installer',Date.now())}},ico('fermer'));
const pasVu=()=>Date.now()-stock.petit.lire('installer',0)>4*864e5;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();if(installee())return;carte('Garde Yobou Toons comme une vraie application.',bouton('Installer','enregistre',async()=>{e.prompt();const r=await e.userChoice.catch(()=>null);if(r?.outcome==='accepted')$('installer')?.remove()},'jaune'))});
if(ios&&!installee()&&pasVu())carte('Pour l’installer sur ton iPhone : ouvre cette page dans Safari, touche Partager (il est parfois caché derrière •••), puis « Sur l’écran d’accueil ».',fermer());
/** tout ranger dans l'appareil : l'appli marche ensuite sans connexion */
export async function horsLigne(){const r=garde||await navigator.serviceWorker?.ready;if(!r?.active){annonce('Ce navigateur ne sait pas garder l’appli.');return}
  const liste=await(await fetch('fichiers.json')).json(),total=liste.reduce((a,b)=>a+b[1],0);
  const j=h('div',{class:'jauge'},h('i')),t=h('p',{class:'aide',style:'text-align:center;font-weight:700'},'0 Mo sur '+mo(total)+' Mo');let stop=false;const f=feuille('Jouer sans internet',[h('p',{},'Je range toute l’appli dans ton appareil. Garde cette page ouverte.'),j,t],{surFermer:()=>{stop=true}});
  let n=0,rate=0;for(const[u,z]of liste){if(stop)return;try{const x=await fetch(u);await x.arrayBuffer()}catch{rate++}n+=z;j.style.setProperty('--p',(n/total*100).toFixed(1)+'%');t.textContent=mo(n)+' Mo sur '+mo(total)+' Mo'}
  navigator.storage?.persist?.().catch(()=>{});f.titre(rate?'Il manque des morceaux':'C’est prêt');f.mettre(h('p',{},rate?'La connexion a coupé. Recommence quand tu as du réseau : ce qui est déjà rangé est gardé.':'Yobou Toons marche maintenant sans internet. Pense aussi à installer les voix : elles se gardent dans l’appareil.'))}
self.yobouHorsLigne=horsLigne;
