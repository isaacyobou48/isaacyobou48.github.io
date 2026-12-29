// Les animaux : leur squelette rejoue des mouvements enregistrés (marche, course, manger…) ; la tête, les oreilles, la queue et les pattes suivent le geste et l'humeur.
const RAD=Math.PI/180,S=Math.sin,C=Math.cos,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),dou=x=>{x=cl(x);return x*x*(3-2*x)},pic=(t,T,d)=>{const u=((t%T)+T)%T/d;return u<1?S(u*Math.PI):0};
const mm=(a,b)=>{const o=new Array(9);for(let l=0;l<3;l++)for(let c=0;c<3;c++)o[l*3+c]=a[l*3]*b[c]+a[l*3+1]*b[3+c]+a[l*3+2]*b[6+c];return o},mv=(a,v)=>[a[0]*v[0]+a[1]*v[1]+a[2]*v[2],a[3]*v[0]+a[4]*v[1]+a[5]*v[2],a[6]*v[0]+a[7]*v[1]+a[8]*v[2]],tr=a=>[a[0],a[3],a[6],a[1],a[4],a[7],a[2],a[5],a[8]];
const qm=(x,y,z,w)=>[1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y),2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x),2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)];
const eul=(x=0,y=0,z=0)=>{const a=C(x*RAD),b=S(x*RAD),c=C(y*RAD),d=S(y*RAD),e=C(z*RAD),f=S(z*RAD);return mm(mm([c,0,d,0,1,0,-d,0,c],[1,0,0,0,a,-b,0,b,a]),[e,-f,0,f,e,0,0,0,1])};
/** une image d'un mouvement enregistré : rotations et positions de chaque os, dans le repère de l'animal */
function image(h,nom,t,boucle=true){const c=h.clips[nom]||h.clips.Idle,n=c.n,N=h.os.length,f=boucle?((t/c.d%1)+1)%1*n:cl(t/c.d)*(n-1.001),i=Math.floor(f)%n,j=boucle?(i+1)%n:Math.min(n-1,i+1),k=f-Math.floor(f),Q=h.cq,P=h.cp,R=[],pos=[];
 for(let b=0;b<N;b++){const a=((c.o+i)*N+b)*4,d=((c.o+j)*N+b)*4;let s=0;for(let q=0;q<4;q++)s+=Q[a+q]*Q[d+q];s=s<0?-1:1;const q=[0,1,2,3].map(q=>Q[a+q]*(1-k)+Q[d+q]*s*k),l=Math.hypot(...q)||1;R.push(qm(q[0]/l,q[1]/l,q[2]/l,q[3]/l));const u=((c.o+i)*N+b)*3,v=((c.o+j)*N+b)*3;pos.push([0,1,2].map(q=>(P[u+q]*(1-k)+P[v+q]*k)*h.cpe+h.cpl[q]))}return{R,pos}}
