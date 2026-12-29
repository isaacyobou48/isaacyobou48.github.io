// Couleurs d'un acteur : change la teinte de la tenue ou le teint, directement dans sa peinture
export const TEINTES=[['Couleurs d’origine',0,'linear-gradient(135deg,#ff8a2b,#2f8f86)'],['Teinte 1',40,'hsl(40 80% 55%)'],['Teinte 2',90,'hsl(95 60% 45%)'],['Teinte 3',140,'hsl(160 65% 40%)'],['Teinte 4',185,'hsl(200 75% 50%)'],['Teinte 5',230,'hsl(245 60% 58%)'],['Teinte 6',275,'hsl(290 60% 52%)'],['Teinte 7',320,'hsl(338 75% 55%)']];
export const PEAUX=['','#4a2918','#5c3421','#74401f','#8f5733','#a86a42','#c98a5e','#e0ac86'];
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
// cases de l'atlas (sur 2048) : [x, y, largeur, hauteur]
export const CASES={visage:[0,0,1024,1024],tenue:[1024,0,1024,1024],bas:[0,1024,1024,1024],corps:[1024,1024,512,512]};
/** img : atlas décodé ; renvoie un canevas repeint. o : {teinte (degrés), peau (#rrggbb), poser(x, k)} */
export function repeindre(img,o){const W=img.width,k=W/2048,c=document.createElement('canvas');c.width=c.height=W;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0);
 const zone=(n,f)=>{const[a,b,w,h]=CASES[n].map(v=>Math.round(v*k)),d=x.getImageData(a,b,w,h);f(d.data);x.putImageData(d,a,b)};
 if(o.teinte){const t=o.teinte*Math.PI/180,C=Math.cos(t),S=Math.sin(t),M=[.213+C*.787-S*.213,.715-C*.715-S*.715,.072-C*.072+S*.928,.213-C*.213+S*.143,.715+C*.285+S*.140,.072-C*.072-S*.283,.213-C*.213-S*.787,.715-C*.715+S*.715,.072+C*.928+S*.072],f=d=>{for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2];d[i]=M[0]*r+M[1]*g+M[2]*b;d[i+1]=M[3]*r+M[4]*g+M[5]*b;d[i+2]=M[6]*r+M[7]*g+M[8]*b}};zone('tenue',f);zone('bas',f)}
 if(o.peau){const v=hex(o.peau),m=mediane(x,k),q=v.map((a,i)=>a/Math.max(20,m[i])),f=d=>{for(let i=0;i<d.length;i+=4){const l=(d[i]+d[i+1]+d[i+2])/3,s=Math.min(1,Math.max(0,(l-34)/34));for(let j=0;j<3;j++)d[i+j]=d[i+j]*(1+(q[j]-1)*s)}};if(!o.sansVisage)zone('visage',f);zone('corps',f)}
 o.poser?.(x,k);return c}
/** teint moyen de l'acteur, lu sur le bras et le torse */
export function mediane(x,k){const[a,b,w,h]=CASES.corps.map(v=>Math.round(v*k)),d=x.getImageData(a+w*.3|0,b+h*.3|0,w*.4|0,h*.4|0).data,R=[[],[],[]];for(let i=0;i<d.length;i+=4*7)if(d[i]+d[i+1]+d[i+2]>90)for(let j=0;j<3;j++)R[j].push(d[i+j]);return R.map(v=>v.sort((a,b)=>a-b)[v.length>>1]||120)}
