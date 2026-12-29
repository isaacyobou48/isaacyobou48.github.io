// La bande-son : voix, musique qui s'efface quand on parle, bruitages calés sur l'action
import*as stock from'./stock.js';import{plafond}from'./timbres.js';
export const SR=44100;
export const MUSIQUES={malice:'Malice',suspense:'Suspense',highlife:'Highlife',maquis:'Maquis',poursuite:'Poursuite',triste:'Triste',aucune:'Sans musique'};
export const BRUITS={choc:'Choc !',tension:'Tension',boum:'Boum',paf:'Paf',ting:'Ting',boing:'Boing',pop:'Pop',zoom:'Zoom',rate:'Raté…',tada:'Tadaa',caisse:'Caisse',coeur:'Cœur',tamtam:'Tam-tam',scratch:'Scratch',bravo:'Bravo',telephone:'Téléphone',notif:'Notif',klaxon:'Klaxon',arbitre:'Sifflet',tonnerre:'Tonnerre',grillons:'Grillons',sifflet_monte:'Glisse ↑',sifflet_descend:'Glisse ↓',idee:'Idée',miam:'Miam',pas:'Pas',aboie:'Ouaf ouaf',miaou:'Miaou',cocorico:'Cocorico',cot:'Cot cot',mouton:'Bêêê',chevre:'Mêêê',meuh:'Meuh',hihan:'Hi-han',bagarre:'Bagarre',whoosh:'Wouch'};
const memo=new Map();let deco=null;
export function decoder(ab){deco??=new(self.OfflineAudioContext||self.webkitOfflineAudioContext)(2,44100,SR);return new Promise((ok,non)=>{const p=deco.decodeAudioData(ab,ok,non);p?.then?.(ok,non)})}
async function lire(nom){ // m-… musique, b-… bruitage, s:… son importé
  if(memo.has(nom))return memo.get(nom);
  const p=(async()=>{if(nom.startsWith('s:')){const v=await stock.lire('sons',nom.slice(2));if(!v)return null;return decoder(await v.blob.arrayBuffer())}
    const r=await fetch('sons/'+nom+'.mp3');if(!r.ok)throw Error(nom);return decoder(await r.arrayBuffer())})().catch(()=>{memo.delete(nom);return null});
  memo.set(nom,p);return p}
