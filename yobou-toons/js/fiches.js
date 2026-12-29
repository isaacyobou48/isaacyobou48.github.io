// La troupe : personnages originaux de Yobou Toons. « acteur » = le modèle 3D ; tout le reste est modifiable dans l'appli.
export const TROUPE={
 djo:{id:'djo',nom:'Kader le Djo',role:'le frimeur du quartier',acteur:'djo',voix:'djo',age:'jeune',coiffe:'afro'},
 go:{id:'go',nom:'Mireille',role:'la go qui a tout vu',acteur:'go',voix:'go',age:'jeune',coiffe:'tresses',femme:1},
 grace:{id:'grace',nom:'Grâce',role:'l’étudiante qui filme tout',acteur:'grace',voix:'etudiante',age:'jeune',coiffe:'longs',femme:1},
 fatim:{id:'fatim',nom:'Fatim',role:'la copine stylée qui dit tout haut ce que les autres pensent',acteur:'fatim',voix:'copine',age:'jeune',coiffe:'carre',femme:1},
 prisca:{id:'prisca',nom:'Prisca',role:'la demoiselle qui ne se laisse pas faire',acteur:'prisca',voix:'demoiselle',age:'jeune',coiffe:'grand',femme:1},
 costaud:{id:'costaud',nom:'Serge le Costaud',role:'le gros bras au grand cœur',acteur:'costaud',voix:'patron',age:'adulte',coiffe:'dreads',hauteur:-2},
 apprenti:{id:'apprenti',nom:'Dago',role:'l’apprenti gbaka qui crie fort',acteur:'apprenti',voix:'jeune',age:'jeune',coiffe:'casquette'},
 tantie:{id:'tantie',nom:'Tantie Affoué',role:'la maman qui ne plaisante pas',acteur:'tantie',voix:'tantie',age:'adulte',coiffe:'foulard',femme:1},
 tonton:{id:'tonton',nom:'Tonton Bakary',role:'le vieux sage',acteur:'tonton',voix:'tonton',age:'vieux',coiffe:'kufi'},
 voisine:{id:'voisine',nom:'Tantie Rosalie',role:'la voisine qui connaît tous les secrets',acteur:'voisine',voix:'voisine',age:'adulte',coiffe:'chignon',femme:1},
 patron:{id:'patron',nom:'Monsieur Koné',role:'le patron près de ses sous',acteur:'patron',voix:'patron',age:'adulte',coiffe:'chauve'},
 petit:{id:'petit',nom:'Zito',role:'le petit gourmand',acteur:'petit',voix:'petit',age:'enfant',coiffe:'court'},
 petite:{id:'petite',nom:'Awa',role:'la petite sœur qui rapporte tout',acteur:'petite',voix:'petite',age:'enfant',coiffe:'couettes',femme:1},
 junior:{id:'junior',nom:'Junior',role:'le petit génie à lunettes',acteur:'junior',voix:'petit',age:'enfant',coiffe:'court',hauteur:1},
 princesse:{id:'princesse',nom:'Princesse',role:'la petite de cinq ans qui pose trop de questions',acteur:'princesse',voix:'petite',age:'enfant',coiffe:'perles',femme:1,hauteur:1},
 yao:{id:'yao',nom:'Petit Yao',role:'le tout-petit qui répète tout ce qu’il entend',acteur:'yao',voix:'petit',age:'enfant',coiffe:'court',hauteur:2},
 chien:{id:'chien',nom:'Tigre',role:'le chien du quartier, fidèle et bavard',acteur:'chien',voix:'chien',age:'animal',bete:1},
 chat:{id:'chat',nom:'Minou',role:'le chat voleur de poisson',acteur:'chat',voix:'chat',age:'animal',bete:1},
 chevre:{id:'chevre',nom:'Biquette',role:'la chèvre qui mange tout, même les billets',acteur:'chevre',voix:'chevre',age:'animal',bete:1},
 mouton:{id:'mouton',nom:'Baaba',role:'le mouton qui a peur de la fête',acteur:'mouton',voix:'mouton',age:'animal',bete:1},
 coq:{id:'coq',nom:'Colonel',role:'le coq qui se prend pour le chef',acteur:'coq',voix:'coq',age:'animal',bete:1},
 poule:{id:'poule',nom:'Cocotte',role:'la poule la plus commère de la cour',acteur:'poule',voix:'poule',age:'animal',bete:1},
 boeuf:{id:'boeuf',nom:'Zébu',role:'le bœuf sage qui parle lentement',acteur:'boeuf',voix:'boeuf',age:'animal',bete:1},
 ane:{id:'ane',nom:'Kpata',role:'l’âne qui refuse de travailler',acteur:'ane',voix:'ane',age:'animal',bete:1}
};
/** coiffures : chez quel acteur prendre les morceaux */
export const COIFFES={chauve:{nom:'Rasé'},afro:{nom:'Afro',de:'djo',parts:['afro']},court:{nom:'Court',de:'petit',parts:['afro']},grand:{nom:'Grand afro',de:'prisca',parts:['afro']},tresses:{nom:'Longues tresses',de:'go',parts:['tresses']},longs:{nom:'Cheveux longs',de:'grace',parts:['tresses']},carre:{nom:'Carré',de:'fatim',parts:['coiffe']},perles:{nom:'Tresses à perles',de:'princesse',parts:['tresses']},dreads:{nom:'Dreads',de:'costaud',parts:['tresses']},chignon:{nom:'Chignon',de:'voisine',parts:['coiffe']},couettes:{nom:'Couettes',de:'petite',parts:['coiffe']},foulard:{nom:'Foulard',de:'tantie',parts:['foulard']},kufi:{nom:'Kufi',de:'tonton',parts:['kufi']},casquette:{nom:'Casquette',de:'apprenti',parts:['casquette']}};
export const TETE=['afro','tresses','coiffe','foulard','kufi','casquette'];
export const EXTRAS={lunettes:{nom:'Lunettes rondes',de:'tonton',parts:['lunettes']},carrees:{nom:'Lunettes carrées',de:'patron',parts:['lunettes']},barbe:{nom:'Barbe blanche',de:'tonton',parts:['barbe']}};
