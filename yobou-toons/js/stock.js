// Mémoire de l'appareil : épisodes, voix déjà fabriquées, images et sons importés (IndexedDB, avec repli en mémoire)
const BOITES=['episodes','voix','images','sons'];let db=null,mort=false;const mem=Object.fromEntries(BOITES.map(b=>[b,new Map()]));
const ouvrir=()=>db??=new Promise((ok,non)=>{try{const q=indexedDB.open('yobou-toons',1);q.onupgradeneeded=()=>{for(const b of BOITES)if(!q.result.objectStoreNames.contains(b))q.result.createObjectStore(b)};q.onsuccess=()=>ok(q.result);q.onerror=()=>non(q.error);q.onblocked=()=>non(Error('occupé'))}catch(e){non(e)}});
async function agir(b,mode,f){if(mort)throw Error('memoire');let d;try{d=await ouvrir()}catch(e){mort=true;throw e}return new Promise((ok,non)=>{const t=d.transaction(b,mode),q=f(t.objectStore(b));t.oncomplete=()=>ok(q?.result);t.onerror=()=>non(t.error);t.onabort=()=>non(t.error)})}
export async function lire(b,k){if(mem[b].has(k))return mem[b].get(k);return agir(b,'readonly',s=>s.get(k)).catch(()=>undefined)}
export async function ecrire(b,k,v){try{await agir(b,'readwrite',s=>s.put(v,k))}catch(e){mem[b].set(k,v)}}
export async function effacer(b,k){mem[b].delete(k);await agir(b,'readwrite',s=>s.delete(k)).catch(()=>{})}
export async function tous(b){const m=[...mem[b].values()];const r=await agir(b,'readonly',s=>s.getAll()).catch(()=>[]);return[...(r||[]),...m]}
export async function cles(b){const r=await agir(b,'readonly',s=>s.getAllKeys()).catch(()=>[]);return[...(r||[]),...mem[b].keys()]}
// les voix anciennes prennent de la place : on garde les 400 dernières
export async function menage(){try{const k=await cles('voix');if(k.length<400)return;const L=[];for(const c of k){const v=await lire('voix',c);L.push([v?.quand||0,c])}L.sort((a,b)=>a[0]-b[0]);for(const[,c]of L.slice(0,L.length-300))await effacer('voix',c)}catch{}}
export const petit={lire(k,d){try{return JSON.parse(localStorage.getItem('yt-'+k))??d}catch{return d}},ecrire(k,v){try{localStorage.setItem('yt-'+k,JSON.stringify(v))}catch{}}};
