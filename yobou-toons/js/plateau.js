// Le plateau de tournage : décors peints, ciel, lumière du moment, et raccord exact entre la caméra des acteurs et le décor.
export const PW=1600,PH=1200,FOV=34;const T17=Math.tan(FOV*Math.PI/360),RAD=Math.PI/180;
export const VUES={face:{ou:[0,1.5,6.4],vise:[0,1.12,0]},droite:{ou:[-3.5,1.5,4.7],vise:[.5,1.2,0]},gauche:{ou:[3.5,1.5,4.7],vise:[-.5,1.2,0]}};
export const LUMIERES={
 jour:{soleil:[-.50,.72,.62],clair:[1.04,1.0,.94],ombre:[.60,.54,.62],ombrePeau:[.74,.62,.60],contre:[1,.93,.74],dirContre:[.75,.45,-.45],force:.85,sol:.46,trait:[.10,.04,.03]},
 soir:{soleil:[-.62,.50,.62],clair:[1.06,.92,.80],ombre:[.62,.44,.48],ombrePeau:[.76,.56,.52],contre:[1,.66,.30],dirContre:[.78,.32,-.45],force:1,sol:.5,trait:[.11,.03,.03]},
 nuit:{soleil:[-.45,.62,.66],clair:[.92,.88,1.0],ombre:[.40,.40,.64],ombrePeau:[.52,.46,.62],contre:[1,.78,.46],dirContre:[.78,.32,-.45],force:.85,sol:.45,trait:[.05,.03,.08]},
 interieur:{soleil:[-.48,.60,.68],clair:[1.05,.98,.88],ombre:[.56,.46,.50],ombrePeau:[.70,.53,.50],contre:[1,.86,.62],dirContre:[.75,.35,-.45],force:.6,sol:.4,trait:[.10,.035,.03]}};
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},n3=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)},s3=(a,b)=>a.map((x,i)=>x-b[i]),d3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],x3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const base=v=>{const z=n3(s3(v.ou,v.vise)),x=n3(x3([0,1,0],z));return{x,y:x3(z,x),z,o:v.ou}};
/** point du monde -> position dans la plaque (0..1) */
export function surPlaque(p,v){const b=base(v),q=s3(p,b.o),z=-d3(q,b.z),h=T17*z;return[.5+d3(q,b.x)/(2*h*PW/PH),.5-d3(q,b.y)/(2*h),z]}
/** cadre plein pour un format : centré en cx,cy (0..1) avec un grossissement z */
export function cadrePlein(W,H,z=1,cx=.5,cy=.5){const a=W/H,A=PW/PH;let w=1,h=1;if(a>A)h=A/a;else w=a/A;w/=z;h/=z;const x=Math.max(0,Math.min(1-w,cx-w/2)),y=Math.max(0,Math.min(1-h,cy-h/2));return[x,y,x+w,y+h]}
const lisse=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
export class Plateau{
 constructor(base='decors/',infos={}){this.base=base;this.infos=infos;this.img={};this.pret={};this.cours={};this.ordre=[]}
 async image(n){return this.img[n]||(this.img[n]=(async()=>{const r=await fetch(this.base+n+'.webp');if(!r.ok)throw new Error('decor '+n);return createImageBitmap(await r.blob())})().catch(e=>{delete this.img[n];throw e}))}
 async preparer(decor,vues,moment){const I=this.infos[decor]||{};if(!I.interieur||I.horizon)await this.image('ciel_'+moment);await Promise.all(vues.map(async v=>{const k=decor+'|'+v+'|'+moment;if(this.pret[k]){const i=this.ordre.indexOf(k);if(i>=0)this.ordre.push(...this.ordre.splice(i,1));return}if(this.cours[k])return this.cours[k];return this.cours[k]=(async()=>{const im=await this.image(decor+'_'+v).catch(e=>{if(v==='face')throw e;return this.image(decor+'_face')}),ciel=I.interieur&&!I.horizon?null:await this.image('ciel_'+moment);this.pret[k]=this.etalonner(im,ciel,moment,v,I);this.ordre.push(k);while(this.ordre.length>26)delete this.pret[this.ordre.shift()]})().finally(()=>{delete this.cours[k]})}))}
 etalonner(im,ciel,moment,vue,I){const r=vue==='face'?1:.5,c=cv(PW*r,PH*r),x=c.getContext('2d'),q=cv(PW*r,PH*r),y=q.getContext('2d');for(const z of[x,y]){z.scale(r,r);z.imageSmoothingQuality='high'}
  if(ciel){const dx=vue==='droite'?-420:vue==='gauche'?420:0,hy=PH*(I.horizon||.45);for(let i=-1;i<2;i++){x.save();const X=dx+i*PW;if(i&1){x.translate(X+PW,0);x.scale(-1,1);x.drawImage(ciel,0,hy-800,PW,800)}else x.drawImage(ciel,X,hy-800,PW,800);x.restore()}x.fillStyle=moment==='jour'?'#d9f0f4':moment==='soir'?'#ffae85':'#3d4a8c';x.fillRect(0,hy-1,PW,PH-hy+1)}
  y.drawImage(im,0,0,PW,PH);const f=(m,s)=>{y.globalCompositeOperation=m;y.fillStyle=s;y.fillRect(0,0,PW,PH)},gr=(a,b)=>{const g=y.createLinearGradient(0,0,0,PH);g.addColorStop(0,a);g.addColorStop(1,b);return g};
  if(moment==='soir'){f('saturation','rgba(255,0,0,.13)');f('multiply',I.interieur?gr('#ffdccb','#ffe3c8'):gr('#ffd2cd','#ffdfcc'));f('soft-light',I.interieur?'rgba(255,150,80,.22)':'rgba(255,112,104,.20)')}
  else if(moment==='nuit'){f('multiply',I.interieur?gr('#8f8cc4','#a093c0'):gr('#5f74c4','#7682c8'));f('soft-light','rgba(50,70,190,.22)')}
  else{f('saturation','rgba(255,0,0,.10)');f('soft-light','rgba(255,246,225,.22)')}
  y.globalCompositeOperation='destination-in';y.drawImage(im,0,0,PW,PH);y.globalCompositeOperation='source-over';x.drawImage(q,0,0,PW,PH);
  if(moment==='nuit')for(const[a,b,z,r,col]of I.lampes||[]){const p=surPlaque([a,b,z],VUES[vue]);if(p[2]<.5)continue;const R=1.35*r/(2*T17*p[2])*PH,X=p[0]*PW,Y=p[1]*PH,h=col||'255,190,105',s=surPlaque([a,.01,z+.2],VUES[vue]);if(s[2]>.5&&b>.5){const w=R*.95,k=.26;x.save();x.translate(s[0]*PW,s[1]*PH);x.scale(1,k);const q=x.createRadialGradient(0,0,0,0,0,w);q.addColorStop(0,`rgba(${h},.38)`);q.addColorStop(1,`rgba(${h},0)`);x.globalCompositeOperation='screen';x.fillStyle=q;x.fillRect(-w,-w,2*w,2*w);x.restore();x.globalCompositeOperation='source-over'}const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(${h},.95)`);g.addColorStop(.12,`rgba(${h},.55)`);g.addColorStop(.4,`rgba(${h},.22)`);g.addColorStop(1,`rgba(${h},0)`);x.globalCompositeOperation='screen';x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R);x.globalCompositeOperation='source-over'}
  return c}
 fond(decor,vue,moment){return this.pret[decor+'|'+vue+'|'+moment]}
 lumiere(decor,moment){const I=this.infos[decor]||{};return I.interieur&&moment!=='nuit'?{...LUMIERES.interieur,...(moment==='soir'?{clair:[1.08,.92,.78],contre:[1,.72,.42]}:{}),...I.lum}:{...LUMIERES[moment],...I.lum}}
 /** pour une caméra rapprochée : quelle vue du décor, et quel morceau */
 derriere(cam,W,H,decor){const I=this.infos[decor]||{},z=n3(s3(cam.ou,cam.vise)),lacet=Math.atan2(z[0],z[2])/RAD;let vue=lacet<-20?'droite':lacet>20?'gauche':'face';if(I.vues&&!I.vues.includes(vue))vue='face';
  const v=VUES[vue],b=base(v),D=(I.recul||9.5)+0,c=base(cam),t=Math.tan(cam.fov*Math.PI/360),pl=s3(b.o,b.z.map(k=>k*D)),den=d3(c.z,b.z),k=d3(s3(c.o,pl),b.z)/Math.max(.35,den),p=s3(c.o,c.z.map(q=>q*k)),q=surPlaque(p,v);let h=t*k/(T17*D)*1.0;const a=W/H,A=PW/PH;let w=h*a/A;const m=Math.max(1,w,h);w/=m;h/=m;const x=Math.max(0,Math.min(1-w,q[0]-w/2)),y=Math.max(0,Math.min(1-h,q[1]-h/2));return{vue,cadre:[x,y,x+w,y+h]}}
}
/** voile de lumière par-dessus l'image : soleil rasant, poussières, vignette */
export function voile(x,W,H,moment,t=0,{fort=1,interieur=false}={}){x.save();const D=Math.hypot(W,H);
 if(moment==='soir'&&!interieur){let g=x.createRadialGradient(-W*.05,H*.12,0,-W*.05,H*.12,D*.85);g.addColorStop(0,`rgba(255,176,118,${.25*fort})`);g.addColorStop(.35,`rgba(255,122,108,${.11*fort})`);g.addColorStop(1,'rgba(255,110,90,0)');x.globalCompositeOperation='screen';x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<9;i++){const s=(i*.6180339)%1,q=(i*.7548777)%1,r=D*(.012+.030*((i*.5698)%1)),X=(s*W+t*6*(i%3-1)+W*9)%W,Y=(q*H*.9-t*5+H*9)%H,a=(.05+.07*((i*.37)%1))*fort*(.7+.3*Math.sin(t*.8+i));const h=x.createRadialGradient(X,Y,0,X,Y,r);h.addColorStop(0,`rgba(255,214,150,${a})`);h.addColorStop(.82,`rgba(255,196,120,${a*.9})`);h.addColorStop(1,'rgba(255,190,110,0)');x.fillStyle=h;x.fillRect(X-r,Y-r,2*r,2*r)}}
 else if(moment==='jour'){const g=x.createRadialGradient(W*.1,-H*.1,0,W*.1,-H*.1,D*.8);g.addColorStop(0,`rgba(255,244,205,${.26*fort})`);g.addColorStop(1,'rgba(255,240,200,0)');x.globalCompositeOperation='screen';x.fillStyle=g;x.fillRect(0,0,W,H)}
 x.globalCompositeOperation='multiply';const v=x.createRadialGradient(W/2,H*.47,Math.min(W,H)*.42,W/2,H/2,D*.62);v.addColorStop(0,'rgba(255,255,255,1)');v.addColorStop(1,moment==='nuit'?'rgba(134,132,184,1)':'rgba(218,192,194,1)');x.fillStyle=v;x.fillRect(0,0,W,H);x.restore()}
