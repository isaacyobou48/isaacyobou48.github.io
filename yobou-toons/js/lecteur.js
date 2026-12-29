// Lecteur : dessine le film sur un canvas, calé sur l'horloge du son.
// Si l'appareil peine, l'aperçu baisse en netteté (plafond) ; la vidéo finale n'est pas touchée.
import{dessiner}from'./film.js';import{contexte,fichierSon}from'./son.js';
export class Lecteur{
  constructor(canvas,{ech=.5,surTemps,surEtat}={}){this.c=canvas;this.ech=ech;this.x=canvas.getContext('2d',{alpha:false});this.t=0;this.joue=false;this.surTemps=surTemps;this.surEtat=surEtat;this.film=null;this.son=null;this.taille()}
  taille(){const w=Math.round((this.film?.W||1080)*this.ech),h=Math.round((this.film?.H||1920)*this.ech);if(this.c.width!==w||this.c.height!==h){this.c.width=w;this.c.height=h}}
  charger(film,son){const j=this.joue;this.arreter();this.film=film;this.son=son;this.taille();this.t=Math.min(this.t,Math.max(0,film.duree-.05));this.image();if(j)this.jouer()}
  image(){if(!this.film)return;const x=this.x;x.setTransform(this.ech,0,0,this.ech,0,0);dessiner(x,this.film,this.t,{ech:this.ech});this.surTemps?.(this.t,this.film.duree)}
  temps(){const n=performance.now();if(this.el){const e=this.el,c=e.currentTime;if(c!==this.elT){this.elT=c;this.elP=n}return e.paused||e.seeking?Math.max(this.t,c):c+Math.min(.12,(n-this.elP)/1000)}
    return this.ctx?Math.max(0,this.ctx.currentTime-this.dep-(this.ctx.outputLatency||0)):(n-this.dep0)/1000}
  /** au premier toucher de l'écran : ensuite, le téléphone accepte que le son démarre tout seul, même après un chargement */
  amorcer(){if(this.amorce)return;this.amorce=true;try{const c=contexte(),e=this.audio||(this.audio=new Audio());e.playsInline=true;if(this.audioU)return;const u=fichierSon(c.createBuffer(1,2205,44100));this.audioU=u;e.src=u;e.play()?.then?.(()=>{if(!this.joue)e.pause()},()=>{if(this.audioU===u)this.amorce=false})}catch{this.amorce=false}}
  // Le son passe par un vrai lecteur audio : il a sa propre réserve et ne craque pas quand l'image demande du travail.
  sonner(){const e=this.audio||(this.audio=new Audio()),u=fichierSon(this.son),t=this.t;let fait=false;e.preload='auto';e.playsInline=true;
    const secours=()=>{if(fait||!this.joue)return;fait=true;this.el=null;try{e.pause()}catch{}this.parContexte()};
    const placer=()=>{if(Math.abs(e.currentTime-t)>.03)try{e.currentTime=t}catch{}};
    if(this.audioU!==u){const av=this.audioU;this.audioU=u;e.src=u;if(av)setTimeout(()=>URL.revokeObjectURL(av),1500)}if(e.readyState>0)placer();else e.addEventListener('loadedmetadata',placer,{once:true});
    e.onerror=()=>{this.audioU=null;secours()};this.enAttente=true;
    const ok=()=>{if(fait||!this.joue)return;fait=true;this.enAttente=false;this.elT=-1;this.elP=performance.now();this.el=e;this.dep0=performance.now()-t*1000};
    const p=e.play();if(p?.then)p.then(()=>{if(e.readyState>0)placer();ok()},secours);else ok();setTimeout(()=>{if(!fait)secours()},2500)}
  parContexte(){const c=contexte(),go=()=>{if(!this.joue)return;const q=c.createBufferSource();q.buffer=this.son;q.connect(c.destination);const t=c.currentTime+.04;q.start(t,this.t);this.q=q;this.dep=t-this.t;this.ctx=c;this.enAttente=false};if(c.state==='running')go();else{c.resume().then(go,()=>{this.enAttente=false});setTimeout(()=>{if(this.joue&&this.enAttente&&c.state!=='running')this.arreter()},1600)}}   // le téléphone attend un toucher : le gros bouton « lecture » revient
  jouer(){if(!this.film||this.joue)return;if(this.t>=this.film.duree-.06)this.t=0;this.joue=true;this.dep0=performance.now()-this.t*1000;this.ctx=null;this.el=null;this.enAttente=false;
    if(this.son)this.sonner();
    this.surEtat?.(true);const pas=()=>{if(!this.joue)return;if(this.enAttente){this.raf=requestAnimationFrame(pas);return}const t=this.temps();if(t>=this.film.duree){this.t=this.film.duree-.02;this.image();this.arreter();this.surFin?.();return}
      if(this.borne&&t>=this.borne){this.t=this.borne;this.borne=null;this.image();this.arreter();return}
      if(t-this.t>.024||t<this.t){this.t=t;this.image()}const n=performance.now(),d=n-(this.der||n);this.der=n;this.moy=(this.moy||33)*.93+Math.min(300,d)*.07;if(this.moy>66&&this.ech>.27){this.moy=33;this.plafond=this.ech=Math.max(.26,this.ech*.78);this.taille();this.image()}this.raf=requestAnimationFrame(pas)};this.der=0;this.moy=33;this.raf=requestAnimationFrame(pas)}
  arreter(){if(!this.joue)return;this.joue=false;cancelAnimationFrame(this.raf);try{this.q?.stop()}catch{}try{this.audio?.pause()}catch{}this.q=null;this.ctx=null;this.el=null;this.enAttente=false;this.surEtat?.(false)}
  basculer(){this.joue?this.arreter():this.jouer()}
  aller(t){const j=this.joue;this.arreter();this.borne=null;this.t=Math.max(0,Math.min(t,(this.film?.duree||0)-.02));this.image();if(j)this.jouer()}
}