export const oublierSon=n=>memo.delete(n);
// bruit d'une onomatopée d'après son écriture
const ONO=[[/ting|cling|bling|tching/i,'ting'],[/zoo+m|vroo*u*m|fiou|wou+|swi+|zou/i,'zoom'],[/badaboum|boo*u*m|vlan|patatras|crash/i,'boum'],[/paf|bim|bam|clac|pan|aïe|pouf/i,'paf'],[/boing|dzoing/i,'boing'],[/miam|croc|slurp|glou/i,'miam'],[/ou+af|wou+f|waf/i,'aboie'],[/miaou/i,'miaou'],[/coco?rico/i,'cocorico'],[/\bcot/i,'cot'],[/bê+|bee+/i,'mouton'],[/mê+/i,'chevre'],[/meu+h/i,'meuh'],[/hi[- ]?han/i,'hihan'],[/dring|allô/i,'telephone'],[/tuuut|bip bip|klax|tut/i,'klaxon'],[/crac|scr/i,'scratch'],[/boum boum|toc toc|badoum/i,'coeur'],[/clap|bravo/i,'bravo']];
export const bruitDe=t=>(ONO.find(([r])=>r.test(t))||[0,'pop'])[1];
/** le cri de chaque animal : une seule fois par film, quand personne ne parle */
const CRIS={chien:'aboie',chat:'miaou',chevre:'chevre',mouton:'mouton',coq:'cocorico',poule:'cot',boeuf:'meuh',ane:'hihan'};
// liste des bruitages d'un film : [temps, nom, volume, panoramique]
export function bruitages(film){
  const V=film.S.flatMap(s=>s.rep.map(r=>[s.T+r.t0-.12,s.T+(r.t1||r.t0+1.5)])),libre=(t,d=.5)=>!V.some(([a,b])=>t<b&&t+d>a);
  const L=[],met=(t,n,g=.5,p=0)=>{if(t<0)t=0;if(L.some(x=>x[1]===n&&Math.abs(x[0]-t)<.22))return;L.push([t,n,g,p])},auto=(t,n,g,p,d)=>{if(libre(t,d))met(t,n,g,p)},pan=x=>(x/1080-.5)*.7,cri=new Set();
  for(const s of film.S){const T=s.T,ext=['cour','rue','maquis','gare','villa','marche'].includes(s.decor);
    if(s.si)auto(T-.07,'whoosh',.15,0,.35);
    if(s.titre)met(T+(s.bruit==='choc'?.02:s.tt),s.bruit&&BRUITS[s.bruit]?s.bruit:'paf',.52);else if(s.bruit&&BRUITS[s.bruit])met(T+.3,s.bruit,.55);
    const o=s.onomatopee;if(o?.texte)met(T+(o.t??s.d*.42)-.02,bruitDe(o.texte),.6,pan((o.x??.5)*1080));
    if(s.action==='poursuite'){met(T+.02,'zoom',.42);for(let t=.05;t<s.d-.3;t+=1.46)L.push([T+t,'pas',.42,0])}
    if(s.action==='bagarre')for(let t=.05;t<s.d-.4;t+=1.5)L.push([T+t,'bagarre',.6,0]);
    if((s.effets||[]).includes('pluie')){L.push([T,'~pluie',.09,0,s.d]);met(T+.2,'tonnerre',.34)}
    if((s.effets||[]).includes('confettis'))met(T+.15,'tada',.42);
    if(s.moment==='nuit'&&ext&&!s.cours&&s.fond!=='image')for(let t=0;t<s.d-.5;t+=2.9)L.push([T+t,'grillons',.028,.2]);
    s.ps.forEach((p,i)=>{const q=pan(p.X);
      if(p.entree==='surgit')met(T+.05,'boing',.34,q);if(p.entree==='tombe'){met(T,'sifflet_descend',.3,q);met(T+.29,'boum',.55,q)}if(p.entree==='court')met(T,'pas',.4,q);
      if(p.sortie)met(T+s.d-.9,'zoom',.34,q);
      p.K.forEach((k,j)=>{const a=p.K[j-1],t=T+Math.max(.12,k.t);if(j&&a.h===k.h)return;if(!j&&s.titre)return;
        if(k.h==='amour')auto(t,'coeur',.24,q,.9);else if(k.h==='rage'&&!s.cours&&!s.bruit)auto(t,'tamtam',.16,q,1.2);
        });
      const c=CRIS[p.P.acteur];if(c&&!cri.has(p.id))for(const t of[T+.05,T+(s.rep.at(-1)?.t1||0)+.16])if(t<T+s.d-.35&&libre(t,.5)){cri.add(p.id);met(t,c,.30,q);break}
      if((p.effets||[]).includes('idee'))met(T+.35,'idee',.4,q)});
  }
  if(film.fin){met(film.tFin-.05,'whoosh',.3);met(film.tFin+1.38,'pop',.6);met(film.tFin+1.44,'ting',.2)}
  return L.sort((a,b)=>a[0]-b[0])}
// quelle musique à quel moment
function musiques(film){const base=film.ep.musique||'malice',R=[];const met=(a,b,n)=>{const d=R.at(-1);if(d&&d[2]===n)d[1]=b;else R.push([a,b,n])};
  for(const s of film.S){let n=base;if(base!=='aucune'&&!base.startsWith('s:')){if(s.action==='poursuite'||s.action==='bagarre')n='poursuite';else if(s.action==='danse')n='highlife';else if(s.ps.length&&s.ps.every(p=>p.K.every(k=>/triste|pleure/.test(k.h))))n='triste'}met(s.T,s.T+s.d,n)}
  if(film.fin)met(film.tFin,film.duree,base);if(R.length)R.at(-1)[1]=film.duree;return R.filter(r=>r[2]!=='aucune')}
