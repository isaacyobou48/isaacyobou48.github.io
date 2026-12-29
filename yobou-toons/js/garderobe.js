// La garde-robe : une tenue est un petit fichier (corps habillé, vêtements, chaussures) posé sur la tête de son acteur.
// Nom de fichier : « acteur-tenue ». L'acteur sans tiret porte sa tenue d'origine.
export const socle=n=>String(n||'').split('-')[0];
const CASES={tenue:[1024,0,1024,1024],tenue2:[0,1024,1024,1024],jupe:[0,1024,1024,640],basque:[0,1664,1024,384],corps:[1024,1024,512,512],chaussures:[1536,1024,512,512],access:[1536,1792,256,256]};
/** réunit la tête (B) et la tenue (V) ; mêmes os, mêmes proportions */
export function marier(B,V){const b=B.D,v=V.D,ote=new Set(V.h.prend),nb=b.pos.length/3,nv=v.pos.length/3,n=nb+nv,lo=[],hi=[];for(let k=0;k<3;k++){lo[k]=Math.min(B.h.lo[k],V.h.lo[k]);hi[k]=Math.max(B.h.lo[k]+65535*B.h.ech,V.h.lo[k]+65535*V.h.ech)}
 const ech=Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/65535,pos=new Uint16Array(n*3);for(let i=0;i<nb*3;i++)pos[i]=Math.round((b.pos[i]*B.h.ech+B.h.lo[i%3]-lo[i%3])/ech);for(let i=0;i<nv*3;i++)pos[nb*3+i]=Math.round((v.pos[i]*V.h.ech+V.h.lo[i%3]-lo[i%3])/ech);
 const colle=(k,T)=>{const o=new T(b[k].length+v[k].length);o.set(b[k]);o.set(v[k],b[k].length);return o},T=[],parts=[];
 for(const[nom,d,c]of B.h.parts){if(ote.has(nom))continue;parts.push([nom,T.length,c]);for(let i=d;i<d+c;i++)T.push(b.tri[i])}
 for(const[nom,d,c]of V.h.parts){parts.push([nom,T.length,c]);for(let i=d;i<d+c;i++)T.push(v.tri[i]+nb)}
 return{h:{...B.h,lo,ech,parts,taille:V.h.taille,sol:V.h.sol},D:{...b,pos,nor:colle('nor',Int8Array),uv:colle('uv',Uint16Array),os:colle('os',Uint8Array),pds:colle('pds',Uint8Array),col:colle('col',Uint8Array),tri:n>65535?Uint32Array.from(T):Uint16Array.from(T)}}}
/** peinture complète : celle de l'acteur, avec les cases de la tenue par-dessus */
export function peindre(im,sur,cases,cote){const c=document.createElement('canvas');c.width=c.height=cote;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(im,0,0,cote,cote);const k=cote/2048,s=sur.width/2048;for(const n of cases){const q=CASES[n];if(!q)continue;const[a,b,w,h]=q;x.clearRect(a*k,b*k,w*k,h*k);x.drawImage(sur,a*s,b*s,w*s,h*s,a*k,b*k,w*k,h*k)}return c}
