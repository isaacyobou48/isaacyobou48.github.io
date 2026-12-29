// Arrondit un acteur au chargement : chaque arête anguleuse reçoit un point de plus, posé sur la courbe que donnent les normales.
// Les fichiers restent petits, et les épaules, les manches et les doigts n'ont plus de facettes.
export function lisser(D,h,{seuil=.0045,tours=2,plafond=120000}={}){
  if(!h.parts)return D;const bons=new Set(['visage','corps','collier','boucles','casquette','cravate','tenue','tenue2','jupe','basque','chaussures','foulard','kufi','bete']),n0=D.pos.length/3,e=h.ech,lo=h.lo;
  const P=new Array(n0*3),N=new Array(n0*3),M=new Array(n0),U=Array.from(D.uv),O=Array.from(D.os),W=Array.from(D.pds),C=Array.from(D.col);
  for(let i=0;i<n0;i++){for(let k=0;k<3;k++){P[i*3+k]=D.pos[i*3+k]*e+lo[k];N[i*3+k]=D.nor[i*4+k]/127}M[i]=D.nor[i*4+3]}
  const viv=new Uint8Array(n0);for(const i of D.vrendu)viv[i]=1;
  let T=D.tri,S=h.parts.map(p=>p.slice());
  for(let r=0;r<tours&&M.length<plafond;r++){
    const Z=[],S2=[],mil=new Map();
    const milieu=(a,b)=>{ // indice du point ajouté sur l'arête, ou -1
      if((a<n0&&viv[a])||(b<n0&&viv[b]))return-1;const cle=a<b?a*2097152+b:b*2097152+a;let m=mil.get(cle);if(m!==undefined)return m;
      const A=a*3,B=b*3,dx=P[B]-P[A],dy=P[B+1]-P[A+1],dz=P[B+2]-P[A+2],wa=dx*N[A]+dy*N[A+1]+dz*N[A+2],wb=-(dx*N[B]+dy*N[B+1]+dz*N[B+2]),cs=N[A]*N[B]+N[A+1]*N[B+1]+N[A+2]*N[B+2];
      let ox=-(wa*N[A]+wb*N[B])/8,oy=-(wa*N[A+1]+wb*N[B+1])/8,oz=-(wa*N[A+2]+wb*N[B+2])/8;const l=Math.hypot(ox,oy,oz),L2=dx*dx+dy*dy+dz*dz,L=Math.sqrt(L2);
      if(cs<.05||l<seuil||L<.03){mil.set(cle,-1);return-1}if(l>.16*L){const q=.16*L/l;ox*=q;oy*=q;oz*=q}
      m=M.length;P.push((P[A]+P[B])/2+ox,(P[A+1]+P[B+1])/2+oy,(P[A+2]+P[B+2])/2+oz);
      const sx=N[A]+N[B],sy=N[A+1]+N[B+1],sz=N[A+2]+N[B+2],v=2*(dx*sx+dy*sy+dz*sz)/L2*.5;let nx=sx-v*dx,ny=sy-v*dy,nz=sz-v*dz;const ln=Math.hypot(nx,ny,nz)||1;N.push(nx/ln,ny/ln,nz/ln);M.push(M[a]);
      U.push((U[a*2]+U[b*2]+1)>>1,(U[a*2+1]+U[b*2+1]+1)>>1);for(let k=0;k<4;k++)C.push((C[a*4+k]+C[b*4+k]+1)>>1);
      const q=[];for(const i of[a,b])for(let k=0;k<4;k++){const w=W[i*4+k];if(!w)continue;const o=O[i*4+k],f=q.find(x=>x[0]===o);if(f)f[1]+=w;else q.push([o,w])}
      q.sort((x,y)=>y[1]-x[1]);q.length=Math.min(4,q.length);let s=0;for(const x of q)s+=x[1];let t=0;const w=q.map(x=>{const z=Math.round(x[1]/s*255);t+=z;return z});w[0]+=255-t;for(let k=0;k<4;k++){O.push(q[k]?.[0]||0);W.push(w[k]||0)}
      mil.set(cle,m);return m};
    for(const[nom,d,c]of S){const deb=Z.length;if(!bons.has(nom)){for(let i=d;i<d+c;i++)Z.push(T[i]);S2.push([nom,deb,Z.length-deb]);continue}
      for(let i=d;i<d+c;i+=3){const a=T[i],b=T[i+1],g=T[i+2],x=milieu(a,b),y=milieu(b,g),z=milieu(g,a),k=(x>=0)+(y>=0)+(z>=0);
        if(!k)Z.push(a,b,g);
        else if(k===3)Z.push(a,x,z,x,b,y,z,y,g,x,y,z);
        else if(k===1){if(x>=0)Z.push(a,x,g,x,b,g);else if(y>=0)Z.push(a,b,y,a,y,g);else Z.push(a,b,z,z,b,g)}
        else{let A=a,B=b,G=g,X=x,Y=y;if(x<0){A=b;B=g;G=a;X=y;Y=z}else if(y<0){A=g;B=a;G=b;X=z;Y=x} // les arêtes AB (X) et BG (Y) sont coupées
          Z.push(X,B,Y,A,X,Y,A,Y,G)}}
      S2.push([nom,deb,Z.length-deb])}
    T=Z;S=S2}
  const n=M.length,pos=new Uint16Array(n*3),nor=new Int8Array(n*4);pos.set(D.pos);nor.set(D.nor);
  for(let i=n0;i<n;i++){for(let k=0;k<3;k++){pos[i*3+k]=Math.max(0,Math.min(65535,Math.round((P[i*3+k]-lo[k])/e)));nor[i*4+k]=Math.round(N[i*3+k]*127)}nor[i*4+3]=M[i]}
  h.parts=S;return{...D,pos,nor,uv:Uint16Array.from(U),os:Uint8Array.from(O),pds:Uint8Array.from(W),col:Uint8Array.from(C),tri:n>65535?Uint32Array.from(T):Uint16Array.from(T)}}