// mélange complet, rendu d'un coup : le même son sert à l'aperçu et à la vidéo
export async function mixer(film,voix,vol={}){
  const{musique=.5,bruits=.7,parole=1}=vol,D=film.duree,n=Math.ceil(D*SR),C=self.OfflineAudioContext||self.webkitOfflineAudioContext,c=new C(2,n,SR),sortie=c.createGain();
  sortie.connect(c.destination);
  const panner=p=>{if(!p||!c.createStereoPanner)return sortie;const q=c.createStereoPanner();q.pan.value=Math.max(-1,Math.min(1,p));q.connect(sortie);return q};
  // voix, avec un soupçon de pièce
  const salle=c.createConvolver(),ir=c.createBuffer(2,SR*.32|0,SR);for(let k=0;k<2;k++){const d=ir.getChannelData(k);let g=k+3;for(let i=0;i<d.length;i++){g=(g*16807)%2147483647;d[i]=(g/1073741823.5-1)*Math.exp(-i/SR*24)*(i<520?0:1)}}salle.buffer=ir;const rs=c.createGain(),mat=c.createBiquadFilter();mat.type='lowpass';mat.frequency.value=2600;rs.gain.value=.03;salle.connect(mat);mat.connect(rs);rs.connect(sortie);
  const parle=[];
  for(const s of film.S)for(const r of s.rep){const v=voix?.[s.id+':'+r.i];if(!v?.son)continue;const b=c.createBuffer(1,v.son.length,SR);b.getChannelData(0).set(v.son);const q=c.createBufferSource();q.buffer=b;const g=c.createGain();g.gain.value=parole*(r.volume||1);q.connect(g);const p=s.ps.find(p=>p.id===r.qui);g.connect(panner(p?(p.X/1080-.5)*.32:0));if(!['cour','rue','maquis','gare','villa','marche'].includes(s.decor))g.connect(salle);q.start(Math.max(0,s.T+r.t0));parle.push([s.T+r.t0,s.T+r.t0+v.duree])}
  // bruitages : ils s'effacent dès que quelqu'un parle
  const bus=c.createGain();bus.connect(sortie);{let der=0;bus.gain.setValueAtTime(1,0);const Z=[];for(const[a,b]of[...parle].sort((x,y)=>x[0]-y[0])){const d=Z.at(-1);if(d&&a-d[1]<.3)d[1]=Math.max(d[1],b);else Z.push([a,b])}for(const[a,b]of Z){const t=Math.max(der,a-.12);bus.gain.setValueAtTime(1,t);bus.gain.linearRampToValueAtTime(.22,t+.12);bus.gain.setValueAtTime(.22,Math.max(t+.13,b));der=Math.max(t+.13,b)+.25;bus.gain.linearRampToValueAtTime(1,der)}}
  const versBus=p=>{if(!p||!c.createStereoPanner)return bus;const q=c.createStereoPanner();q.pan.value=Math.max(-1,Math.min(1,p));q.connect(bus);return q};
  const B=bruits>0?bruitages(film):[],noms=[...new Set(B.map(b=>b[1]).filter(b=>b[0]!=='~'))],tampons=Object.fromEntries(await Promise.all(noms.map(async k=>[k,await lire('b-'+k)])));
  for(const[t,k,g,p,d]of B){if(k==='~pluie'){const b=c.createBuffer(1,Math.ceil(d*SR),SR),x=b.getChannelData(0);let z=9,y=0;for(let i=0;i<x.length;i++){z=(z*16807)%2147483647;y+=.35*((z/1073741823.5-1)-y);x[i]=y*Math.min(1,i/8000,(x.length-i)/8000)}const q=c.createBufferSource();q.buffer=b;const v=c.createGain();v.gain.value=g*bruits*2.4;q.connect(v);v.connect(bus);q.start(t);continue}
    if(!tampons[k]||t>D)continue;const q=c.createBufferSource();q.buffer=tampons[k];const v=c.createGain();v.gain.value=g*bruits*1.15;q.connect(v);v.connect(versBus(p));q.start(t)}
  // sons ajoutés par l'utilisateur dans une scène
  for(const s of film.S)if(s.sonPerso){const b=await lire('s:'+s.sonPerso);if(b){const q=c.createBufferSource();q.buffer=b;const v=c.createGain();v.gain.value=.8;q.connect(v);v.connect(sortie);q.start(s.T+.1);q.stop(Math.min(D,s.T+s.d+.4))}}
  // musique
  if(musique>0){const duck=c.createGain(),haut=.62*musique*1.5,bas=.15*musique*1.5;duck.connect(sortie);duck.gain.setValueAtTime(haut,0);
    const Z=[];for(const[a,b]of parle.sort((x,y)=>x[0]-y[0])){const d=Z.at(-1);if(d&&a-d[1]<.55)d[1]=Math.max(d[1],b);else Z.push([a,b])}
    let der=0;for(const[a,b]of Z){const t=Math.max(der,a-.16);duck.gain.setValueAtTime(haut,t);duck.gain.linearRampToValueAtTime(bas,t+.16);duck.gain.setValueAtTime(bas,Math.max(t+.17,b));der=Math.max(t+.17,b)+.34;duck.gain.linearRampToValueAtTime(haut,der)}
    for(const[a,b,k]of musiques(film)){const buf=await lire(k.startsWith('s:')?k:'m-'+k);if(!buf)continue;const q=c.createBufferSource();q.buffer=buf;q.loop=true;if(!k.startsWith('s:')){q.loopStart=.12;q.loopEnd=Math.min(buf.duration,BOUCLES[k]?.12+BOUCLES[k]:buf.duration)}
      const g=c.createGain(),e=b>=D-.05?.55:.12;g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(1,a+.06);g.gain.setValueAtTime(1,Math.max(a+.07,b-e));g.gain.linearRampToValueAtTime(0,b);q.connect(g);g.connect(duck);q.start(a,k.startsWith('s:')?0:.045);q.stop(Math.min(D,b+.02))}}
  const out=await new Promise((ok,non)=>{c.oncomplete=e=>ok(e.renderedBuffer);const p=c.startRendering();p?.then?.(ok,non)});
  maitriser(out);return out}
