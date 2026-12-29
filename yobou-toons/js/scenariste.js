// Le scénariste : Claude écrit l'épisode ; on vérifie et on répare tout ce qui sort du vocabulaire du moteur.
import{TROUPE}from'./fiches.js';import{MIMES,POSES,fiche}from'./film.js';import{DECORS}from'./decors.js';import{OBJETS,TENUE}from'./objets3d.js';import{BRUITS,MUSIQUES}from'./son.js';import{EXEMPLES}from'./exemples.js';import{TENUES}from'./tenues.js';import{socle}from'./garderobe.js';
export const NOMS_DECOR=Object.fromEntries(Object.entries(DECORS).map(([k,d])=>[k,d.nom]));
export const NOMS_HUMEUR={neutre:'Calme',content:'Content',rire:'Rigole',colere:'En colère',rage:'Rage',soupcon:'Soupçon',peur:'Peur',panique:'Panique',choc:'Choc',triste:'Triste',pleure:'Pleure',gene:'Gêné',malin:'Malin',blase:'Blasé',fier:'Fier',amour:'Amoureux',fatigue:'Fatigué',degout:'Dégoûté',dort:'Yeux fermés',reflechit:'Réfléchit',serieux:'Sérieux'};
export const NOMS_GESTE={repos:'Debout',explique:'Explique',hanches:'Mains aux hanches',croises:'Bras croisés',pointe:'Montre du doigt',pointe_bas:'Montre en bas',accuse:'Accuse',poing:'Serre les poings',leve:'Bras en l’air',victoire:'Victoire',panique:'Mains sur la tête',joues:'Mains aux joues',recule:'Recule',stop:'Dit stop',supplie:'Supplie',facepalm:'Main sur le visage',pleure_yeux:'Essuie ses larmes',ventre:'Plié de rire',epaules:'Hausse les épaules',pense:'Réfléchit',chuchote:'Chuchote',salue:'Salue',pouce:'Pouce levé',frappe:'Tape dans sa main',menace:'Menace',appel:'Au téléphone',telephone:'Regarde son téléphone',compte:'Compte l’argent',montre:'Montre un objet',tient:'Tend un objet',lit:'Lit',boit:'Boit',mange:'Mange',remue:'Remue la sauce',couvercle:'Lève le couvercle',balaie:'Balaie',micro:'Parle au micro',danse:'Danse',assis:'Assis'};
/** les bêtes ont leurs propres mots pour les mêmes gestes */
export const GESTES_BETE={repos:'Debout',explique:'Parle',hanches:'Fier',salue:'Donne la patte',leve:'Se dresse',danse:'Danse debout',accuse:'Attaque',recule:'Recule',panique:'Panique',epaules:'Penche la tête',pleure_yeux:'Tête basse',chuchote:'Chuchote',ventre:'Plié de rire',mange:'Mange'};
export const gestesDe=P=>P?.bete?GESTES_BETE:NOMS_GESTE,nomGeste=(P,g)=>gestesDe(P)[g]||NOMS_GESTE[g]||'Debout';
export const NOMS_TENU={telephone:'Téléphone',billets:'Billets',verre:'Verre',louche:'Louche',couvercle:'Couvercle',cuisse:'Cuisse de poulet',assiette:'Assiette',sac:'Sac',cahier:'Cahier',journal:'Journal',enveloppe:'Enveloppe',cle:'Clé',micro:'Micro',ballon:'Ballon',balai:'Balai',fouet:'Bâton'};
export const CAMERAS={zoom:'Avance',recul:'Recule',travelling:'Glisse',choc:'Coup de zoom',tremble:'Tremble',fixe:'Fixe'},MOMENTS={jour:'Jour',soir:'Coucher de soleil',nuit:'Nuit'},ACTIONS={'':'Dialogue',poursuite:'Poursuite',danse:'Danse'},PLANS={auto:'Automatique',large:'Large',moyen:'Moyen',gros:'Visage',epaule:'Par l’épaule'};
export const EFFETS={pluie:'Pluie',confettis:'Confettis',vitesse:'Vitesse',concentre:'Focus',flash:'Flash'},ENTREES={'':'Déjà là',marche:'Marche',court:'Court'};
export const DUREES={court:{nom:'20 s',mots:'40 à 50',scenes:'3'},moyen:{nom:'40 s',mots:'80 à 100',scenes:'4 à 6'},long:{nom:'1 min',mots:'140 à 165',scenes:'6 à 8'}};
export const GENRES={comedie:'Comédie',drame:'Drame',suspense:'Suspense',romance:'Romance'};
export const IDEES=['Le mouton Baaba découvre que la fête, c’est demain. Il prépare sa fuite avec Tigre le chien.','Biquette la chèvre a mangé l’argent de Monsieur Koné, et il veut le récupérer.','Grâce filme tout pour ses abonnés, et découvre le secret de Kader sur sa vidéo.','Minou le chat est accusé d’avoir volé le poisson. Il prend Junior comme avocat.','Fatim et Prisca découvrent qu’elles attendent le même homme au maquis.','Petit Yao répète devant tout le monde ce que Tantie Rosalie a dit hier.','Colonel le coq réveille le quartier à trois heures du matin. Tantie Affoué sort la marmite.','Princesse pose une question à table, et toute la famille est gênée.','Kpata l’âne fait grève. Zébu le bœuf essaie de le raisonner.','Kader a perdu au jeu l’argent de Monsieur Koné. Il a deux jours pour trouver cinq cent mille francs.','Zito a mangé la viande de la sauce et accuse la voisine.','Dix ans plus tôt, Serge et Kader étaient meilleurs amis. Aujourd’hui, ils se retrouvent au maquis.','Mireille découvre que Kader lui a menti sur sa villa : ce n’est pas la sienne.','Tantie Rosalie raconte un secret « à personne »… et tout le marché est au courant.','Dago l’apprenti trouve un sac plein de billets dans son gbaka.','Tonton Bakary donne un conseil d’amour à Kader, et tout tourne mal.','Awa filme son frère en train de copier à l’école et demande un prix pour se taire.','Monsieur Koné offre une augmentation : cinq francs.','Coupure de courant au salon. Quand la lumière revient, l’enveloppe a disparu.','Zito montre son bulletin : deux sur vingt en calcul.','Kader dit à Mireille qu’il est riche, mais l’addition arrive.','Serge le Costaud tombe amoureux de Tantie Rosalie et n’ose pas le dire.','Tonton Bakary revient au quartier après vingt ans. Quelqu’un l’attend.','Le jour de l’examen, Awa retrouve la seule clé de la salle de classe dans son sac.','Mireille reçoit un appel : « Je sais ce que tu as fait hier soir. »'];
const liste=o=>Object.keys(o).join(', ');
// ---- la demande envoyée à Claude
function regles({duree='moyen',acteurs=[],troupe={},genre='comedie'}){const D=DUREES[duree]||DUREES.moyen,perso=Object.keys(troupe).filter(k=>troupe[k].photo||!TROUPE[k]),P=[...new Set([...Object.keys(TROUPE),...perso])].map(k=>{const f=fiche({troupe},k);return`${k} = ${f.nom}, ${f.role||'personnage de l’utilisateur'}`}).join('\n');
 const TON={comedie:'une comédie de quartier : on rit, et chaque réplique aggrave la situation',drame:'un drame de quartier : trahison, dette, famille, fierté, avec de vraies émotions',suspense:'un suspense : un secret, une menace, une révélation à la dernière scène',romance:'une histoire d’amour de quartier, avec un obstacle et une révélation'}[genre]||'une comédie de quartier';
 return`Tu écris de très courts épisodes de série animée pour TikTok. L'image ressemble à un film d'animation : de vrais plans de cinéma, des gros plans sur les visages, une lumière de coucher de soleil. Tout se passe à Abidjan, en Côte d'Ivoire. Cet épisode est ${TON}. Les personnages sont fixes et le moteur d'animation ne connaît que les mots listés plus bas.

CE QUI ACCROCHE
- Première scène : le problème éclate dès la première réplique. Pas de bonjour, pas de présentation.
- Une seule situation, simple et vraie : l'argent, une dette, un mensonge, la famille, l'amour, l'école, le travail.
- Chaque scène change quelque chose : quelqu'un apprend, ment, menace, avoue ou se trompe.
- Dernière scène : une chute ou une révélation que l'on n'attend pas, qui donne envie de voir la suite. Pas de morale.
- Un retour en arrière marche très bien : une scène avec le bandeau « Quelque temps plus tôt » ou « Yopougon • 10 ans plus tôt ».

COMMENT ILS PARLENT
- Français simple d'Abidjan, à l'oral : phrases courtes, 3 à 14 mots, naturelles. Un « hein », un « là » ou un « dêh » de temps en temps, pas partout.
- Écris les mots comme on les prononce, avec les accents et la ponctuation. Les nombres en toutes lettres. Pas d'emoji, pas d'abréviation, pas de MAJUSCULES dans les répliques.
- Au total ${D.mots} mots prononcés, en ${D.scenes} scènes. Deux ou trois répliques par scène.
- Rien de méchant sur une ethnie, une religion, un pays ou un vrai personnage. Pas de sang, pas d'arme. Pas de marque.

PERSONNAGES (utilise les identifiants à gauche)
${P}
narrateur = voix off, seulement si c'est indispensable
Les animaux parlent comme des gens, avec leur caractère d'animal. Mets-en seulement si l'utilisateur en parle ou les a choisis. Un animal ne tient jamais d'objet et ne change pas de tenue.
${acteurs.length?`L'utilisateur a choisi : ${acteurs.join(', ')}. Utilise-les tous ; tu peux en ajouter un seul si la chute le demande.`:'Choisis 2 à 4 personnages.'}

VOCABULAIRE DU MOTEUR (n'invente aucun autre mot)
decor : ${liste(DECORS)}
moment : jour, soir (coucher de soleil, le plus beau), nuit
humeur : ${liste(MIMES)}
geste : ${liste(NOMS_GESTE)}
objet tenu (dans persos, ou dans une réplique si le personnage le sort à ce moment-là) : ${liste(NOMS_TENU)}
tenue (dans persos, facultatif) : seulement si l'histoire le demande, par exemple un mariage, un match, l'école, le bureau ou un retour en arrière. Mots possibles :
${Object.entries(TENUES).map(([k,L])=>`  ${k} : ${L.slice(1).map(([f])=>f.split('-')[1]).join(', ')}`).join('\n')}
camera : ${liste(CAMERAS)}
plan d'une réplique : auto, large, moyen, gros (visage), epaule
action : null, poursuite (le premier personnage court après le dernier), danse
bruit : null ou ${liste(BRUITS)}
effets : pluie, confettis, vitesse, concentre, flash
entree : null, marche, court
ton : normal, crie, chuchote
musique : malice, suspense, highlife, maquis, triste

MISE EN SCÈNE
- 2 personnages par scène le plus souvent, 1 ou 3 parfois. Donne à chacun une humeur et un geste qui racontent quelque chose, même quand il se tait.
- "reactions" : le visage de l'autre à la fin de la réplique. La caméra coupe dessus, c'est là que naît l'émotion. Mets-en sur une réplique sur deux.
- "bandeau" : petit texte de lieu ou de temps en bas à gauche, sur 1 à 3 scènes. "titre" : gros mot choc de 1 à 4 mots, sur une scène au maximum. Jamais les deux dans la même scène.
- Change de décor quand l'histoire bouge. Reste en "soir" sauf si l'histoire demande autre chose.
- "plan" : laisse auto, sauf pour la réplique la plus forte (gros).

FORMAT : réponds uniquement par un objet JSON valide de cette forme, sans commentaire :
${JSON.stringify(modele())}
"titre" (de l'épisode) fait 5 mots au maximum. "finTexte" est une petite phrase de fin qui donne envie de commenter ou de voir la suite.`}
const modele=()=>{const e=EXEMPLES[0];return{titre:e.titre,musique:e.musique,finTexte:e.finTexte,scenes:e.scenes.map(({id,...s})=>s)}};
const resume=ep=>`Titre : ${ep.titre}\n`+ep.scenes.map((s,i)=>`Scène ${i+1} (${s.decor}${s.action?', '+s.action:''}${s.bandeau?', bandeau « '+s.bandeau+' »':''}${s.titre?', titre « '+s.titre+' »':''}) : `+((s.repliques||[]).map(r=>`${r.qui} : « ${r.texte} »`).join(' ')||'sans parole')).join('\n');
export function demande({idee,duree,acteurs,mode='nouveau',ep,consigne,troupe,genre}){const R=regles({duree,acteurs,troupe,genre});
 if(mode==='suite')return R+`\n\nVOICI L'ÉPISODE PRÉCÉDENT\n${resume(ep)}\n\nÉcris l'ÉPISODE SUIVANT. Il part de la fin du précédent, avec un nouveau retournement.${consigne?`\nDemande de l'utilisateur : ${consigne}`:''}`;
 if(mode==='refaire')return R+`\n\nVOICI LA VERSION ACTUELLE\n${resume(ep)}\n\nRéécris cet épisode en tenant compte de cette demande : ${consigne||'plus fort, avec une meilleure chute'}. Garde ce qui marche.`;
 if(dialogue(idee))return R+`\n\nL'utilisateur a déjà écrit les dialogues. Garde ses répliques mot pour mot et dans l'ordre, et occupe-toi seulement de la mise en scène. Associe chaque nom au personnage qui lui ressemble le plus.\n\n${idee}`;
 return R+`\n\nL'IDÉE DE L'UTILISATEUR\n${idee}`}
// ---- réparation : tout ce qui n'existe pas devient le plus proche mot connu
const nu=s=>String(s??'').toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
const SYN={tigre:'chien',minou:'chat',biquette:'chevre',cabri:'chevre',baaba:'mouton',belier:'mouton',colonel:'coq',poulet:'coq',cocotte:'poule',zebu:'boeuf',vache:'boeuf',taureau:'boeuf',kpata:'ane',etudiante:'grace',demoiselle:'prisca',bebe:'yao',petite_fille:'princesse',maman:'tantie',mere:'tantie',tantie_affoue:'tantie',affoue:'tantie',fils:'petit',enfant:'petit',zito:'petit',garcon:'petit',fille:'petite',awa:'petite',soeur:'petite',rosalie:'voisine',tantie_rosalie:'voisine',bakary:'tonton',tonton_bakary:'tonton',vieux:'tonton',papa:'tonton',pere:'tonton',kader:'djo',kader_le_djo:'djo',mireille:'go',copine:'go',kone:'patron',monsieur_kone:'patron',chef:'patron',dago:'apprenti',serge:'costaud',serge_le_costaud:'costaud',videur:'costaud',voix_off:'narrateur',narration:'narrateur',
 colerique:'colere',fache:'colere',furieux:'rage',enerve:'colere',heureux:'content',joie:'content',joyeux:'content',surpris:'choc',surprise:'choc',choque:'choc',effraye:'peur',stress:'panique',sournois:'malin',confus:'gene',honte:'gene',amoureux:'amour',riant:'rire',mort_de_rire:'rire',ennui:'blase',mefiant:'soupcon',suspicieux:'soupcon',endormi:'dort',pensif:'reflechit',calme:'neutre',determine:'serieux',grave:'serieux',
 bras_croises:'croises',mains_hanches:'hanches',doigt:'pointe',crie:'accuse',bras_leves:'leve',prie:'supplie',telephoner:'appel',parle:'explique',parler:'explique',tend:'tient',donne:'tient',poings:'poing',peur_recule:'recule',pleure:'pleure_yeux',rit:'ventre',
 salle_de_classe:'classe',ecole:'classe',restaurant:'maquis',bar:'maquis',maison:'salon',bureau_du_patron:'bureau',entreprise:'bureau',gbaka:'gare',village:'cour',piscine:'villa',plage:'villa',hotel:'villa',boutique:'marche',matin:'jour',midi:'jour',apres_midi:'jour',coucher_de_soleil:'soir',chasse:'poursuite',course:'poursuite',danser:'danse',serre:'gros',visage:'gros',tong:'fouet',argent:'billets',portable:'telephone',boisson:'verre',lettre:'enveloppe',baton:'fouet'};
const choisir=(v,o,d=null)=>{const k=nu(v);if(!k)return d;const K=Object.keys(o);if(K.includes(k))return k;if(SYN[k]&&K.includes(SYN[k]))return SYN[k];const t=K.find(x=>nu(x)===k)||K.find(x=>x.length>3&&(k.includes(x)||x.includes(k)));return t||d};
/** « costume » pour Kader -> djo-costume */
const tenueDe=(F,v)=>{const k=nu(v),L=TENUES[socle(F?.acteur)]||[];if(!k)return null;const c=f=>nu(f.split('-')[1]||''),t=L.find(([f])=>nu(f)===k||c(f)===k)||L.slice(1).find(([f,n])=>nu(n).includes(k)||k.includes(c(f)));return t&&t[0]!==F.acteur?t[0]:null};
const txt=(v,n)=>{const s=String(v??'').replace(/\p{Extended_Pictographic}|\ufe0f/gu,'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n).replace(/\s\S*$/,'')+'…':s};
let nid=0;export const neuf=p=>p+Date.now().toString(36)+(nid++).toString(36);
export function reparer(b,o={}){if(!b||!Array.isArray(b.scenes)||!b.scenes.length)throw Object.assign(Error('scénario vide'),{code:'vide'});const GENS={...TROUPE,...(o.troupe||{})};
 const ep={id:o.id||neuf('ep'),titre:txt(b.titre||'Mon épisode',48),musique:choisir(b.musique,MUSIQUES,'malice'),finTexte:txt(b.finTexte||'À suivre…',70),scenes:[]};
 b.scenes.slice(0,14).forEach(s=>{if(!s||typeof s!=='object')return;
  const S={id:neuf('s'),decor:choisir(s.decor,DECORS,'cour'),moment:choisir(s.moment,MOMENTS,'soir'),camera:choisir(s.camera,CAMERAS,'zoom')};
  if(s.bandeau)S.bandeau=txt(s.bandeau,44);else if(s.titre)S.titre=txt(s.titre,30);if(s.couleurTitre&&/^#[0-9a-f]{6}$/i.test(s.couleurTitre))S.couleurTitre=s.couleurTitre;const br=choisir(s.bruit,BRUITS);if(br)S.bruit=br;const ac=choisir(s.action,{poursuite:1,danse:1});if(ac)S.action=ac;
  const q=s.onomatopee;if(q){const t=txt(typeof q==='string'?q:q.texte,16).toUpperCase();if(t)S.onomatopee={texte:t,quand:['debut','milieu','fin'].includes(nu(q.quand))?nu(q.quand):'milieu'}}
  const ef=(s.effets||[]).map?.(e=>choisir(e,EFFETS)).filter(Boolean);if(ef?.length)S.effets=ef;if(+s.duree>0)S.duree=Math.max(1.5,Math.min(8,+s.duree));
  const vus=new Set();S.persos=(Array.isArray(s.persos)?s.persos:[]).map(p=>typeof p==='string'?{id:p}:p).map(p=>{const id=choisir(p?.id||p?.nom||p?.qui,GENS);if(!id||vus.has(id))return null;vus.add(id);const P={id,humeur:choisir(p.humeur,MIMES,'neutre'),geste:choisir(p.geste,POSES,'repos')};const ob=choisir(p.objet,Object.fromEntries(OBJETS.map(x=>[x,1])));if(ob)P.objet=ob;const en=choisir(p.entree,{marche:1,court:1});if(en)P.entree=en;const te=tenueDe(GENS[id],p.tenue);if(te)P.tenue=te;return P}).filter(Boolean).slice(0,4);
  S.repliques=(Array.isArray(s.repliques)?s.repliques:[]).slice(0,5).map(r=>{const t=txt(r?.texte||r?.text,220);if(!t)return null;const qui=choisir(r.qui||r.personnage,{...GENS,narrateur:1},S.persos[0]?.id||'narrateur');if(qui!=='narrateur'&&!vus.has(qui)&&S.persos.length<4){vus.add(qui);S.persos.push({id:qui,humeur:choisir(r.humeur,MIMES,'neutre'),geste:choisir(r.geste,POSES,'repos')})}
   const R={qui,texte:t},h=choisir(r.humeur,MIMES),g=choisir(r.geste,POSES),to=choisir(r.ton,{normal:1,crie:1,chuchote:1}),pl=choisir(r.plan,PLANS);if(h)R.humeur=h;if(g)R.geste=g;if(to&&to!=='normal')R.ton=to;if(pl&&pl!=='auto')R.plan=pl;const ob=choisir(r.objet,Object.fromEntries(OBJETS.map(x=>[x,1])));if(ob)R.objet=ob;
   if(r.reactions&&typeof r.reactions==='object'){const Z={};for(const[k,x]of Object.entries(r.reactions)){const id=choisir(k,GENS);if(!id||!vus.has(id)||id===qui||!x)continue;const z={},a=choisir(x.humeur,MIMES),b=choisir(x.geste,POSES);if(a)z.humeur=a;if(b)z.geste=b;if(a||b)Z[id]=z}if(Object.keys(Z).length)R.reactions=Z}return R}).filter(Boolean);
  if(S.action==='poursuite'&&S.persos.length<2){const pr=ep.scenes.at(-1)?.persos.find(p=>!vus.has(p.id));if(pr)S.persos.unshift({id:pr.id,humeur:'rage',geste:'menace'});else delete S.action}
  if(S.persos.length||S.repliques.length)ep.scenes.push(S)});
 if(!ep.scenes.length)throw Object.assign(Error('scénario vide'),{code:'vide'});return ep}
// ---- sans Claude : on met en scène les dialogues écrits par l'utilisateur
export const dialogue=t=>{const L=String(t||'').split('\n').map(l=>l.trim()).filter(Boolean),n=L.filter(l=>/^[\p{L}][\p{L} '’-]{0,24}\s*:\s*\S/u.test(l)).length;return n>=2&&n>=L.length*.6};
export function monterDialogue(t,o={}){const GENS={...TROUPE,...(o.troupe||{})},noms=Object.fromEntries(Object.entries(GENS).map(([k,v])=>[nu(v.nom||k),k]));
 const L=String(t).split('\n').map(l=>l.trim().match(/^([\p{L}][\p{L} '’-]{0,24})\s*:\s*(.+)$/u)).filter(Boolean),libre=Object.keys(GENS),pris={};
 const qui=n=>{const k=nu(n);if(pris[k])return pris[k];const c=noms[k]||choisir(n,{...GENS,narrateur:1})||libre.find(x=>!Object.values(pris).includes(x))||'djo';return pris[k]=c};
 const ton=s=>/!\s*$/.test(s)&&(/[A-ZÉÈÀ]{4,}/.test(s)||/!!/.test(s))?'crie':undefined,hum=s=>/\?!|!\?/.test(s)?'choc':/pardon|excuse|s['’]il (te|vous) pla/i.test(s)?'gene':/!/.test(s)?'colere':/\?/.test(s)?'soupcon':/haha|mdr|lol/i.test(s)?'rire':'neutre',ges={choc:'joues',gene:'supplie',colere:'accuse',soupcon:'hanches',rire:'ventre',neutre:'explique'};
 const R=L.map(m=>{const h=hum(m[2]);return{qui:qui(m[1]),texte:m[2],humeur:h,geste:ges[h],...(ton(m[2])?{ton:'crie'}:{})}}),dec=['cour','maquis','rue','salon','villa'],scenes=[];
 for(let i=0;i<R.length;i+=3){const r=R.slice(i,i+3),ids=[...new Set(r.map(x=>x.qui).filter(x=>x!=='narrateur'))];if(ids.length<2){const a=R.map(x=>x.qui).find(x=>x!=='narrateur'&&!ids.includes(x));if(a)ids.push(a)}scenes.push({decor:dec[(i/6|0)%dec.length],moment:'soir',camera:i?'zoom':'choc',persos:ids.map(id=>({id,humeur:r.find(x=>x.qui===id)?.humeur||'neutre',geste:'repos'})),repliques:r})}
 return reparer({titre:o.titre||'Mon épisode',musique:'malice',scenes},o)}
export const parlesEp=ep=>ep.scenes.reduce((n,s)=>n+(s.repliques?.length||0),0);
