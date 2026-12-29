// Les voix de la troupe.
// st : mélange de styles du modèle (0-4 féminines, 5-9 masculines) ; h : hauteur ; v : débit ; f : couleur du son
export const TIMBRES={
  tantie:{nom:'Tantie',st:[[0,.6],[4,.4]],h:.97,v:1.14,f:'chaud',essai:"Qui a touché à ma marmite ?"},
  voisine:{nom:'La voisine',st:[[0,1]],h:1.06,v:1.16,f:'normal',essai:'Je ne dis rien, mais j’ai tout vu !'},
  go:{nom:'La go',st:[[1,.75],[0,.25]],h:1.06,v:1.13,f:'clair',essai:'Bébé, commande encore un jus.'},
  petite:{nom:'Petite fille',st:[[1,1]],h:1.25,v:1.02,f:'enfant',essai:'Maman, il a mangé ton poisson !'},
  petit:{nom:'Petit garçon',st:[[1,.7],[4,.3]],h:1.24,v:1.05,f:'enfant',essai:'C’est pas moi, c’est ma sœur !'},
  jeune:{nom:'Jeune homme',st:[[8,.6],[5,.4]],h:1.08,v:1.13,f:'normal',essai:'Le gbaka est plein, descends seulement !'},
  djo:{nom:'Le djo',st:[[7,.5],[8,.5]],h:1.03,v:1.12,f:'normal',essai:'L’argent, c’est pas un problème.'},
  patron:{nom:'Le patron',st:[[6,1]],h:.96,v:1.04,f:'chaud',essai:'Demain matin, sept heures précises.'},
  tonton:{nom:'Vieux père',st:[[9,.5],[6,.5]],h:.95,v:.97,f:'chaud',essai:'Mon fils, assieds-toi, je vais t’expliquer.'},
  narrateur:{nom:'Narrateur',st:[[6,.6],[7,.4]],h:.98,v:1.05,f:'chaud',essai:'Pendant ce temps, dans la cour commune.'},
  rusee:{nom:'Voix nasillarde',st:[[5,1]],h:.86,v:1.02,f:'nez',essai:'Moi, j’étais là. J’ai tout vu.'},
  douce:{nom:'Voix douce',st:[[8,1]],h:.9,v:.96,f:'doux',essai:'Moi ? Je suis au régime depuis lundi.'},
  demoiselle:{nom:'Demoiselle',st:[[4,1]],h:1.07,v:1.1,f:'clair',essai:'Tu m’as fait attendre une heure, chéri.'},
  etudiante:{nom:'Étudiante',st:[[1,.5],[4,.5]],h:1.05,v:1.14,f:'clair',essai:'Attends, je prends une photo pour ma story !'},
  copine:{nom:'La copine',st:[[0,.5],[1,.5]],h:1.1,v:1.18,f:'clair',essai:'Ma chérie, tu ne vas pas croire ce que j’ai entendu !'},
  chien:{nom:'Le chien',st:[[8,.6],[6,.4]],h:.88,v:1.12,f:'chaud',essai:'Moi, je garde la cour, mais je veux mon os !'},
  chat:{nom:'Le chat',st:[[3,1]],h:1.02,v:1.02,f:'nez',essai:'Le poisson ? Quel poisson ? Je dormais.'},
  chevre:{nom:'La chèvre',st:[[4,.6],[0,.4]],h:1.17,v:1.2,f:'nez',essai:'J’ai mangé ton cahier. Il était bon.'},
  mouton:{nom:'Le mouton',st:[[9,1]],h:1.1,v:1.05,f:'normal',essai:'Pourquoi tout le monde me regarde comme ça ?'},
  coq:{nom:'Le coq',st:[[5,.5],[7,.5]],h:1.2,v:1.14,f:'nez',essai:'Debout là-dedans ! C’est moi le chef ici.'},
  poule:{nom:'La poule',st:[[0,.5],[3,.5]],h:1.24,v:1.24,f:'clair',essai:'Ma sœur, je vais te raconter un secret.'},
  boeuf:{nom:'Le bœuf',st:[[6,1]],h:.80,v:.92,f:'chaud',essai:'Doucement, mon petit. Rien ne presse.'},
  ane:{nom:'L’âne',st:[[9,.6],[5,.4]],h:.90,v:.98,f:'nez',essai:'Travailler ? Aujourd’hui ? Jamais.'},
  aigue:{nom:'Voix aiguë',st:[[5,.5],[1,.5]],h:1.36,v:1.18,f:'nez',essai:'Attends, attends, attends !'},
};
const SR=44100;
// ---- petits outils de son
function biquad(x,type,f0,Q,dB=0){const A=10**(dB/40),w=2*Math.PI*f0/SR,c=Math.cos(w),s=Math.sin(w),al=s/(2*Q);let b0,b1,b2,a0,a1,a2;
  if(type==='haut'){b0=(1+c)/2;b1=-(1+c);b2=b0;a0=1+al;a1=-2*c;a2=1-al}else if(type==='bas'){b0=(1-c)/2;b1=1-c;b2=b0;a0=1+al;a1=-2*c;a2=1-al}
  else if(type==='cloche'){b0=1+al*A;b1=-2*c;b2=1-al*A;a0=1+al/A;a1=-2*c;a2=1-al/A}
  else{const q=2*Math.sqrt(A)*al,k=type==='grave'?1:-1;b0=A*((A+1)-k*(A-1)*c+q);b1=k*2*A*((A-1)-k*(A+1)*c);b2=A*((A+1)-k*(A-1)*c-q);a0=(A+1)+k*(A-1)*c+q;a1=-k*2*((A-1)+k*(A+1)*c);a2=(A+1)+k*(A-1)*c-q}
  b0/=a0;b1/=a0;b2/=a0;a1/=a0;a2/=a0;let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<x.length;i++){const v=x[i],y=b0*v+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=v;y2=y1;y1=y;x[i]=y}return x}
