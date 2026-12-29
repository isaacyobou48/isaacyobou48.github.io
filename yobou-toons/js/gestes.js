// Les gestes : chaque geste est une fonction du temps qui renvoie une pose. Repère de l'acteur (dm) : x vers l'extérieur du bras, y haut, z devant.
const S=Math.sin,C=Math.cos,PI=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),dou=x=>{x=cl(x);return x*x*(3-2*x)},pic=(t,T,d)=>{const u=((t%T)+T)%T/d;return u<1?S(u*PI):0};
const PEND={main:[.30,-5.15,.62],coude:[.55,-.1,-.85],doigts:[-.05,-1,.22],paume:[-1,-.05,.25]};
const DEBOUT={jambe_l:{pied:[-.98,0,.25],tourne:16},jambe_r:{pied:[-.98,0,-.15],tourne:18},bassin:[0,-.05,0]};
const APPUI={jambe_l:{pied:[-1.25,0,0],tourne:10},jambe_r:{pied:[-.55,0,.75],tourne:34,genou:[.35,0,1]},bassin:[.34,-.10,0],hanche:[0,0,-3.5],buste:[0,0,4]};
const FENTE={jambe_l:{pied:[-1.0,0,1.9],tourne:8},jambe_r:{pied:[-.75,0,-1.5],tourne:40,pointe:0},bassin:[.05,-.42,.35]};
const pend=(k={})=>({...PEND,...k});
const p=(...o)=>Object.assign({},...o);
const HANCHE={main:[.10,-3.42,.30],coude:[1,-.15,-.55],doigts:[-.30,-.66,.62],paume:[-1,.25,-.25]};
const deux=o=>({bras_l:o,bras_r:o});
/** t : temps du geste (s) ; v : force de la voix 0..1 ; g : grain de hasard propre au personnage */
export const POSES={
 repos:(t)=>p(APPUI,deux(PEND),{tete:[0,0,2]}),
 debout:()=>p(DEBOUT,deux(PEND)),
 hanches:()=>p(DEBOUT,{jambe_l:{pied:[-.45,0,.2],tourne:22},jambe_r:{pied:[-.45,0,-.1],tourne:24}},deux(HANCHE),{main_l:'plat',main_r:'plat',buste:[-2,0,0],tete:[0,0,-4]}),
 croises:()=>p(APPUI,{bras_l:{main:[-2.95,-1.95,1.62],coude:[.7,-1,.15],doigts:[-.95,.28,-.12],paume:[0,-.1,-1]},bras_r:{main:[-2.55,-2.25,1.15],coude:[.7,-1,.15],doigts:[-.98,.1,.05],paume:[0,-.1,-1]},main_l:'plat',main_r:'plat',buste:[-3,0,2],tete:[2,0,3]}),
 pointe:t=>p(APPUI,{bras_r:{main:[-.55,-.35,5.05],coude:[.7,-.8,-.1],doigts:[-.08,.03,1],paume:[-.35,-1,0]},main_r:'pointe',bras_l:HANCHE,main_l:'plat',buste:[3,14,0],tete:[0,-8,0]}),
 pointe_bas:()=>p(APPUI,{bras_r:{main:[.05,-3.35,3.5],coude:[.8,-.4,-.4],doigts:[-.05,-.72,.7],paume:[-.5,-.7,-.5]},main_r:'pointe',bras_l:HANCHE,main_l:'plat',buste:[9,8,0],tete:[12,-4,0]}),
 accuse:t=>p(FENTE,{bras_r:{main:[-.6,.12+.10*S(t*17),5.15],coude:[.8,-.7,-.1],doigts:[-.08,.06,1],paume:[-.35,-1,0]},main_r:'pointe',bras_l:{main:[.75,-3.6,-1.5],coude:[.7,.2,-1],doigts:[.1,-.8,-.4]},main_l:'poing',buste:[13,16,0],tete:[-9,-12,0],avance:[0,8]}),
 leve:t=>p(DEBOUT,{bras_l:{main:[1.45,4.45+.18*S(t*8),.55],coude:[1,-.1,-.2],doigts:[.25,1,.05],paume:[-.25,.1,1]},bras_r:{main:[1.45,4.45-.18*S(t*8),.55],coude:[1,-.1,-.2],doigts:[.25,1,.05],paume:[-.25,.1,1]},main_l:'ouvert',main_r:'ouvert',epaules:[16,16],buste:[-6,0,0],tete:[-10,0,0]}),
 victoire:t=>{const b=.35*Math.abs(S(t*7));return p(DEBOUT,{bassin:[0,-.35+b,0],bras_r:{main:[.45,3.4+b,1.1],coude:[1,-.2,.4],doigts:[-.3,1,.1],paume:[-.6,0,-1]},bras_l:{main:[-.2,-1.5+b*.6,2.0],coude:[1,-.8,0],doigts:[-.6,.75,.2],paume:[-.2,.2,-1]},main_l:'poing',main_r:'poing',epaules:[4,12],buste:[-6,8,0],tete:[-12,-4,0]})},
 panique:t=>{const s=S(t*15);return p(DEBOUT,{bras_l:{main:[1.45,.42,-.02],org:'tete',rep:'tete',coude:[1,-.05,.25],doigts:[-.62,.80,.0],paume:[-.8,-.5,0]},bras_r:{main:[1.45,.42,-.02],org:'tete',rep:'tete',coude:[1,-.05,.25],doigts:[-.62,.80,.0],paume:[-.8,-.5,0]},main_l:'griffe',main_r:'griffe',epaules:[10,10],buste:[5,s*5,0],tete:[4,s*6,0],bassin:[s*.12,-.25,0],jambe_l:{pied:[-.7,0,.1],tourne:4},jambe_r:{pied:[-.7,0,.1],tourne:4}})},
 joues:t=>p(DEBOUT,{bras_l:{main:[.98,-1.62,.92],org:'tete',rep:'tete',coude:[1,-.9,.2],doigts:[.10,1,-.22],paume:[-.9,.1,-.35]},bras_r:{main:[.98,-1.62,.92],org:'tete',rep:'tete',coude:[1,-.9,.2],doigts:[.10,1,-.22],paume:[-.9,.1,-.35]},main_l:'plat',main_r:'plat',buste:[4,0,0],tete:[0,0,3*S(t*6)]}),
 ventre:t=>{const r=Math.abs(S(t*9));return p(DEBOUT,{bras_l:{main:[-1.55,-3.15,1.75],coude:[1,-.3,-.2],doigts:[-1,-.1,.1],paume:[0,0,-1]},bras_r:{main:[-1.75,-3.75,1.75],coude:[1,-.3,-.2],doigts:[-1,.05,.1],paume:[0,0,-1]},main_l:'plat',main_r:'plat',buste:[16+4*r,0,0],tete:[-4-8*r,0,4],bassin:[0,-.12,0],epaules:[5+3*r,5+3*r]})},
 supplie:t=>p(DEBOUT,{bras_l:{main:[-1.80,-1.75+.12*S(t*9),2.65],coude:[1,-.8,-.1],doigts:[-.02,1,.22],paume:[-1,0,0]},bras_r:{main:[-1.80,-1.75+.12*S(t*9),2.65],coude:[1,-.8,-.1],doigts:[-.02,1,.22],paume:[-1,0,0]},main_l:'plat',main_r:'plat',buste:[12,0,0],tete:[-8,0,6],jambe_l:{pied:[-1.2,0,.2],genou:[-.1,0,1]},jambe_r:{pied:[-1.2,0,-.1],genou:[-.1,0,1]},bassin:[0,-.55,-.1]}),
 appel:t=>p(APPUI,{bras_r:{main:[1.32,-.92,.76],org:'tete',rep:'tete',coude:[1,-.9,.25],doigts:[-.10,1,-.42],paume:[-1,.0,-.22]},main_r:'tel',bras_l:{main:[-.3+.25*S(t*2.3),-2.7+.2*S(t*3.1),2.5],coude:[.8,-.8,-.3],doigts:[-.1,.25,1],paume:[-.3,1,0]},main_l:'ouvert',tete:[2,0,-7]}),
 telephone:t=>p(APPUI,{bras_r:{main:[-.95,-2.15,2.35],coude:[.8,-1,-.2],doigts:[-.35,.55,.75],paume:[-.25,.75,-.6]},main_r:'prise',bras_l:{main:[-1.35,-2.45+.08*Math.abs(S(t*6)),2.25],coude:[.8,-1,-.2],doigts:[-.45,.5,.7],paume:[-.3,.2,-.9]},main_l:'pointe',buste:[5,0,0],tete:[19,-3,0]}),
 frappe:t=>{const k=pic(t,.62,.30);return p(FENTE,{bras_r:{main:[-.3+.25*k,1.1-2.2*k,1.6+2.2*k],coude:[1,.1,-.4],doigts:[-.25,.6-.9*k,.6],paume:[-.6,-.4,-.6]},main_r:'poing',bras_l:{main:[-.7,-1.9,2.7],coude:[1,-.7,0],doigts:[-.6,.2,.75],paume:[-.1,1,-.1]},main_l:'ouvert',buste:[8+8*k,12-14*k,0],tete:[-6,-6,0]})},
 remue:t=>{const a=t*4.4;return p(DEBOUT,{bras_r:{main:[-1.25+.42*C(a),-2.35+.05*S(a),2.75+.42*S(a)],coude:[1,-.2,-.4],doigts:[-.35,-.45,.8],paume:[-.7,-.4,-.5]},main_r:'prise',bras_l:HANCHE,main_l:'plat',buste:[9,0,0],tete:[13,0,0]})},
 couvercle:t=>p(DEBOUT,{bras_r:{main:[-.2,-.6,3.3],coude:[1,-.3,-.2],doigts:[-.5,-.1,.85],paume:[-.1,-1,0]},main_r:'prise',bras_l:{main:[-1.0,-2.0,2.9],coude:[1,-.6,-.2],doigts:[-.1,.3,1],paume:[-.4,.9,-.2]},main_l:'ouvert',buste:[10,0,0],tete:[10,0,0]}),
 tient:()=>p(APPUI,{bras_l:{main:[-1.0,-2.55,2.55],coude:[.9,-.6,-.6],doigts:[-.45,.1,1],paume:[-.45,1,-.1]},bras_r:{main:[-1.0,-2.55,2.55],coude:[.9,-.6,-.6],doigts:[-.45,.1,1],paume:[-.45,1,-.1]},main_l:'ouvert',main_r:'ouvert'}),
 mange:t=>{const k=dou(pic(t,1.25,.95));return p(APPUI,{bras_r:{main:[-.95-.35*k,-2.5+2.05*k,2.75-.55*k],coude:[1,-.6,-.1],doigts:[-.35-.2*k,-.45+1*k,.75-.95*k],paume:[-.5,-.35,-.75]},main_r:'pince',bras_l:{main:[-1.05,-2.75,2.5],coude:[.9,-.6,-.5],doigts:[-.45,.05,1],paume:[-.3,1,0]},main_l:'ouvert',buste:[6,0,0],tete:[8-6*k,0,0]})},
 epaules:t=>p(DEBOUT,{bras_l:{main:[.85,-2.35,2.35],coude:[.45,-1,-.5],doigts:[.62,.22,.75],paume:[-.1,1,.2]},bras_r:{main:[.85,-2.35,2.35],coude:[.45,-1,-.5],doigts:[.62,.22,.75],paume:[-.1,1,.2]},main_l:'ouvert',main_r:'ouvert',epaules:[13,13],tete:[4,0,11],buste:[-2,0,0]}),
 explique:t=>{const a=.22*S(t*5.2),b=.22*S(t*4.1+1);return p(APPUI,{bras_l:{main:[-.15+a,-2.35+b,2.75],coude:[.7,-1,-.4],doigts:[.05,.25,1],paume:[-.75,.7,.1]},bras_r:{main:[-.15-b,-2.35+a,2.75],coude:[.7,-1,-.4],doigts:[.05,.25,1],paume:[-.75,.7,.1]},main_l:'ouvert',main_r:'ouvert',buste:[4,3*S(t*2),0]})},
 facepalm:()=>p(APPUI,{bras_r:{main:[.34,-.95,1.82],org:'tete',rep:'tete',coude:[.7,-1,.25],doigts:[-.22,1,-.30],paume:[-.15,-.2,-1]},main_r:'plat',bras_l:{main:[-1.7,-2.9,1.35],coude:[.9,-.5,-.3],doigts:[-1,.1,.1],paume:[0,.2,-1]},main_l:'plat',buste:[9,0,0],tete:[17,0,-5]}),
 pense:t=>p(APPUI,{bras_r:{main:[.18,-2.02,1.48],org:'tete',rep:'tete',coude:[.55,-1,.25],doigts:[-.28,.95,-.15],paume:[-.35,.15,-.95]},main_r:'pince',bras_l:{main:[-1.95,-2.75,1.75],coude:[.8,-.6,-.2],doigts:[-1,.12,-.05],paume:[0,.5,-.9]},main_l:'plat',tete:[-4,10,-5],buste:[2,0,0]}),
 salue:t=>p(APPUI,{bras_r:{main:[1.15+.25*S(t*11),2.05,1.35],coude:[1,-.7,-.3],doigts:[.38*S(t*11),1,.05],paume:[-.1,.05,1]},main_r:'ouvert',bras_l:PEND,epaules:[0,8],tete:[-3,0,-5]}),
 stop:()=>p(FENTE,{bras_r:{main:[-.45,-.30,4.35],coude:[.9,-.6,-.2],doigts:[-.02,1,-.08],paume:[0,.08,1]},main_r:'plat',bras_l:{main:[-.55,-1.7,3.35],coude:[.9,-.6,-.2],doigts:[.1,1,.05],paume:[0,.08,1]},main_l:'plat',buste:[-3,8,0],tete:[-2,-6,0]}),
 danse:t=>{const a=t*6.6,s=S(a),c=C(a);return{jambe_l:{pied:[-.55,Math.max(0,s)*.9,.3],tourne:18},jambe_r:{pied:[-.55,Math.max(0,-s)*.9,.1],tourne:18},bassin:[s*.42,-.38+.18*C(2*a),0],hanche:[0,8*s,-6*s],buste:[4,-14*s,7*s],tete:[-4,6*s,-5*s],bras_l:{main:[.35+.3*s,-2.1+1.5*s,2.5],coude:[1,-.4,-.4],doigts:[-.3,.8*s+.2,.8],paume:[-.6,-.6,.2]},bras_r:{main:[.35-.3*s,-2.1-1.5*s,2.5],coude:[1,-.4,-.4],doigts:[-.3,-.8*s+.2,.8],paume:[-.6,-.6,.2]},main_l:'poing',main_r:'poing',epaules:[6+5*s,6-5*s]}},
 pouce:t=>p(APPUI,{bras_r:{main:[-.55,-1.55,3.45],coude:[.8,-1,-.2],doigts:[-.62,.12,.78],paume:[-.78,.1,-.6]},main_r:'pouce',bras_l:HANCHE,main_l:'plat',buste:[-2,6,0],tete:[-2,-4,-6]}),
 cours:t=>marche(t,1),
 marche:t=>marche(t,0),
 porte:()=>p(DEBOUT,{bras_l:{main:[-.55,-1.95,2.45],coude:[1,-.7,-.4],doigts:[-.55,.35,.85],paume:[-.7,.75,0]},bras_r:{main:[-.55,-1.95,2.45],coude:[1,-.7,-.4],doigts:[-.55,.35,.85],paume:[-.7,.75,0]},main_l:'prise',main_r:'prise',buste:[-7,0,0],tete:[2,0,0]}),
 chuchote:t=>p(APPUI,{bras_r:{main:[.42,-1.55,1.95],org:'tete',rep:'tete',coude:[.8,-1,.2],doigts:[-.1,1,.12],paume:[-1,.1,.1]},main_r:'plat',bras_l:PEND,buste:[12,-14,0],tete:[2,-16,-8]}),
 poing:t=>p(APPUI,{bras_l:{main:[.55,-4.55,1.15],coude:[.9,.1,-.7],doigts:[-.05,-.9,.4],paume:[-1,0,.1]},bras_r:{main:[.55,-4.55,1.15],coude:[.9,.1,-.7],doigts:[-.05,-.9,.4],paume:[-1,0,.1]},main_l:'poing',main_r:'poing',epaules:[7+2*S(t*13),7+2*S(t*13)],buste:[9,0,0],tete:[-5,0,0]}),
 recule:t=>p(DEBOUT,{bras_l:{main:[-.35,-1.45,2.75],coude:[1,-.7,-.2],doigts:[.12,1,.1],paume:[0,.05,1]},bras_r:{main:[-.35,-1.45,2.75],coude:[1,-.7,-.2],doigts:[.12,1,.1],paume:[0,.05,1]},main_l:'ouvert',main_r:'ouvert',epaules:[11,11],buste:[-10,0,0],tete:[7,0,2*S(t*21)],bassin:[0,-.3,-.45],jambe_l:{pied:[-1.05,0,.9],genou:[-.2,0,1]},jambe_r:{pied:[-1.05,0,-.7],genou:[-.2,0,1],tourne:20}}),
 assis:t=>p({bassin:[0,-4.35,-.2],jambe_l:{pied:[-.95,0,3.6],genou:[.22,1,.6],tourne:12},jambe_r:{pied:[-.95,0,3.3],genou:[.22,1,.6],tourne:12},bras_l:{main:[-.35,-3.75,3.2],coude:[.9,-.2,-.5],doigts:[-.2,-.15,1],paume:[-.1,-1,0]},bras_r:{main:[-.35,-3.75,3.0],coude:[.9,-.2,-.5],doigts:[-.2,-.15,1],paume:[-.1,-1,0]},buste:[4,0,0],main_l:'plat',main_r:'plat'}),
 pleure_yeux:t=>p(DEBOUT,{bras_r:{main:[.62,-.42,1.55],org:'tete',rep:'tete',coude:[.9,-.9,.2],doigts:[-.62,.75,-.25],paume:[-.3,-.1,-1]},main_r:'poing',bras_l:{main:[-1.7,-2.9,1.45],coude:[.9,-.5,-.3],doigts:[-1,.1,.1],paume:[0,.2,-1]},main_l:'plat',epaules:[8+3*S(t*10),8+3*S(t*10)],buste:[13+2*S(t*10),0,0],tete:[16,0,4]}),
 compte:t=>p(APPUI,{bras_r:{main:[-.85,-1.95,2.55],coude:[.85,-1,-.2],doigts:[-.45,.55,.7],paume:[-.30,.55,-.75]},main_r:'prise',bras_l:{main:[-1.0,-1.75+.10*S(t*9),2.70],coude:[.85,-1,-.2],doigts:[-.75,.35,.55],paume:[-.2,-.5,-.85]},main_l:'pince',buste:[4,0,0],tete:[15,-3,0]}),
 balaie:t=>{const a=S(t*4.6);return p(FENTE,{bras_r:{main:[-.55+.35*a,-1.35,2.55],coude:[1,-.3,-.3],doigts:[-.6,-.35,.7],paume:[-.6,.1,-.75]},main_r:'poing',bras_l:{main:[-.95-.35*a,-2.75,2.65],coude:[1,-.2,-.4],doigts:[-.75,-.2,.6],paume:[-.4,.3,-.8]},main_l:'poing',buste:[14,8*a,0],tete:[8,-4*a,0]})},
 lit:t=>p(APPUI,{bras_l:{main:[-.65,-1.95,2.85],coude:[.9,-1,-.2],doigts:[-.35,.70,.55],paume:[-.25,.35,-.90]},main_l:'prise',bras_r:{main:[-.65,-1.95,2.85],coude:[.9,-1,-.2],doigts:[-.35,.70,.55],paume:[-.25,.35,-.90]},main_r:'prise',tete:[13,0,0]}),
 porte1:()=>p(APPUI,{bras_r:{main:[.55,-3.55,1.35],coude:[.9,.1,-.7],doigts:[-.25,-.45,.85],paume:[-1,-.05,-.25]},main_r:'griffe',bras_l:PEND}),
 micro:t=>p(APPUI,{bras_r:{main:[.12,-1.75,1.95],org:'tete',rep:'tete',coude:[.9,-1,.1],doigts:[-.55,.45,-.6],paume:[-.65,.1,-.75]},main_r:'poing',bras_l:{main:[.1+.3*S(t*3.3),-1.9+.5*S(t*2.4),2.7],coude:[.8,-.9,-.3],doigts:[.1,.35,1],paume:[-.2,1,.1]},main_l:'ouvert',buste:[-2,6*S(t*1.9),0]}),
 tient1:()=>p(APPUI,{bras_l:{main:[-.45,-2.35,2.65],coude:[.9,-.8,-.4],doigts:[-.35,.05,1],paume:[-.05,1,-.05]},main_l:'ouvert',bras_r:PEND}),
 montre:t=>p(APPUI,{bras_r:{main:[.95,-1.30,3.05],coude:[.9,-.9,-.2],doigts:[-.10,.94,.32],paume:[-.30,-.32,.90]},main_r:'prise',bras_l:HANCHE,main_l:'plat',buste:[2,6,0],tete:[0,-4,0]}),
 menace:t=>{const k=pic(t,1.1,.5);return p(FENTE,{bras_r:{main:[.55,2.1-1.7*k,.55+3.0*k],coude:[1,-.1,-.35],doigts:[-.15,.75-1.2*k,.65],paume:[-.85,-.35,-.2]},main_r:'poing',bras_l:HANCHE,main_l:'plat',buste:[4+10*k,10-10*k,0],tete:[-4,-6,0]})},
 boit:t=>{const k=dou(pic(t,2.6,1.7)*1.3);return p(APPUI,{bras_r:{main:[-.45+.35*k,-2.05+2.15*k,2.75-.85*k],coude:[.9,-1,-.1],doigts:[-.62,.18+.25*k,.72-.5*k],paume:[-.72,-.05,-.68]},main_r:'prise',bras_l:PEND,tete:[2-10*k,0,0]})},
 trinque:t=>p(APPUI,{bras_r:{main:[.30,.55+.10*S(t*5),3.15],coude:[1,-.75,-.1],doigts:[-.62,.10,.78],paume:[-.78,.02,-.62]},main_r:'prise',bras_l:HANCHE,main_l:'plat',epaules:[0,5],buste:[-4,6,0],tete:[-7,-4,0]}),
 tend:t=>p(APPUI,{bras_r:{main:[-.30,-1.10,4.35],coude:[.9,-.6,-.2],doigts:[-.10,-.12,1],paume:[-.12,-1,-.10]},main_r:'poing',bras_l:{main:[-.2,-2.7,2.3],coude:[.8,-.8,-.4],doigts:[-.1,.2,1],paume:[-.3,1,0]},main_l:'ouvert',buste:[5,8,0],tete:[1,-4,0]}),
 lunettes:()=>p(APPUI,{bras_r:{main:[1.02,-.62,1.28],org:'tete',rep:'tete',coude:[1,-.9,.1],doigts:[-.72,.68,-.05],paume:[-.45,-.35,-.8]},main_r:'pince',bras_l:HANCHE,main_l:'plat',tete:[4,0,0]})
};
/** cycle de marche ou de course sur place (l'avance est donnée par la scène) */
export function marche(t,c=0){const f=c?17.2:7.6,a=t*f/2*1,s=S(a),k=C(a),L=c?3.1:1.75,H=c?2.6:.75;const jb=(s,k)=>({pied:[-1.15,Math.max(0,k)*H,s*L+(c?.2:0)],tourne:6,pointe:k>0?(c?38:18)*k:(s>0?-12*s:14*-s),genou:[.05,0,1]});
 const br=(s)=>c?{main:[-.35,-1.55-.55*-s,1.5+1.9*s],coude:[.6,-.6,-1],doigts:[-.25,.55,.8],paume:[-1,0,0]}:{main:[.25,-4.95+.35*Math.abs(s),.55+1.6*s],coude:[.5,-.1,-.9],doigts:[-.05,-.95,.25+.2*s],paume:[-1,0,.15]};
 return{jambe_l:jb(s,k),jambe_r:jb(-s,-k),bassin:[0,(c?-.45:-.18)+(c?.4:.14)*Math.abs(k),0],hanche:[c?8:2,-7*s,0],buste:[c?12:3,11*s,0],tete:[c?-10:-1,-3*s,0],bras_l:br(-s),bras_r:br(s),main_l:c?'poing':'repos',main_r:c?'poing':'repos'}}
