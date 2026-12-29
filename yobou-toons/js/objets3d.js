// Les accessoires tenus en main, modelés en formes simples (mètres). Repère de la main : x = sort de la paume, y = côté du pouce, z = bout des doigts.
const PI=Math.PI,C=Math.cos,S=Math.sin,hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
export class Pile{constructor(){this.p=[];this.n=[];this.c=[];this.m=[];this.t=[]}
 pt(p,n,c,m){this.p.push(...p);this.n.push(...n);this.c.push(...c);this.m.push(m);return this.m.length-1}
 tour(prof,coul,{o=[0,0,0],axe='y',n=20,mat=1,ex=1,ez=1,a0=0,a1=2*PI}={}){const c=hex(coul),K=prof.length,B=this.m.length,T=(x,y,z)=>axe==='y'?[x+o[0],y+o[1],z+o[2]]:axe==='z'?[x+o[0],z+o[1],y+o[2]]:[y+o[0],x+o[1],z+o[2]],Nn=(x,y,z)=>axe==='y'?[x,y,z]:axe==='z'?[x,z,y]:[y,x,z];
  for(let j=0;j<K;j++){const[r,h]=prof[j],a=prof[Math.max(0,j-1)],b=prof[Math.min(K-1,j+1)];let nr=b[1]-a[1],nh=-(b[0]-a[0]);const l=Math.hypot(nr,nh)||1;nr/=l;nh/=l;for(let i=0;i<=n;i++){const t=a0+(a1-a0)*i/n;this.pt(T(C(t)*r*ex,h,S(t)*r*ez),Nn(C(t)*nr,nh,S(t)*nr),c,mat)}}
  for(let j=0;j<K-1;j++)for(let i=0;i<n;i++){const a=B+j*(n+1)+i,b=a+1,d=a+n+1,e=d+1;this.t.push(a,d,b,b,d,e)}return this}
 boite(x,y,z,lx,ly,lz,coul,{mat=1,ry=0,rx=0,rz=0}={}){const c=hex(coul),X=lx/2,Y=ly/2,Z=lz/2,R=v=>{let[a,b,d]=v;[b,d]=[b*C(rx)-d*S(rx),b*S(rx)+d*C(rx)];[a,d]=[a*C(ry)+d*S(ry),-a*S(ry)+d*C(ry)];[a,b]=[a*C(rz)-b*S(rz),a*S(rz)+b*C(rz)];return[a,b,d]};
  for(const[n,u,v]of[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[0,0,1],[1,0,0]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[0,1,0],[1,0,0]]]){const q=[];for(const[s,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const p=[0,1,2].map(i=>(n[i]+u[i]*s+v[i]*t)*[X,Y,Z][i]);const r=R(p);q.push(this.pt([r[0]+x,r[1]+y,r[2]+z],R(n),c,mat))}this.t.push(q[0],q[1],q[2],q[0],q[2],q[3])}return this}
 tube(P,r,coul,{n=8,mat=1}={}){const c=hex(coul),B=this.m.length,K=P.length;for(let i=0;i<K;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(K-1,i+1)];let d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const l=Math.hypot(...d)||1;d=d.map(x=>x/l);let u=Math.abs(d[1])<.9?[d[2],0,-d[0]]:[1,0,0];const k=u[0]*d[0]+u[1]*d[1]+u[2]*d[2];u=u.map((x,j)=>x-d[j]*k);const lu=Math.hypot(...u);u=u.map(x=>x/lu);const v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],R=typeof r==='function'?r(i/(K-1)):r;for(let j=0;j<=n;j++){const t=2*PI*j/n,m=[0,1,2].map(q=>u[q]*C(t)+v[q]*S(t));this.pt(m.map((x,q)=>P[i][q]+x*R),m,c,mat)}}
  for(let i=0;i<K-1;i++)for(let j=0;j<n;j++){const a=B+i*(n+1)+j,b=a+1,d=a+n+1,e=d+1;this.t.push(a,b,d,b,e,d)}return this}
 boule(x,y,z,r,coul,o={}){const K=10;return this.tour(Array.from({length:K+1},(_,i)=>[Math.max(1e-4,S(i/K*PI)*r),-C(i/K*PI)*r*(o.ey||1)]),coul,{o:[x,y,z],n:14,...o})}}