const EQ={normal:[['haut',85,.7],['cloche',2800,.8,1.5]],chaud:[['haut',70,.7],['grave',210,.7,1.6],['cloche',2700,.8,1.6]],clair:[['haut',130,.7],['cloche',3000,.8,1.2]],enfant:[['haut',160,.7],['cloche',420,.9,-1.2],['cloche',2600,.8,1.2]],nez:[['haut',230,.7],['cloche',1250,1.1,6],['cloche',450,1,-3],['bas',7800,.7]],doux:[['haut',80,.7],['grave',200,.7,2],['aigu',5200,.7,-3]]};
// lecture à une autre vitesse : change la hauteur et le caractère de la voix (sinus cardinal fenêtré, sans repliement)
function hauteur(x,h){if(Math.abs(h-1)<.004)return x;const n=Math.floor(x.length/h),o=new Float32Array(n),fc=Math.min(1,1/h)*.96,K=12,NB=512;
  const T=new Float32Array((2*K+1)*(NB+1));for(let p=0;p<=NB;p++){let s=0;for(let k=-K;k<=K;k++){const d=k-p/NB,w=Math.abs(d)>K?0:.42+.5*Math.cos(Math.PI*d/K)+.08*Math.cos(2*Math.PI*d/K),v=(d===0?1:Math.sin(Math.PI*fc*d)/(Math.PI*fc*d))*w;T[p*(2*K+1)+k+K]=v;s+=v}for(let k=0;k<=2*K;k++)T[p*(2*K+1)+k]/=s}
  for(let i=0;i<n;i++){const q=i*h,a=q|0,p=Math.round((q-a)*NB)*(2*K+1);let s=0;for(let k=-K;k<=K;k++){const j=a+k;if(j>=0&&j<x.length)s+=x[j]*T[p+k+K]}o[i]=s}return o}
