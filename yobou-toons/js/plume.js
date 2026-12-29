// La plume de la maison : prend une histoire déjà écrite, la distribue aux acteurs choisis et la met à la bonne longueur. Sans internet.
import{HISTOIRES}from'./histoires.js';import{TROUPE}from'./fiches.js';import{fiche}from'./film.js';import{socle}from'./garderobe.js';import{IDEES,reparer}from'./scenariste.js';import*as stock from'./stock.js';
const base=F=>TROUPE[socle(F.acteur)]||F,famille=F=>{const B=base(F);return B.bete?'b':B.age==='enfant'?'e':B.femme?'f':'h'},genre=F=>base(F).femme?'f':'m';
const court=n=>String(n||'').replace(/ (le|la) .*$/,''),nu=n=>court(n).replace(/^(Tantie|Tonton|Monsieur|Madame|Petit|Petite) /,'');
/** qui joue quoi : les acteurs choisis d'abord, dans un rôle qui leur va */
export function distribuer(H,acteurs=[],troupe={}){const F=id=>fiche({troupe},id),pris=new Set(),R={},L=Object.entries(H.roles),veut=acteurs.filter(id=>TROUPE[id]||troupe[id]);
  for(const[k,v]of L)if(!v.includes(' ')){R[k]=v;pris.add(v)}
  for(const[k,v]of L)if(v.includes(' ')){const d=v.split(' ')[1];if(veut.includes(d)&&!pris.has(d)){R[k]=d;pris.add(d)}}
  for(const[k,v]of L)if(!R[k]){const d=v.split(' ')[1],f0=F(d),ok=id=>{const f=F(id);return!pris.has(id)&&famille(f)===famille(f0)&&(f0.bete||genre(f)===genre(f0))};const c=veut.find(ok)||(ok(d)?d:Object.keys(TROUPE).find(ok));R[k]=c;pris.add(c)}
  return{R,joues:veut.filter(id=>pris.has(id)).length}}
const sac=t=>String(t).normalize('NFC');
/** l'histoire qui colle le mieux à l'idée ; proche = false quand rien ne correspond */
export function trouver(idee,{acteurs=[],genre:g,troupe={},vues=[]}={}){const t=sac(idee||'').trim(),n=IDEES.indexOf(t);if(n>=0&&HISTOIRES[n])return{i:n,proche:true};
  const L=HISTOIRES.map((H,i)=>{const m=t?new Set([...t.matchAll(new RegExp(H.mots.source,'gi'))].map(x=>x[0].toLowerCase())):new Set();const mots=[...m].reduce((s,x)=>s+1+Math.min(1,x.length/12),0),D=distribuer(H,acteurs,troupe);return{i,mots,s:mots*3+(H.genre===g?1:0)+D.joues*.8-(vues.includes(i)?2.2+vues.indexOf(i)*.02:0)+Math.random()*.7}});
  const b=L.filter(x=>x.mots);const v=(b.length?b:L).sort((a,b)=>b.s-a.s)[0];return{i:v.i,proche:!!b.length||!t}}
export function ecrire(H,R,duree='moyen',troupe={}){const max={court:0,moyen:1,long:2}[duree]??1,F=id=>fiche({troupe},id),qui=k=>R[k]||k;
  const dire=t=>t.replace(/\[\[(.+?)\]\]/g,(_,x)=>{const L=x.split('|');return L[Math.random()*L.length|0]}).replace(/\{([A-D])(-?)(?::([^|}]*)\|([^}]*))?\}/g,(_,k,n,m,f)=>{const P=F(R[k]);return m!==undefined?(genre(P)==='f'?f:m):n?nu(P.nom):court(P.nom)});
  const S=[];for(let l of H.texte.trim().split('\n')){l=l.trim();if(!l)continue;
    if(l[0]==='#'){const n=l.match(/^#(\**)/)[1].length,[tete,gens='',opt='']=l.slice(1+n).split('|').map(x=>x.trim()),[decor,moment,camera]=tete.split(' ');
      const s={n,decor,moment,camera,persos:gens.split(',').map(g=>{const[q,humeur,...o]=g.trim().split(/\s+/),p={id:qui(q),humeur,geste:o[0]&&o[0][0]!=='>'?o.shift():'repos'};for(const x of o){if(x==='>')p.entree='marche';else if(x==='>>')p.entree='court';else p.objet=x}if(p.objet&&F(p.id).bete)delete p.objet;return p}),repliques:[]};
      for(const x of opt.split(';').filter(Boolean)){const[k,...v]=x.split('=');const w=dire(v.join('=').trim());s[k.trim()]=k.trim()==='effets'?[w]:k.trim()==='onomatopee'?{texte:w,quand:'milieu'}:w}S.push(s)}
    else{const m=l.match(/^(\S+) (\S+) (\S+)((?: [a-zé]+)*) : (.*?)(?: > ([A-D]) (\S+) (\S+))?$/);if(!m)throw Error('ligne illisible : '+l);const r={qui:qui(m[1]),humeur:m[2],geste:m[3],texte:dire(m[5])};for(const x of m[4].trim().split(' ').filter(Boolean)){if(x==='crie'||x==='chuchote')r.ton=x;else if(x==='gros')r.plan='gros';else r.objet=x}if(r.objet&&TROUPE[r.qui]?.bete)delete r.objet;if(m[6])r.reactions={[qui(m[6])]:{humeur:m[7],geste:m[8]}};S.at(-1).repliques.push(r)}}
  return{titre:dire(H.titre),musique:H.musique,finTexte:dire(H.fin),genre:H.genre,scenes:S.filter(s=>s.n<=max).map(({n,...s})=>s)}}
/** un épisode complet, prêt à jouer */
export function inventer({idee,acteurs=[],duree='moyen',genre:g='comedie',troupe={}}={}){const vues=stock.petit.lire('histoires',[]),T=trouver(idee,{acteurs,genre:g,troupe,vues}),H=HISTOIRES[T.i],{R}=distribuer(H,acteurs,troupe);
  stock.petit.ecrire('histoires',[T.i,...vues.filter(x=>x!==T.i)].slice(0,18));const e=ecrire(H,R,duree,troupe),ep=reparer(e,{troupe});ep.genre=e.genre;return{ep,proche:T.proche}}