/** pose complète ; p : {clip,t,boucle,tete,cou,corps,oreilles,queue,patte,haut} */
export function poserBete(h,p={}){const I=h.io||(h.io=Object.fromEntries(h.os.map((n,i)=>[n,i]))),P=h.parent,a=image(h,p.clip||'Idle',p.t||0,p.boucle!==false),E={},met=(n,x,y,z)=>{if(I[n]==null||!(x||y||z))return;const m=eul(x,y,z);E[I[n]]=E[I[n]]?mm(E[I[n]],m):m};
 const t=p.tete||[0,0,0],k=p.cou||[0,0,0],b=p.buste||[0,0,0];met('Neck1',k[0]*.4+t[0]*.12,k[1]*.4+t[1]*.15,k[2]*.4);met('Neck2',k[0]*.3+t[0]*.15,k[1]*.3+t[1]*.2,k[2]*.3+t[2]*.2);met('Neck3',k[0]*.3+t[0]*.18,k[1]*.3+t[1]*.25,k[2]*.3+t[2]*.3);met('head',t[0]*.55,t[1]*.4,t[2]*.5);
 const o0=h.oreilles||[0,0,0],o=p.oreilles||[0,0,0];for(const[c,s]of[['L',1],['R',-1]]){const v=(c==='L'?p.oreilleL:p.oreilleR)||0;met('Ear1.'+c,o0[0]+o[0],s*((o0[1]||0)+(o[1]||0)),s*((o0[2]||0)+(o[2]||0)+v))}const q=p.queue;if(q){met('Tail1',q[0],q[1]*.5,0);met('Tail2',q[0]*.4,q[1]*.8,0);met('Tail3',0,q[1],0)}for(const n in p.os||{})met(n,...p.os[n]);if(b[0]||b[1]||b[2])met('Torso3',b[0]*.25,b[1]*.3,b[2]*.3);
 const R=[],pos=[],co=p.cabre||p.roule?eul(p.cabre||0,0,p.roule||0):null,pv=[0,0,h.arriere||0];for(let i=0;i<P.length;i++){const j=P[i];if(j<0){R[i]=co?mm(co,a.R[i]):a.R[i];let x=a.pos[i];if(co){const v=mv(co,[x[0]-pv[0],x[1]-pv[1],x[2]-pv[2]]);x=[v[0]+pv[0],v[1]+pv[1],v[2]+pv[2]]}pos[i]=p.haut?[x[0],x[1]+p.haut,x[2]]:x;continue}const T=tr(a.R[j]),l=mm(T,a.R[i]),d=mv(T,[a.pos[i][0]-a.pos[j][0],a.pos[i][1]-a.pos[j][1],a.pos[i][2]-a.pos[j][2]]);R[i]=E[i]?mm(mm(R[j],E[i]),l):mm(R[j],l);const v=mv(R[j],d);pos[i]=[pos[j][0]+v[0],pos[j][1]+v[1],pos[j][2]+v[2]]}
 return{R,pos,I}}
