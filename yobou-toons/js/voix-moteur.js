// Voix françaises : texte -> son 44,1 kHz + moment de chaque mot + forme de bouche.
// Modèle Supertonic 3 (poids ouverts, OpenRAIL-M) exécuté par voix.wasm, un petit moteur écrit pour cette appli.
export const SR=44100,PAS=3072;
const ALEA=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// ---- texte parlé
const U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'],D=['','','vingt','trente','quarante','cinquante','soixante','soixante','quatre-vingt','quatre-vingt'];
export function nombre(n){
  if(n<20)return U[n];
  if(n<100){const d=n/10|0,u=n%10;if(d===7||d===9){const r=10+u;return D[d]+(d===7&&u===1?' et ':'-')+U[r]}if(d===8&&!u)return'quatre-vingts';return D[d]+(u===1&&d<8?' et un':u?'-'+U[u]:'')}
  if(n<1000){const c=n/100|0,r=n%100;return(c>1?U[c]+' ':'')+'cent'+(c>1&&!r?'s':'')+(r?' '+nombre(r):'')}
  if(n<1e6){const m=n/1000|0,r=n%1000;return(m>1?nombre(m).replace(/(cent|quatre-vingt)s$/,'$1')+' ':'')+'mille'+(r?' '+nombre(r):'')}
  if(n<1e9){const m=n/1e6|0,r=n%1e6;return nombre(m)+' million'+(m>1?'s':'')+(r?' '+nombre(r):'')}
  return String(n).split('').map(c=>U[+c]).join(' ')}