// durée exacte de chaque boucle (le fichier dure un peu plus, pour boucler sans trou)
const BOUCLES={malice:32*60/108,suspense:32*60/84,poursuite:64*60/172,highlife:64*60/116,maquis:64*60/126,triste:32*60/66};
// niveau final proche des vidéos TikTok, sans saturation
export function maitriser(b,cible=.15){const X=[];for(let k=0;k<b.numberOfChannels;k++)X.push(b.getChannelData(k));const H=SR/5|0,E=[];for(let i=0;i+H<=b.length;i+=H){let s=0;for(const x of X)for(let k=0;k<H;k+=2)s+=x[i+k]*x[i+k];E.push(s/(H/2*X.length))}
  const m=Math.max(...E,1e-9),V=E.filter(e=>e>m*.02),r=Math.sqrt(V.reduce((a,e)=>a+e,0)/Math.max(1,V.length)),g=Math.min(3,cible/Math.max(r,1e-4));
  for(const x of X)for(let i=0;i<x.length;i++)x[i]*=g;plafond(X,.89);return g}
// ---- lecture
let ctx=null;
export function contexte(){if(!ctx){const C=self.AudioContext||self.webkitAudioContext;try{ctx=new C({latencyHint:'playback'})}catch{ctx=new C()}try{navigator.audioSession.type='playback'}catch{}}if(ctx.state!=='running')ctx.resume();return ctx}
export async function tester(nom){const c=contexte(),b=await lire(nom);if(!b)return null;const q=c.createBufferSource();q.buffer=b;q.connect(c.destination);q.start();return q}
export function jouerSon(f32,sr=SR){const c=contexte(),b=c.createBuffer(1,f32.length,sr);b.getChannelData(0).set(f32);const q=c.createBufferSource();q.buffer=b;q.connect(c.destination);q.start();return q}

const adresses=new WeakMap();
export function fichierSon(b){let u=adresses.get(b);if(u)return u;const n=b.length,k=b.numberOfChannels,o=new ArrayBuffer(44+n*k*2),v=new DataView(o),s=(p,t)=>{for(let i=0;i<t.length;i++)v.setUint8(p+i,t.charCodeAt(i))};s(0,'RIFF');v.setUint32(4,36+n*k*2,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,k,true);v.setUint32(24,b.sampleRate,true);v.setUint32(28,b.sampleRate*k*2,true);v.setUint16(32,k*2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,n*k*2,true);
  const q=new Int16Array(o,44),X=Array.from({length:k},(_,c)=>b.getChannelData(c));for(let i=0,j=0;i<n;i++)for(let c=0;c<k;c++)q[j++]=Math.max(-32768,Math.min(32767,Math.round(X[c][i]*32767)));u=URL.createObjectURL(new Blob([o],{type:'audio/wav'}));adresses.set(b,u);return u}