const F={
 telephone_oreille:p=>p.boite(0,0,0,.010,.072,.150,'#17181d',{mat:7}).boite(-.0056,0,0,.002,.064,.136,'#6fc3ff',{mat:5}).boite(.0062,.018,-.056,.003,.022,.024,'#2d2e36',{mat:7}),
 telephone:p=>p.boite(.022,.004,.060,.009,.074,.150,'#17181d',{mat:7}).boite(.0272,.004,.060,.002,.066,.136,'#6fc3ff',{mat:5}),
 louche:p=>{p.tube([[.02,.10,.01],[.02,-.10,.01],[.02,-.30,.015]],.0085,'#c9ccd2',{mat:7});p.tour([[.001,-.028],[.030,-.020],[.043,.004],[.040,.004],[.028,-.015],[.001,-.022]],'#c9ccd2',{o:[.02,-.32,.045],mat:7})},
 couvercle:p=>{p.tour([[.001,-.10],[.05,-.098],[.13,-.075],[.17,-.045],[.172,-.038],[.165,-.040]].map(([r,h])=>[r,-h-.02]),'#c9ccd2',{axe:'x',o:[.03,0,.03],mat:7,n:28});p.boule(.02,0,.03,.018,'#2b2b2e',{mat:9})},
 billets:p=>{for(let i=0;i<5;i++)p.boite(.022+i*.003,(i-2)*.016,.085,.0014,.072,.150,i%2?'#7fb8a0':'#d98a9a',{rx:(i-2)*.16});for(let i=0;i<5;i++)p.boite(.0230+i*.003,(i-2)*.016,.085,.0016,.030,.05,'#f3ead0',{rx:(i-2)*.16})},
 balai:p=>{p.tube([[.02,.62,0],[.02,0,0],[.02,-.62,0]],.013,'#b98a52');p.tour([[.001,-.88],[.10,-.88],[.085,-.70],[.03,-.62],[.001,-.62]],'#e0b85a',{o:[.02,0,0],ez:.45});p.tour([[.046,-.66],[.050,-.70],[.060,-.70]],'#c4301f',{o:[.02,0,0],ez:.5})},
 cuisse:p=>{p.tube([[.02,-.03,.01],[.02,.045,.01]],.010,'#f3e8d2');p.tour([[.001,.03],[.024,.05],[.042,.09],[.046,.125],[.034,.155],[.001,.166]],'#a8571f',{o:[.02,0,.01],mat:9});p.boule(.02,-.038,.004,.014,'#f3e8d2').boule(.02,-.038,.018,.013,'#f3e8d2')},
 sac:p=>{const R='#d8342b',B='#2458b8',W='#f4efe2',L=.40,H=.27,E=.15,y=-.285;p.boite(0,y,0,E,H,L,W);for(const z of[-.155,-.075,.075,.155])p.boite(0,y,z,E+.003,H+.002,.026,R);for(const z of[-.115,.0,.115])p.boite(0,y,z,E+.004,H+.001,.014,B);for(const h of[-.085,0,.085])p.boite(0,y+h,0,E+.006,.022,L+.003,h?B:R);p.boite(0,y+H/2+.002,0,.022,.008,L*.94,'#23242c');
  for(const s of[-1,1])p.tube([[s*.060,-.24,-.105],[s*.058,-.12,-.100],[s*.030,-.035,-.070],[s*.008,-.004,-.035],[s*.004,0,0],[s*.008,-.004,.035],[s*.030,-.035,.070],[s*.058,-.12,.100],[s*.060,-.24,.105]],.0085,'#c22a24',{mat:9})},
 journal:p=>{p.boite(.03,.02,.10,.004,.30,.22,'#efe9da',{rz:.05});for(let i=0;i<5;i++)p.boite(.0335,.02+(i-2)*.045,.10,.001,.02,.17,i?'#8a8478':'#c4301f',{rz:.05})},
 ballon:p=>{p.boule(.125,0,.06,.11,'#f7f4ea',{mat:9});for(const[a,b]of[[0,0],[1.1,0],[1.1,2.1],[1.1,4.2],[2.2,1],[2.2,3.1],[2.2,5.2]]){const r=.1075,d=[S(a)*C(b),C(a),S(a)*S(b)];p.boule(.125+d[0]*r*.80,d[1]*r*.80,.06+d[2]*r*.80,.030,'#23232a')}},
 micro:p=>{p.tube([[.02,-.09,.01],[.02,.07,.01]],t=>.012+.005*t,'#1c1c22',{mat:7});p.boule(.02,.105,.01,.032,'#9aa0a8',{mat:7});p.tour([[.034,.092],[.035,.10],[.034,.108]],'#e0b83a',{o:[.02,0,.01],mat:7})},
 assiette:p=>{p.tour([[.001,.0],[.07,.0],[.125,.022],[.128,.026],[.07,.008],[.001,.008]].map(([r,h])=>[r,h+.012]),'#f5efe0',{axe:'x',o:[.012,0,.06],n:28,mat:9});const K=['#d98a2c','#c4522a','#e8c66a','#3f8a3a'];for(let i=0;i<18;i++){const a=i*2.4,r=.062*Math.sqrt((i+.5)/18);p.boule(.032+(i%3)*.004,C(a)*r,.06+S(a)*r,.017,K[i%4])}},
 cahier:p=>{p.boite(.024,.02,.085,.010,.17,.225,'#d63a3a').boite(.0295,.024,.088,.003,.160,.212,'#fbf7ea');for(let i=0;i<6;i++)p.boite(.0312,.02,.02+i*.026,.001,.12,.004,'#7f9fd0');p.boite(.0316,-.03,.155,.001,.045,.03,'#e23b2f')},
 fouet:p=>{p.tube([[.02,-.10,.0],[.02,.12,.0],[.02,.34,.012],[.02,.56,.035]],t=>.013*(1-.5*t),'#a3703f')},
 tong:p=>{p.tour([[.001,0],[.05,0],[.05,.018],[.001,.018]],'#2f7fd0',{o:[.02,.05,.0],ez:.0+1,ex:.0+1,axe:'x'});p.boite(.03,.12,.0,.018,.15,.085,'#2f7fd0');p.tour([[.001,0],[.046,0],[.046,.018],[.001,.018]],'#2f7fd0',{o:[.021,.19,.0],axe:'x'});p.tube([[.045,.16,.0],[.062,.13,.026],[.045,.08,.040]],.007,'#f2c22a');p.tube([[.045,.16,.0],[.062,.13,-.026],[.045,.08,-.040]],.007,'#f2c22a')},
 cle:p=>{p.tube([[.02,-.02,.03],[.02,.0,.09]],.005,'#d9b04a',{mat:7});p.boite(.02,.006,.085,.004,.018,.012,'#d9b04a',{mat:7});p.boite(.02,-.03,.01,.012,.03,.045,'#c4301f')},
 verre:p=>{p.tour([[.001,-.055],[.0305,-.055],[.0312,-.048],[.0365,.040]],'#f28a1e',{o:[.030,0,.045],mat:9});p.tour([[.0365,.040],[.0388,.074],[.0368,.074],[.0350,.041],[.001,.040]],'#fbe3bd',{o:[.030,0,.045],mat:9});p.tube([[.022,-.02,.045],[.040,.075,.050],[.046,.118,.054]],.0032,'#e23b5a',{mat:9,n:6})},
 enveloppe:p=>{p.boite(.024,.0,.085,.006,.12,.18,'#e9d9b4').boite(.0275,.0,.085,.001,.045,.03,'#c4301f')}
};
export const OBJETS=Object.keys(F).filter(k=>k!=='telephone_oreille');
/** objets qui pendent sous la main, toujours droits */
export const PENDUS=new Set(['sac']);
/** géométrie prête pour le moteur */
export function geometrie(nom){const p=new Pile();(F[nom]||F.telephone)(p);return p}
// quelle main tient l'objet, et le geste qui va avec quand le personnage n'en a pas d'autre
export const TENUE={telephone:['r','telephone'],louche:['r','remue'],couvercle:['r','couvercle'],billets:['r','compte'],balai:['r','balaie'],cuisse:['r','mange'],sac:['r','repos'],journal:['l','lit'],ballon:['r','porte1'],micro:['r','micro'],assiette:['l','tient1'],cahier:['r','montre'],fouet:['r','menace'],tong:['r','menace'],cle:['r','montre'],verre:['r','boit'],enveloppe:['r','montre']};