const LEX={cie:'cé i eu',rti:'erre té i',fcfa:'francs cé effe a',cfa:'cé effe a',sms:'esse emme esse',bepc:'bé eu pé cé',vtc:'vé té cé',ok:'okay',tv:'té vé',pdg:'pé dé gé',dj:'di djé',kg:'kilos',mr:'monsieur',mme:'madame',dr:'docteur',svp:"s'il vous plaît",stp:"s'il te plaît",mdr:'mort de rire',wifi:'wifi','wi-fi':'wifi',whatsapp:'ouatsappe',youtube:'youtube',facebook:'féssebouc',tiktok:'tic toc',iphone:'aïe faune',gbaka:'gbaka',attiéké:'atiéké',go:'go',djo:'djo',tchip:'tchip',tchrr:'tchip',eh:'hé',hein:'hein',pcq:'parce que',jsp:'je sais pas',"aujourd'hui":"aujourd'hui"};
export function dire(mot){                    // forme parlée d'un mot écrit
  let[,a,m,z]=mot.match(/^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/su)||['','',mot,''];
  if(m){
    const l=m.toLowerCase();
    if(Object.hasOwn(LEX,l))m=LEX[l];
    else if(/^\d{1,2}h\d{0,2}$/i.test(m)){const[h,mn]=l.split('h');m=nombre(+h)+(+h>1?' heures':' heure')+(+mn?' '+nombre(+mn):'')}
    else if(/^\d+([.,]\d+)?%?$/.test(m)){const[i,d]=m.replace('%','').split(/[.,]/);m=nombre(+i)+(d?' virgule '+[...d].map(c=>U[+c]).join(' '):'')}
    else if(/^\d{1,2}(er|e|ème|eme)$/i.test(m)){const n=parseInt(m);m=n===1?'premier':nombre(n).replace(/e$/,'')+'ième'}
    else{ if(m.length>1&&m===m.toUpperCase()&&/[AEIOUYÉÈÀÊÔ]/.test(m))m=l;                 // MAJUSCULES : criées, pas épelées
      m=m.replace(/(\p{L})\1{2,}/gu,'$1$1')}
  }
  z=z.replace(/[?!]*\?[?!]*/,'?').replace(/!+/,'!').replace(/%/,' pour cent');a=a.replace(/[^"'(«-]/g,'');
  return a+m+z}
const nfkd=s=>s.normalize('NFKD').replace(/[–‑—]/g,'-').replace(/[“”«»]/g,'"').replace(/[‘’´`]/g,"'").replace(/[_[\]|/#→←]/g,' ').replace(/\p{Extended_Pictographic}|[\u2600-\u27bf\ufe0f\u200d]/gu,'').replace(/["()]/g,'');
export function decoupe(texte){               // mots affichés ; la ponctuation isolée colle au mot d'avant
  const m=[];for(const x of texte.trim().split(/\s+/)){if(!x)continue;if(m.length&&!/[\p{L}\p{N}]/u.test(x))m[m.length-1]+='\u00a0'+x;else m.push(x)}return m}
function prepare(texte,meta){                 // suite d'identifiants + mot d'origine de chaque caractère
  const mots=decoupe(texte),car=[],de=[];const add=(s,k)=>{for(const c of s){car.push(c);de.push(k)}};
  add('<fr>',-1);mots.forEach((w,k)=>{const p=w.split('\u00a0').map(dire).join('');let s=nfkd(p);if(k)add(' ',-1);add(s,k)});
  let q=car.length-1;while(q>3&&car[q]===' ')q--;if(!/[.!?;:,']/.test(car[q]))add('.',mots.length-1);add('</fr>',-1);
  const ids=[],k2=[],c2=[];car.forEach((c,i)=>{const id=meta.table.get(c.codePointAt(0));if(id!=null){ids.push(id);k2.push(de[i]);c2.push(c)}});
  return{mots,ids:Int32Array.from(ids),de:k2,car:c2}}
// ---- formes de bouche (lettres françaises, groupées)
const GR=[[/^(eaux?|aux?|ô|o)/,'O'],[/^(oui)/,'I'],[/^(oy|oi)/,'A'],[/^(ou|où|oû|u|û|ù)/,'U'],[/^(on|om)(?![aeiouyéèêàâ])/,'O'],[/^(an|am|en|em)(?![aeiouyéèêàânm])/,'A'],[/^(ain|ein|in|im|un|yn)(?![aeiouyéèêàânm])/,'E'],[/^(eu|œu|œ)/,'O'],[/^(ai|ei|ê|è|é|ë|er$|ez$|et$)/,'E'],[/^(a|à|â)/,'A'],[/^(i|î|ï|y)/,'I'],[/^(m|b|p)/,'M'],[/^(f|v|ph)/,'F'],[/^(ch|j|g(?=[eiy]))/,'S'],[/^(e)$/,'_'],[/^(e)/,'E'],[/^(l|n|d|t|s|z|r|c|k|q|g|x|ç|w|h)/,'C']];
function bouches(mot){const l=mot.toLowerCase().normalize('NFC').replace(/[^\p{L}]/gu,'');const o=[];let i=0;while(i<l.length){const r=l.slice(i);let ok=0;for(const[re,v]of GR){const m=r.match(re);if(m){o.push([i/l.length,v,m[0].length/l.length]);i+=m[0].length;ok=1;break}}if(!ok)i++}
  if(o.length>1&&/[tdspxzr]$/.test(l)&&o.at(-1)[1]==='C'&&!/(r|c|f|l)$/.test(l))o.pop();return o}
// ---- moteur
export async function creerMoteur({wasm,meta,octets,flottants}){ // octets: Uint8Array des poids ; flottants: Uint8Array (plans d'octets)
  const{instance:{exports:e}}=await WebAssembly.instantiate(wasm,{});
  meta.table=new Map(meta.chars.map((c,i)=>[c,i]));
  const n=meta.nf+meta.ns,pf=e.alloc(n*4);{const d=new Uint8Array(e.memory.buffer,pf,n*4);for(let r=0;r<4;r++)for(let i=0,s=r*n;i<n;i++)d[i*4+r]=flottants[s+i]}
  const pq=e.alloc(meta.nq);if(typeof octets==='function')await octets((o,b)=>new Uint8Array(e.memory.buffer,pq+o,b.length).set(b));else new Uint8Array(e.memory.buffer,pq,meta.nq).set(octets);
  e.init(pf,pq,meta.chars.length);
  const ST=pf+meta.nf*4,base=e.mark(),F=(p,n)=>new Float32Array(e.memory.buffer,p,n);
  const style=(melange,quoi)=>{const[t,off]=quoi==='ttl'?[12800,0]:[128,128000],o=new Float32Array(t);let s=0;for(const[k,p]of melange)s+=p;for(const[k,p]of melange){const a=F(ST+(off+k*t)*4,t);for(let i=0;i<t;i++)o[i]+=a[i]*p/s}return o};
  function parle({texte,voix=[[0,1]],vitesse=1.05,pas=5,graine=1,surPas}){
    e.release(base);const T=prepare(texte,meta),L=T.ids.length,put=(a,C=Float32Array)=>{const p=e.alloc(a.byteLength);new C(e.memory.buffer,p,a.length).set(a);return p};
    const pi=put(T.ids,Int32Array),pt=put(style(voix,'ttl')),pd=put(style(voix,'dp'));
    const dur=Math.max(.35,Math.min(20,e.duration(pi,L,pd)/vitesse)),N=Math.ceil(dur*SR/PAS),emb=e.alloc(L*1024);
    e.text(pi,L,pt,emb);e.prepare(emb,L,pt);
    const g=ALEA(graine),x=e.alloc(N*576),b=F(x,N*144);for(let i=0;i<b.length;i+=2){const r=Math.sqrt(-2*Math.log(1-g())),a=2*Math.PI*g();b[i]=r*Math.cos(a);if(i+1<b.length)b[i+1]=r*Math.sin(a)}
    const al=e.alloc(N*L*4);F(al,N*L).fill(0);
    for(let k=0;k<pas;k++){e.step(x,N,k,pas,al);surPas?.((k+1)/(pas+1))}
    const w=e.alloc(N*PAS*4);e.vocode(x,N,w);const son=F(w,Math.min(N*PAS,Math.ceil(dur*SR))).slice(),A=F(al,N*L).slice();
    return finir(son,A,N,L,T)}
  function finir(son,A,N,L,T){
    // instant de chaque caractère : chemin croissant le plus probable dans la carte d'attention
    const J=[];for(let j=0;j<L;j++)if(T.de[j]>=0)J.push(j);const M=J.length,S=new Float32Array(M*N);
    J.forEach((j,a)=>{let m=0,mx=1e-9;for(let t=0;t<N;t++)m+=A[t*L+j];m/=N;for(let t=0;t<N;t++)mx=Math.max(mx,A[t*L+j]-m);for(let t=0;t<N;t++)S[a*N+t]=Math.log(.02+Math.max(0,A[t*L+j]-m)/mx)});
    const V=new Float32Array(M*N),P=new Int32Array(M*N);for(let a=0;a<M;a++){let b=-1e9,bi=0;for(let t=0;t<N;t++){const p=a?V[(a-1)*N+t]:0;if(p>b){b=p;bi=t}V[a*N+t]=b+S[a*N+t];P[a*N+t]=bi}}
    const ch=new Float32Array(M);{let t=0;for(let q=0;q<N;q++)if(V[(M-1)*N+q]>V[(M-1)*N+t])t=q;for(let a=M-1;a>=0;a--){let s=0,c=0;for(let q=Math.max(0,t-1);q<=Math.min(N-1,t+1);q++){const v=Math.exp(S[a*N+q])-.02;s+=v*(q+.5);c+=v}ch[a]=(c>.05?s/c:t+.5)*PAS/SR;t=P[a*N+t]}}
    for(let a=1;a<M;a++)ch[a]=Math.max(ch[a],ch[a-1]);
    // enveloppe et silences
    const H=441,E=new Float32Array(Math.ceil(son.length/H));let mx=0;for(let i=0;i<E.length;i++){let s=0;const z=Math.min(son.length,(i+1)*H);for(let k=i*H;k<z;k++)s+=son[k]*son[k];E[i]=Math.sqrt(s/H);mx=Math.max(mx,E[i])}
    let d=0,f=E.length-1;while(d<f&&E[d]<mx*.045)d++;while(f>d&&E[f]<mx*.03)f--;d=Math.max(0,d-4);f=Math.min(E.length-1,f+9);
    const t0=d*H/SR,t1=(f+1)*H/SR,mots=T.mots.map(m=>({m,t0:null,t1:null}));
    J.forEach((j,a)=>{const w=mots[T.de[j]];if(!/[\p{L}\p{M}\p{N}]/u.test(T.car[j]))return;w.t0??=ch[a];w.t1=ch[a]});
    let q=t0;for(const w of mots){w.t0??=q;w.t1??=w.t0;q=w.t1}
    const creux=(a,b)=>{let i=Math.max(0,a*100|0),z=Math.min(E.length-1,b*100|0),k=i;for(;i<=z;i++)if(E[i]<E[k])k=i;return k/100};
    for(let k=0;k<mots.length;k++){const w=mots[k],n=mots[k+1];if(!k)w.d=t0+.03;if(n){let c=n.t0-w.t1>.12?creux(w.t1+.02,n.t0+.01):(w.t1+n.t0)/2;w.f=c;n.d=c}else w.f=t1-.05}
    for(const w of mots){w.t0=Math.max(0,w.d-t0);w.t1=Math.max(w.t0+.04,w.f-t0);delete w.d;delete w.f}
    const a=Math.round(t0*SR),z=Math.min(son.length,Math.round(t1*SR)),s2=son.slice(a,z);{const k=Math.min(400,s2.length>>2);for(let i=0;i<k;i++){s2[i]*=i/k;s2[s2.length-1-i]*=i/k}}
    const vis=[];for(const w of mots){const b=bouches(w.m.split('\u00a0')[0]),L=w.t1-w.t0;for(const[p,v,l]of b)vis.push([+(w.t0+p*L).toFixed(3),v,+(l*L).toFixed(3)])}
    return{son:s2,mots,vis,duree:s2.length/SR}}
  return{parle}}
// ---- lecture des morceaux (réseau ou cache), avec progression réelle
export async function gonfle(b){const s=new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return new Uint8Array(await new Response(s).arrayBuffer())}
// Estimation sans voix : mêmes informations, durées calculées sur le texte (aperçu immédiat)
export function estime(texte,vitesse=1){const M=decoupe(texte);let t=.04;const mots=[],vis=[];for(const m of M){const n=m.replace(/[^\p{L}\p{N}]/gu,'').length||1,d=(.075+n*.058)/vitesse,b=bouches(m.split('\u00a0')[0]);mots.push({m,t0:t,t1:t+d});for(const[p,v,l]of b)vis.push([t+p*d,v,l*d]);t+=d+(/[.!?…]/.test(m)?.24:/[,;:]/.test(m)?.13:.02)}return{mots,vis,duree:t+.08,estime:1}}