// une respiration après chaque phrase (le modèle enchaîne parfois trop vite)
function respire(r,ton){const cut=[];r.mots.forEach((m,i)=>{const n=r.mots[i+1];if(!n)return;const w=m.m.replace(/["»\u00a0]/g,'');const d=/[.!?…]$/.test(w)?.15:/[;:]$/.test(w)?.09:/,$/.test(w)?.04:0;if(d)cut.push([Math.round(m.t1*SR),Math.round(d*(ton==='crie'?.7:1)*SR)])});if(!cut.length)return r;
  let tot=0;for(const c of cut)tot+=c[1];const o=new Float32Array(r.son.length+tot);let a=0,dec=0;const F=220;
  for(const[p,l]of[...cut,[r.son.length,0]]){o.set(r.son.subarray(a,p),a+dec);if(l){for(let i=0;i<F;i++){const k=i/F;if(p-1-i>=0)o[p-1-i+dec]*=k}for(let i=0;i<F&&p+i<r.son.length;i++)r.son[p+i]*=i/F}a=p;dec+=l}
  const av=t=>{let s=0;for(const[p,l]of cut)if(t*SR>=p-1)s+=l;return t+s/SR};
  return{...r,son:o,mots:r.mots.map(m=>{const t0=av(m.t0),av1=cut.some(c=>Math.abs(c[0]-m.t1*SR)<2);return{...m,t0,t1:av1?m.t1+(t0-m.t0):av(m.t1)}}),vis:r.vis.map(([t,v,l])=>[av(t),v,l]),duree:o.length/SR}}
// plafond sans saturation : le gain descend avant la crête et remonte doucement
export function plafond(X,max=.89){const n=X[0].length,A=176,g=new Float32Array(n+1).fill(1);let q=[],d=0;
  const pic=i=>{let m=0;for(const x of X){const v=Math.abs(x[i]);if(v>m)m=v}return m};
  // crête la plus haute dans les 4 ms qui viennent (file décroissante)
  const P=new Float32Array(n);for(let i=n-1;i>=0;i--){const v=pic(i);while(q.length>d&&q[q.length-1][1]<=v)q.pop();q.push([i,v]);while(q[d][0]>i+A)d++;if(d>4096){q=q.slice(d);d=0}P[i]=q[d][1]}
  let e=1,touche=false;const re=Math.exp(-1/(.09*44100));for(let i=0;i<n;i++){const w=P[i]>max?max/P[i]:1;e=w<e?w:w-(w-e)*re;g[i]=e;if(e<.999)touche=true}if(!touche)return;
  let s=0;for(let i=0;i<A;i++)s+=g[0];for(let i=0;i<n;i++){s+=g[i]-(i>=A?g[i-A]:g[0]);const k=Math.min(s/A,P[i]>0?max/Math.max(max,pic(i)):1);for(const x of X)x[i]*=k}}
// niveau régulier : le gain suit la phrase (pas chaque vibration de la voix), donc aucun grésillement
function niveau(x,ton,cible=.125){const n=x.length,H=441,M=Math.ceil(n/H)+1,L=new Float32Array(M),G=new Float32Array(M);
  for(let m=0;m<M;m++){let s=0;const a=Math.max(0,m*H-882),z=Math.min(n,m*H+882);for(let i=a;i<z;i++)s+=x[i]*x[i];L[m]=Math.sqrt(s/Math.max(1,z-a))}
  const F=Float32Array.from(L).sort(),fort=F[Math.max(0,Math.floor(M*.9)-1)]||1e-4;
  for(let m=0;m<M;m++){const r=L[m]/fort;G[m]=r>.55?Math.pow(.55/r,.45):r<.022?Math.max(.3,r/.022):r<.3?Math.min(1.25,Math.pow(.3/r,.18)):1}
  for(let k=0;k<2;k++){const o=G.slice();for(let m=0;m<M;m++){let s=0,c=0;for(let j=-4;j<=4;j++){const i=m+j;if(i>=0&&i<M){const w=5-Math.abs(j);s+=o[i]*w;c+=w}}G[m]=s/c}}
  let s=0,c=0;for(let i=0;i<n;i++){const u=i/H,m=u|0,k=u-m;x[i]*=G[m]*(1-k)+G[Math.min(M-1,m+1)]*k}
  for(let m=0;m<M;m++)if(L[m]>fort*.12){const v=L[m]*G[m];s+=v*v;c++}const g=cible*(ton==='crie'?1.22:ton==='chuchote'?.66:1)/Math.sqrt(s/Math.max(1,c)||1e-6);for(let i=0;i<n;i++)x[i]*=g;
  plafond([x],.86);return x}
// phrase + voix + ton -> son prêt à mixer, avec les mots et les bouches au bon moment
export function jouer(moteur,{texte,timbre,ton='normal',graine=1,pas=5,hauteurPlus=0,debit=1},surPas){
  const T=TIMBRES[timbre]||TIMBRES.narrateur,h=T.h*2**(hauteurPlus/12)*(ton==='crie'?1.03:ton==='chuchote'?.97:1);
  let r=moteur.parle({texte,voix:T.st,vitesse:T.v*debit*(ton==='crie'?1.04:ton==='chuchote'?.93:1)/h,pas,graine,surPas});r=respire(r,ton);
  let x=hauteur(r.son,h);const k=1/h;r={mots:r.mots.map(m=>({m:m.m,t0:+(m.t0*k).toFixed(3),t1:+(m.t1*k).toFixed(3)})),vis:r.vis.map(([t,v,l])=>[+(t*k).toFixed(3),v,+(l*k).toFixed(3)]),duree:x.length/SR};
  for(const[t,f,q,g]of EQ[T.f]||EQ.normal)biquad(x,t,f,q,g);if(ton==='crie')biquad(x,'cloche',2600,.8,2);if(ton==='chuchote'){biquad(x,'haut',120,.7);biquad(x,'aigu',5500,.7,-2.5)}
  niveau(x,ton);r.son=x;return r}