// ---- les gestes : mêmes noms que pour les personnes, joués à la manière d'une bête
const HUM={content:{o:[4,0,6],q:1},rire:{o:[-6,0,10],q:1.4},amour:{o:[-4,0,-8],q:1.2},fier:{o:[6,0,8],q:.5},malin:{o:[2,0,4],q:.6},colere:{o:[-34,0,-14],h:8,k:.2},rage:{o:[-46,0,-22],h:12,k:.3},soupcon:{o:[-14,0,-6]},peur:{o:[-48,0,-30],q:-1},panique:{o:[-52,0,-34],q:-1},choc:{o:[12,0,12]},triste:{o:[-6,0,-46],q:-1,h:10},pleure:{o:[-8,0,-54],q:-1,h:14},gene:{o:[-16,0,-38],q:-.7,h:8},fatigue:{o:[0,0,-34],q:-.6,h:8},dort:{o:[0,0,-40],q:-.8,h:16}};
/** g : geste, t : temps du geste, hum : humeur, te : temps du film */
export function gesteBete(h,g,t,hum='neutre',te=t){const H=HUM[hum]||{},w=S(te*11),oi=!!h.oiseau,p={clip:'Idle',t:te,oreilles:H.o||[0,0,0],tete:[(H.h||0)*.6,0,0],cou:[(H.h||0)*.7,0,0]};
 p.queue=H.q>0?[-6,(oi?0:26*H.q)*w]:H.q<0?[46*-H.q*(oi?.4:1),3*w]:[0,(oi?0:7)*S(te*2.1)];const f1=pic(te+.7,3.7,.22),f2=pic(te+2.1,5.3,.22);p.oreilleL=-20*f1;p.oreilleR=-20*f2;
 const cycle=(clip,T,d)=>{const u=((t%T)+T)%T;if(u<d){p.clip=clip;p.t=u;p.boucle=false}};const lon=n=>h.clips[n]?.d||1,cabre=(a,o)=>{p.cabre=a;p.os=o};
 switch(g){
  case'marche':p.clip='Walk';p.t=t;break;case'cours':p.clip='Gallop';p.t=t;break;
  case'mange':case'boit':case'remue':case'couvercle':p.clip='Eating';p.t=t;break;
  case'explique':case'tient':case'montre':case'compte':case'micro':case'appel':case'telephone':case'balaie':p.clip='Idle2';p.t=t;p.tete[0]+=4*S(t*5.2);p.tete[2]+=5*S(t*2.3);break;
  case'accuse':case'pointe':case'menace':case'frappe':{const L=lon('Attack');p.cou[0]+=6;p.tete[0]-=4;cycle('Attack',L+.75,L);p.queue=[-14,4*w];break}
  case'pointe_bas':case'pleure_yeux':case'supplie':case'facepalm':case'joues':p.clip='Headlow';p.t=t;p.oreilles=(H.o||[-6,0,-40]);p.queue=[40*(oi?.4:1),0];if(g==='pleure_yeux')p.tete[0]+=3*S(t*10);break;
  case'poing':case'hanches':case'croises':p.cou[0]-=5;p.tete[0]+=6;p.tete[1]+=4*S(t*1.7);if(oi)p.clip='Idle2';break;
  case'leve':case'victoire':if(oi){p.clip='Jump';p.t=t;p.cou[0]-=10}else{const k=dou(t/.35),b=S(t*6.2);cabre(-34*k+3*b,{'FrontUpperLeg.L':[-46*k+16*b,0,0],'FrontUpperLeg.R':[-46*k-16*b,0,0],'FrontLowerLeg.L':[62*k,0,0],'FrontLowerLeg.R':[62*k,0,0]});p.cou[0]+=12*k}break;
  case'panique':if(oi){p.clip='Gallop';p.t=t;p.os={'Aile.L':[0,0,30+30*S(t*22)],'Aile.R':[0,0,-30-30*S(t*22)]}}else{p.clip='Gallop';p.t=t}p.tete[1]+=26*S(t*7);p.cou[0]-=10;break;
  case'danse':if(oi){p.clip='Walk';p.t=t*1.2;p.os={'Aile.L':[0,0,26+24*S(t*13.2)],'Aile.R':[0,0,-26-24*S(t*13.2)]};p.tete[2]=14*S(t*6.6)}else{const a=t*6.6,k=dou(t/.4);cabre(-30*k+6*S(2*a),{'FrontUpperLeg.L':[-50*k+30*S(a),0,0],'FrontUpperLeg.R':[-50*k-30*S(a),0,0],'FrontLowerLeg.L':[64*k,0,0],'FrontLowerLeg.R':[64*k,0,0]});p.roule=5*S(a);p.haut=Math.abs(S(a))*.35;p.tete=[8*S(2*a),0,14*S(a)]}break;
  case'recule':case'stop':p.cou[0]-=14;p.tete[0]+=12;p.oreilles=[-44,0,-20];p.cabre=-4+S(t*21)*.7;break;
  case'epaules':case'pense':{const k=dou(t/.3);p.tete[2]+=(oi?26:20)*k;p.tete[1]+=8*k;p.oreilleL=(p.oreilleL||0)-26*k;break}
  case'chuchote':p.cou[0]+=16;p.tete[1]-=18;p.tete[2]-=8;break;
  case'salue':case'pouce':{const k=dou(t/.3),b=S(t*9);if(oi)p.os={'Aile.R':[0,0,-(58+22*b)*k]};else p.os={'FrontUpperLeg.R':[-44*k,0,0],'FrontLowerLeg.R':[-40*k+14*b*k,0,0]};p.tete[2]+=6*k;break}
  case'ventre':p.clip='Idle2';p.t=t*1.6;p.cou[0]-=10+6*Math.abs(S(t*9));p.tete[0]-=6*Math.abs(S(t*9));p.haut=.06*Math.abs(S(t*18));break;
  case'assis':case'lit':p.clip='Headlow';p.t=t;break;
 }return p}