// ---- mimiques
const M=(o)=>o,LR=(n,v)=>({[n+'Left']:v,[n+'Right']:v}),J=(...o)=>Object.assign({},...o);
export const MIMES={
 neutre:J(LR('mouthSmile',.14),{browInnerUp:.08}),
 content:J(LR('mouthSmile',.62),LR('cheekSquint',.35),LR('eyeSquint',.12),{browInnerUp:.12},LR('browOuterUp',.18),LR('mouthUpperUp',.10)),
 rire:J(LR('mouthSmile',.90),{jawOpen:.42},LR('cheekSquint',.7),LR('eyeBlink',.58),{browInnerUp:.25},LR('browOuterUp',.3),LR('mouthUpperUp',.34),LR('mouthLowerDown',.18)),
 colere:J(LR('browDown',.92),LR('eyeSquint',.22),LR('noseSneer',.42),LR('mouthFrown',.42),LR('mouthPress',.25),{jawForward:.2}),
 rage:J(LR('browDown',1.08),LR('eyeWide',.45),LR('noseSneer',.9),LR('mouthStretch',.45),LR('mouthUpperUp',.55),LR('mouthLowerDown',.5),{jawOpen:.22},LR('mouthFrown',.3)),
 soupcon:J({browDownLeft:.75,browOuterUpRight:.62,browInnerUp:.05},LR('eyeSquint',.62),LR('eyeBlink',.18),LR('mouthPress',.35),{mouthLeft:.32}),
 peur:J(LR('eyeWide',.75),{browInnerUp:.95},LR('mouthStretch',.62),{jawOpen:.12},LR('mouthFrown',.32),LR('mouthLowerDown',.22)),
 panique:J(LR('eyeWide',.95),{browInnerUp:1.05,jawOpen:.42},LR('mouthStretch',.55),LR('mouthLowerDown',.35),LR('mouthUpperUp',.2)),
 choc:J(LR('eyeWide',1.0),{browInnerUp:.75,jawOpen:.62,mouthFunnel:.2},LR('browOuterUp',.9)),
 triste:J({browInnerUp:.92},LR('mouthFrown',.72),LR('eyeBlink',.24),{mouthRollLower:.12},LR('browDown',.12)),
 pleure:J({browInnerUp:1.05,jawOpen:.2},LR('eyeBlink',.62),LR('mouthFrown',.85),LR('mouthStretch',.45),LR('mouthLowerDown',.35),LR('cheekSquint',.45),LR('noseSneer',.25)),
 gene:J({browInnerUp:.62,mouthSmileLeft:.46,mouthSmileRight:.22},LR('mouthPress',.45),LR('eyeBlink',.14),LR('mouthStretch',.22)),
 malin:J({mouthSmileLeft:.86,mouthSmileRight:.22,browOuterUpLeft:.68,browDownRight:.48,cheekSquintLeft:.35},LR('eyeSquint',.42)),
 blase:J(LR('eyeBlink',.42),LR('mouthFrown',.22),{browInnerUp:.05,mouthRight:.14},LR('mouthPress',.2)),
 fier:J(LR('mouthSmile',.48),LR('eyeBlink',.26),LR('browOuterUp',.45),LR('mouthPress',.25),{browInnerUp:.1}),
 amour:J(LR('mouthSmile',.62),{browInnerUp:.5},LR('eyeBlink',.18),LR('cheekSquint',.35),LR('browOuterUp',.25)),
 fatigue:J(LR('eyeBlink',.55),{browInnerUp:.35,jawOpen:.05},LR('mouthFrown',.28)),
 degout:J(LR('noseSneer',.95),LR('mouthUpperUp',.42),LR('browDown',.62),LR('eyeSquint',.45),LR('mouthFrown',.45),{mouthLeft:.1}),
 dort:J(LR('eyeBlink',1),{browInnerUp:.15,jawOpen:.08}),
 reflechit:J({browDownLeft:.3,browOuterUpRight:.4,mouthPucker:.22,mouthRight:.25},LR('eyeSquint',.2)),
 serieux:J(LR('browDown',.42),LR('mouthPress',.3),LR('eyeSquint',.12))
};
const BOUCHE=/^(jaw|mouth)/;
/** visage complet : humeur (force), paupières (0..1), parole {a: ouverture, o: rondeur, e: étirement, m: lèvres fermées} */
export function mimique(humeur,{force=1.2,cligne=0,parle=null,de=null,k=1}={}){const v={},A=MIMES[humeur]||MIMES.neutre,B=de&&k<1?MIMES[de]||MIMES.neutre:null;
 for(const n in A)v[n]=Math.min(1.25,A[n]*force*(B?k:1));if(B)for(const n in B)v[n]=(v[n]||0)+B[n]*force*(1-k);
 if(parle){const f=Math.min(1,(parle.a+parle.o+parle.e+parle.m)*1.4),j=v.jawOpen||0;for(const n in v)if(BOUCHE.test(n)&&!/Smile|Frown/.test(n))v[n]*=1-.75*f;else if(/Smile|Frown/.test(n))v[n]*=1-.35*f;
  v.jawOpen=Math.max(j*(1-f*.6),0)+parle.a*.62+parle.e*.16+parle.o*.22;v.mouthFunnel=(v.mouthFunnel||0)+parle.o*.55;v.mouthPucker=(v.mouthPucker||0)+parle.o*.42;for(const c of['Left','Right']){v['mouthStretch'+c]=(v['mouthStretch'+c]||0)+parle.e*.28;v['mouthUpperUp'+c]=(v['mouthUpperUp'+c]||0)+parle.a*.16+parle.e*.2;v['mouthLowerDown'+c]=(v['mouthLowerDown'+c]||0)+parle.a*.34+parle.e*.34;v['mouthPress'+c]=(v['mouthPress'+c]||0)+parle.m*.3}v.mouthClose=(v.mouthClose||0)+parle.m*.05}
 if(cligne)for(const c of['Left','Right'])v['eyeBlink'+c]=Math.max(v['eyeBlink'+c]||0,cligne);for(const c of['Left','Right']){const n='eyeWide'+c;if(v[n]&&v['eyeBlink'+c])v[n]*=1-Math.min(1,v['eyeBlink'+c])}return v}
