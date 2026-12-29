// Les histoires de la maison : écrites à l'avance, elles changent d'acteurs, de mots et de longueur à chaque fois. Elles marchent sans internet.
// # décor moment caméra | acteurs (humeur geste objet > entre) | options     « #* » : pas dans la version courte, « #** » : seulement dans la longue
// Qui humeur geste (objet, crie, chuchote, gros) : réplique > réaction       [[a|b]] : au choix     {A} : son nom     {A:il|elle} : accord
export const HISTOIRES=[
{mots:/mouton|b[ée]lier|tabaski|la f[êe]te|baaba/i,genre:'comedie',musique:'malice',titre:'Le mouton a compris',fin:'Et toi, tu l’aurais laissé monter ?',roles:{A:'mouton',B:'b chien',C:'h tonton',D:'j apprenti'},texte:`
#cour soir zoom | C content tient, A soupcon repos | bandeau=La veille de la fête
C content explique : Mange, mon ami. Prends des forces, demain c’est un grand jour.
A soupcon epaules : [[Pourquoi il est gentil comme ça, aujourd’hui ?|Depuis quand on me donne du riz au gras ?]] > C malin croises
#cour soir travelling | A soupcon repos, B gene repos
A soupcon explique : {B}, c’est quoi la fête de demain ?
B gene repos : Euh… toi, tu es invité.
A content salue : Invité à manger ?
B triste repos gros : Non. Invité… dans la sauce. > A choc recule
#*cour nuit zoom | A panique panique, B serieux repos | bruit=grillons
A panique panique chuchote : Il faut que je parte cette nuit. Tu ouvres le portail ?
B malin hanches chuchote : J’ouvre. Mais tu me laisses ton riz. > A blase epaules
#**cour nuit zoom | C fier explique, B gene repos
C fier compte billets : Vingt-cinq personnes demain. Ce mouton est un trésor !
B gene chuchote chuchote : Le trésor a déjà pris son sac, tonton.
#gare jour zoom | D content salue, A malin repos >
D content leve crie : Yopougon, Yopougon ! Il reste une place !
A malin hanches gros : Je prends. Et garde la monnaie. > D choc panique
`},
{mots:/ch[èe]vre|biquette|cabri|mang[ée].{0,18}(argent|billet|sous)/i,genre:'comedie',musique:'malice',titre:'La chèvre à deux cent mille',fin:'On récupère l’argent comment, là ?',roles:{A:'chevre',B:'h patron',C:'f tantie',D:'h tonton'},texte:`
#cour jour choc | B rage accuse, A content mange | titre=Mon argent !;bruit=chevre
B rage accuse crie : Elle a mangé mon argent ! Deux cent mille francs ! > A blase epaules
A content explique : C’était un peu sec. Tu n’as pas de sauce ?
#*cour jour zoom | C soupcon hanches, B colere poing
C soupcon hanches : Et pourquoi ton argent traînait dans la cour ?
B gene chuchote : Je le cachais… pour que toi, tu ne le voies pas. > C rage hanches
#**cour jour travelling | D serieux pense, B colere croises
D serieux explique : Mon fils, la banque et la chèvre, c’est pareil. Ça prend, ça ne rend pas.
B rage panique : Tonton, ce n’est pas le moment des proverbes !
#cour soir zoom | B serieux croises, A soupcon repos | bandeau=Six heures plus tard
B serieux croises : Je reste assis ici. Ça va bien finir par sortir. > A choc recule
A gene explique : [[Avec moi, ça sort en petite monnaie.|Je te préviens : je suis un peu constipée.]]
#*cour nuit zoom | A malin hanches, C malin repos | bruit=grillons
C malin chuchote chuchote : Biquette… tu lui as vraiment tout mangé ?
A malin explique chuchote : Dix mille seulement. Le reste est dans ta marmite, maman. > C rire ventre
#cour jour zoom | B fatigue assis, C fier hanches > | bandeau=Le lendemain
C fier explique : {B}, regarde ma nouvelle robe ! Le vendeur m’a fait un prix.
B soupcon pointe gros : Un prix… de combien, exactement ? > C malin epaules
`},
{mots:/film(e|er)|story|abonn[ée]|vid[ée]o|secret.{0,20}(kader|vid)|gr[âa]ce/i,genre:'comedie',musique:'malice',titre:'En direct',fin:'Tu regardes tes lives jusqu’au bout, toi ?',roles:{A:'f grace',B:'h djo',C:'f prisca',D:'e petite'},texte:`
#rue soir zoom | A content telephone telephone, B fier salue >
A rire telephone crie : Bonsoir mes abonnés ! Aujourd’hui, on visite le quartier !
B fier croises : Dis-leur que je suis le patron du coin. > A malin telephone
#*rue soir zoom | A content telephone telephone, B content explique
A content telephone : {B}, tu fais quoi dans la vie, exactement ?
B fier explique : Les affaires. L’import. L’export. Le reste, c’est secret.
#**maquis soir zoom | C soupcon telephone telephone, D malin pointe
D malin pointe : Regarde bien derrière lui. C’est qui, avec le balai ?
C choc telephone : Attends… mais c’est lui aussi ! C’est la vidéo d’hier ! > D rire ventre
#cour soir choc | A choc telephone telephone, C rire ventre | titre=Le balayeur ?!;bruit=choc
C rire pointe crie : Tes abonnés ont trouvé ! Il balaie le maquis chaque matin !
A choc telephone : Dix mille commentaires. En cinq minutes !
#*maquis jour zoom | B gene balaie balai, A malin telephone telephone >
A malin telephone : Alors, monsieur l’import-export ?
B gene balaie : J’importe la poussière… et je l’exporte dehors. > A rire ventre
#maquis jour zoom | B triste repos balai, C content tient enveloppe >
C content tient : Un abonné t’envoie ça. Il cherche un vrai travailleur.
B choc joues gros : Un patron ? Pour moi ? Coupe pas le live, hein !
`},
{mots:/\bchat\b|minou|poisson|avocat|tribunal/i,genre:'comedie',musique:'malice',titre:'Le procès du poisson',fin:'Coupable ou innocent ? Dis en commentaire.',roles:{A:'chat',B:'e junior',C:'f tantie',D:'chien'},texte:`
#cuisine jour choc | C rage accuse louche, A gene repos | titre=Voleur !;bruit=miaou
C rage accuse crie : Trois poissons ce matin ! Il en reste un ! > A choc recule
A gene epaules : Tantie, je suis innocent. Et j’ai un avocat.
#cuisine jour zoom | B serieux hanches >, C soupcon croises
B serieux explique : Madame, mon client dormait. Vous avez une preuve ?
C soupcon pointe : [[Il a une arête sur la moustache !|Il sent le poisson jusqu’à la porte !]] > B gene chuchote
#*cour jour zoom | B gene chuchote, A blase repos
B gene chuchote chuchote : Tu m’avais dit que tu étais végétarien !
A blase epaules : Le poisson, ça pousse dans l’eau. C’est un légume. > B choc facepalm
#**cour jour travelling | D malin repos, B serieux explique
B serieux pointe : Tigre, tu étais là. Tu as vu quoi ?
D malin explique : J’ai tout vu. Mais ma mémoire a faim, maître.
#*cuisine soir zoom | D fier repos, C soupcon croises, A peur repos | bruit=tension
D fier explique : Je jure de dire la vérité… contre un petit morceau.
C rage menace louche : Un témoin qui demande à manger, ça s’appelle un complice !
#cuisine soir zoom | B fier leve, C choc repos, A malin repos
B fier explique : Le troisième poisson est dans votre assiette, madame. Vous l’avez mangé hier soir. > C gene joues
A malin hanches gros : L’avocat, ça se paie comment ? En sardines ?
`},
{mots:/m[êe]me (homme|gars|ch[ée]ri)|deux copines|deux femmes|deuxi[èe]me femme|double vie|fatim|prisca|infid[èe]l|tromp/i,genre:'romance',musique:'maquis',titre:'Le même homme',fin:'Elles font quoi de lui, maintenant ?',roles:{A:'f fatim',B:'f prisca',C:'h djo',D:'f voisine'},texte:`
#maquis soir zoom | A fier repos, B content boit verre | bandeau=Vendredi soir
A fier explique : Mon chéri arrive. Il est beau, il est doux, il est fidèle.
B rire explique : Le mien aussi ! On va les présenter ! > A content salue
#*maquis soir zoom | A amour telephone telephone, B amour telephone telephone
A amour telephone : Il m’écrit : « J’arrive, mon bébé, je gare la voiture. »
B soupcon telephone : Attends… moi aussi. Le même message. Mot pour mot. > A choc joues
#maquis soir choc | C content salue >, A rage hanches, B rage croises | titre=C’est lui !;bruit=scratch
C content salue : Bonsoir mon… bébé. Bonsoir… mes… bébés.
A rage accuse crie : Tu as garé la voiture, ou tu l’as empruntée aussi ? > C panique recule
#*maquis soir zoom | C gene supplie, B colere croises
C gene supplie : Je peux expliquer. J’ai un cœur très grand.
B colere accuse : Alors ouvre grand le portefeuille. On a commandé pour quatre ! > C choc joues
#**maquis nuit zoom | D malin tient enveloppe >, C panique repos | bruit=caisse
D malin tient : Quarante-deux mille francs. Les demoiselles ont pris le dessert.
C triste supplie : Tantie, je peux faire la vaisselle ?
#rue nuit zoom | A rire explique, B rire ventre
A content explique : Finalement, cette soirée était parfaite.
B malin telephone telephone gros : Et regarde qui m’écrit : « Ce n’est pas ce que tu crois, mon bébé. » > A blase facepalm
`},
{mots:/yao|r[ée]p[èe]te|perroquet|a dit hier/i,genre:'comedie',musique:'malice',titre:'Petit perroquet',fin:'Fais attention devant les enfants, hein.',roles:{A:'e yao',B:'f voisine',C:'f tantie',D:'h tonton'},texte:`
#cour jour zoom | B content repos assiette >, C content salue
B content tient assiette : {C}, ma sœur ! J’ai apporté un gâteau, avec tout mon amour.
C content explique : Tu es vraiment gentille, toi.
#cour jour choc | A content pointe, B choc repos, C soupcon hanches | bruit=scratch
A content explique : Tata, hier tu as dit : « Sa sauce, même le chien n’en veut pas. » > B panique stop
C soupcon croises : Ah bon. Elle a dit ça ?
#*cour jour zoom | B panique stop, A content epaules
B gene explique : Les enfants, ils inventent, hein ! N’est-ce pas, mon bébé ?
A content explique : Oui. Tu as dit aussi : « Donne-lui un bonbon pour qu’il se taise. » > B choc facepalm
#**cour jour travelling | D rire ventre, A fier hanches
D rire explique : Ce petit, c’est la radio nationale ! Et sur moi, elle a dit quoi ?
A content pointe : « Tonton ronfle comme un vieux camion. » > D choc joues
#*cour jour zoom | C malin croises, A content repos
C malin explique : Et elle a dit quoi d’autre, mon chéri ? Dis à tantie.
A reflechit pense : Elle a dit… non. Pour la suite, il faut deux bonbons. > C rire ventre
#cour soir zoom | B fatigue repos, A content mange cuisse
B fatigue supplie : Pitié. Cinq bonbons, et tu ne parles plus jamais.
A malin compte gros : Cinq bonbons… par jour. > B pleure facepalm
`},
{mots:/\bcoq\b|colonel|cocorico|trois heures|r[ée]veil/i,genre:'comedie',musique:'malice',titre:'Le coq de trois heures',fin:'Tu as un voisin comme ça, toi aussi ?',roles:{A:'coq',B:'f tantie',C:'poule',D:'h costaud'},texte:`
#cour nuit choc | A fier leve | bandeau=Trois heures du matin;bruit=cocorico
A fier leve crie : Debout tout le monde ! Le soleil est en retard !
#cour nuit zoom | B rage menace louche >, A blase repos
B rage menace crie : Il est trois heures ! Tu veux finir en sauce arachide ? > A choc recule
A fier hanches : Tantie, l’avenir appartient à ceux qui se lèvent tôt.
#*cour nuit zoom | C fatigue repos, A fier explique
C fatigue explique : Chéri, tous les matins c’est la même honte.
A fier leve : Sans moi, le jour ne se lève pas. C’est scientifique ! > C blase epaules
#**rue nuit travelling | D fatigue repos >, B colere hanches
D fatigue explique : Tantie, je travaille la nuit, moi. Il se tait, ou je pleure.
B serieux frappe : Demain, on règle ça. J’ai sorti la grande marmite.
#*cour jour zoom | B content remue louche, C panique repos | bandeau=Le lendemain;bruit=miam
C panique explique : La marmite chauffe. {A}, cours !
B malin remue : Viens, mon joli. Viens goûter l’eau. > C panique panique
#cour jour zoom | D content repos, A gene repos
D content explique : Midi, et pas un bruit. Il a compris, je crois.
A malin chuchote chuchote gros : J’ai changé d’horaire. Demain, c’est deux heures. > D choc panique
`},
{mots:/princesse|question|[àa] table|matelas/i,genre:'comedie',musique:'malice',titre:'La question de trop',fin:'Chez toi, qui parle trop à table ?',roles:{A:'e princesse',B:'h tonton',C:'f tantie',D:'h patron'},texte:`
#salon soir zoom | A content repos, B content mange cuisse, C content repos
A content explique : Tonton, pourquoi tu caches des billets sous le matelas ? > B choc joues
C soupcon hanches : Quels billets ? Je ne connais pas ces billets, moi.
#salon soir zoom | B gene explique, A soupcon hanches
B gene explique : Les enfants rêvent, hein ! Mange ton riz, ma petite.
A content explique : Mais si ! Tu as dit : « C’est pour le jour où ta tantie m’énerve trop. » > B panique stop
#*salon soir zoom | D malin explique, A soupcon pense
D rire explique : Mon vieux, à ta place, je mangerais vite et je partirais loin.
A content pointe : Et toi, pourquoi tu dis que sa sauce, c’est de l’eau triste ? > D choc joues
#**chambre soir choc | C choc compte billets, B panique supplie | bruit=caisse
C choc compte : Quarante-sept mille francs ! Et hier, tu m’as refusé des tomates !
B gene supplie : C’était pour ton anniversaire ! Dans… onze mois.
#*cour soir zoom | B fatigue repos, D triste repos | bruit=grillons
B fatigue explique : On dort dehors, alors.
D triste explique : Moi, je n’habite même pas ici. > B blase facepalm
#salon soir zoom | C content tient billets, A content repos
C content tient : Merci, mon cœur. Voilà cinq cents francs pour toi.
A reflechit compte gros : Tonton en donne mille pour que je me taise. On fait comment ? > C choc joues
`},
{mots:/[âa]ne\b|kpata|z[ée]bu|b[œo]e?uf|gr[èe]ve|refuse de travailler/i,genre:'comedie',musique:'highlife',titre:'La grève de Kpata',fin:'Il a raison ou pas ?',roles:{A:'ane',B:'boeuf',C:'h patron',D:'coq'},texte:`
#cour jour zoom | A serieux hanches, C colere accuse | bruit=hihan
C colere accuse : Allez, au travail ! Le chariot attend !
A blase epaules : Non. À partir d’aujourd’hui, je suis en grève. > C choc joues
#*cour jour travelling | B serieux explique, A fier repos
B serieux explique : Mon frère, un animal qui réfléchit, c’est dangereux.
A fier explique : Je veux du repos le dimanche, et une couverture propre.
#cour jour zoom | C soupcon croises, A serieux repos, B gene repos
C soupcon croises : Une grève ? Et tu manges quoi, pendant ta grève ?
A choc repos : … Attends. Ça, je n’avais pas prévu. > B blase facepalm
#**cour soir zoom | D fier leve, A fatigue repos | bruit=cocorico
D fier leve crie : Camarades ! Moi aussi je demande une augmentation de maïs !
A fatigue explique : Toi, tu cries dix minutes par jour. Assieds-toi.
#*cour soir zoom | A triste repos, B content explique
A triste explique : {B}, j’ai faim. J’ai tenu trois heures.
B content explique : C’est un record. L’an dernier, tu as tenu dix minutes. > A gene repos
#cour jour zoom | C content explique, A soupcon repos | bandeau=Le lendemain
C content explique : D’accord. Dimanche, repos. Et une couverture neuve.
A fier hanches : Vraiment ? On a gagné !
C malin croises gros : Oui. Mais ta semaine commence dimanche soir. > A choc recule
`},
{mots:/perdu.{0,25}(jeu|argent|pari)|au jeu|pari|dette|deux jours|cinq cent mille/i,genre:'drame',musique:'suspense',titre:'Deux jours',fin:'Il va trouver l’argent, selon toi ?',roles:{A:'h djo',B:'h patron',C:'f go',D:'h costaud'},texte:`
#villa soir zoom | B serieux hanches, A gene repos | bandeau=Cocody • 18 h 30
B serieux pointe : {A}. Mes cinq cent mille francs, tu as deux jours. > A peur recule
A gene supplie : Patron, l’argent est en sécurité. Je te jure !
#rue nuit choc | C choc joues, A triste repos | titre=Tout perdu ?!;bruit=choc
C rage accuse crie : Au jeu ? Tu as tout mis sur un match ?! > A gene facepalm
A triste explique : J’étais sûr de gagner. J’avais rêvé du score.
#*maquis nuit zoom | D serieux croises, A gene explique
A gene explique : {D}, prête-moi juste un peu. Je te rends le double.
D triste explique : Le double de zéro, mon frère, c’est toujours zéro. > A triste facepalm
#**rue soir travelling | A triste repos, C serieux croises
C serieux explique : Vends la moto. Vends les chaussures. Vends le sourire.
A pleure supplie : Pas la moto ! C’est ma maman qui l’a payée.
#*villa jour zoom | B colere croises, A triste supplie | bandeau=Deux jours plus tard
A triste supplie : Patron, voilà la clé de ma moto. C’est tout ce que j’ai.
B serieux croises : Une moto, c’est cent mille. Il manque quatre cent mille. > A pleure pleure_yeux
#villa soir zoom | C serieux tient enveloppe >, B choc repos, A choc repos
C serieux tient : Voilà le reste. L’argent de mon salon de coiffure. > A choc panique
A pleure joues chuchote gros : {C}… pourquoi tu fais ça ?
C triste explique gros : Parce que toi aussi, un jour, tu as payé pour mon père.
`},
{mots:/viande|sauce|marmite|a mang[ée]|gourmand|poulet|cuisine|repas|ventre/i,genre:'comedie',musique:'malice',titre:'Qui a mangé la viande ?',fin:'Dénonce ton petit frère en commentaire.',roles:{A:'e petit',B:'f tantie',C:'f voisine',D:'chien'},texte:`
#cuisine jour choc | B rage couvercle couvercle, A gene repos | titre=Et la viande ?!;bruit=choc
B rage accuse crie : La sauce est là. Et la viande, elle est partie où ?! > A panique panique
A gene pointe : C’est la voisine ! Je l’ai vue courir avec !
#cour jour zoom | B rage accuse louche, C choc hanches
B rage accuse : {C}, rends-moi mes huit morceaux !
C colere hanches : Moi ? Je suis au régime depuis lundi ! > B soupcon croises
#*cour jour zoom | D blase repos, B soupcon hanches | bruit=aboie
B soupcon pointe : Alors c’est le chien.
D blase explique : Moi, on me laisse les os. Il n’y a même pas les os, madame. > B choc joues
#**cour jour travelling | A panique chuchote, D malin repos
A panique chuchote chuchote : Dis que c’est toi. Je te donne un os.
D malin hanches : Un os sans viande ? Tu me prends pour qui ?
#*cuisine jour zoom | C malin pointe, A gene repos, B soupcon croises
C malin pointe : Dis donc, petit… c’est quoi, sur ta chemise ?
A gene epaules : C’est… de la peinture. À l’école, on a dessiné une sauce. > B rage hanches
#cuisine soir zoom | A fatigue ventre, B soupcon croises
B soupcon croises : Tu ne manges pas ce soir ? Il y a du poulet braisé.
A pleure ventre gros : Tantie… je ne peux plus. Les huit morceaux n’ont pas fini de descendre. > B rage menace
`},
{mots:/dix ans|meilleurs amis|retrouv|vieil ami|amiti[ée]/i,genre:'drame',musique:'triste',titre:'Dix ans de silence',fin:'Tu pardonnerais, toi ?',roles:{A:'h costaud',B:'h djo',C:'f voisine',D:'e yao'},texte:`
#maquis soir zoom | B content boit verre, A serieux repos > | bandeau=Yopougon • Aujourd’hui
B choc explique : {A} ? C’est vraiment toi ?
A serieux croises : Dix ans, {B}. Dix ans que j’attends une explication. > B gene repos
#*gare jour travelling | A content salue, B rire leve | bandeau=Dix ans plus tôt
A content explique : On part ensemble à Bouaké. Toi et moi, comme des frères !
B rire pouce : Garde ma place ! J’arrive dans dix minutes.
#gare soir zoom | A triste repos sac | bandeau=Quatre heures plus tard;bruit=grillons
A triste explique : Il va venir. Il a promis.
#*maquis soir zoom | B triste repos, A colere poing
A colere accuse : Le dernier car est parti. Tu n’es jamais venu !
B triste explique : Ce jour-là, ma mère est tombée. J’étais à l’hôpital. > A choc repos
#**maquis nuit zoom | C triste explique, A choc repos
C triste explique : Il t’a écrit chaque mois. Les lettres sont chez moi. Tu avais changé d’adresse.
A choc joues : Des lettres ? Pendant dix ans ?
#maquis nuit zoom | B gene tient enveloppe, A triste repos
B triste tient : Il en reste une. Je ne l’ai jamais envoyée.
A pleure lit gros : « Mon fils porte ton nom. » > B pleure pleure_yeux
`},
{mots:/villa|menti|mensonge|menteur|ce n.est pas la sienne|maison de luxe|voiture|luxe/i,genre:'romance',musique:'malice',titre:'La villa de Kader',fin:'Elle doit rester ou partir ?',roles:{A:'f go',B:'h djo',C:'h patron',D:'f grace'},texte:`
#villa soir zoom | B fier explique, A choc repos | bandeau=Cocody • Riviera
B fier explique : Bienvenue chez moi, {A}. Fais comme chez toi.
A choc joues : La piscine est à toi ? Et les palmiers aussi ? > B fier croises
#*villa soir zoom | A amour repos, B gene repos
A amour explique : Et les toilettes, elles sont où, mon chéri ?
B gene pointe : Euh… à gauche. Non, à droite. J’ai tellement de portes ! > A soupcon hanches
#villa soir choc | C colere hanches >, B panique repos, A choc repos | titre=Oups !;bruit=scratch
C colere accuse crie : {B} ! La pelouse n’est pas arrosée ! Et qui est assise sur ma chaise ? > B panique panique
A soupcon croises : Ta chaise ? {B}… c’est qui, ce monsieur ?
#*villa soir zoom | B gene supplie, A rage hanches, C blase croises
B gene supplie : C’est… mon oncle. Il est un peu perdu.
C blase explique : Ton oncle va retenir deux jours sur ton salaire. > A rage accuse
#**rue nuit zoom | A triste repos, D malin telephone telephone
D malin telephone : Donc ton prince, il coupe le gazon ?
A triste explique : Le pire, ce n’est pas le gazon. C’est le mensonge.
#rue nuit zoom | B triste repos, A serieux croises
B triste explique : Si je t’avais dit jardinier, tu serais venue ?
A amour epaules gros : Pour des fleurs, oui. Pour une piscine, jamais. > B choc joues
`},
{mots:/secret|personne ne sait|comm[ée]rage|rumeur|tout le march[ée]|rosalie|voisine?s?\b|kpakpato/i,genre:'comedie',musique:'malice',titre:'Un secret, à personne',fin:'Envoie à ta copine qui ne sait pas se taire.',roles:{A:'f voisine',B:'f tantie',C:'f go',D:'poule'},texte:`
#marche jour zoom | A malin chuchote, B content repos
A malin chuchote chuchote : Je te dis ça à toi seule. Le patron va se marier.
B choc joues : Non ! Je ne le dirai à personne. > A content pouce
#marche jour travelling | B malin chuchote, C choc repos | bandeau=Deux minutes plus tard
B malin chuchote chuchote : À toi seule, hein. Le patron se marie… avec une veuve.
C choc explique : Une veuve ? Avec quatre enfants ? Oh la la.
#*cour jour zoom | D content explique, C malin repos | bandeau=Cinq minutes plus tard;bruit=cot
C malin chuchote chuchote : Le patron se marie avec quatre veuves.
D panique leve crie : Quatre ?! Attends, je préviens la basse-cour ! > C choc stop
#**rue jour zoom | D panique panique, B choc repos
D panique explique : Il paraît que le patron est mort, et qu’il laisse quatre veuves !
B pleure pleure_yeux : Mon Dieu ! Et il me devait trois mille francs !
#*marche soir zoom | B triste repos, C triste repos, A choc >
C triste explique : On a déjà cotisé pour les fleurs, tantie.
A choc hanches : Quelles fleurs ? Je l’ai vu ce matin, il mangeait un beignet ! > B choc joues
#marche soir zoom | A gene repos, B rage croises
B rage accuse : Et d’abord, qui t’a dit qu’il se mariait ?
A gene epaules gros : Personne. J’ai vu un costume qui séchait. > B blase facepalm
`},
{mots:/gbaka|sac plein|trouv[ée].{0,20}(sac|billet|argent)|billets/i,genre:'suspense',musique:'suspense',titre:'Le sac du gbaka',fin:'Tu aurais ouvert le sac, toi ?',roles:{A:'j apprenti',B:'h costaud',C:'f go',D:'h patron'},texte:`
#gare soir zoom | A content salue | bandeau=Gare d’Adjamé • 19 h
A choc montre sac : Un passager a oublié son sac. Il est lourd, dêh !
#gare soir choc | A choc joues, B soupcon repos > | titre=Des billets !;bruit=choc
B choc explique : Referme ça tout de suite ! Il y a au moins dix millions. > A panique panique
A panique chuchote chuchote : On le rend… ou on est riches ?
#*rue nuit zoom | A gene repos sac, C soupcon hanches
C soupcon hanches : Pourquoi tu transpires comme ça ? Et c’est quoi, ce sac ?
A gene explique : C’est… mon linge. Du linge très propre. > C soupcon croises
#**rue nuit zoom | D serieux appel telephone | bruit=tension
D serieux appel chuchote : Trouvez-moi l’apprenti à la casquette rouge. Ce soir.
#*cour nuit zoom | A peur repos, B serieux explique | bruit=telephone
B serieux explique : Il y a un téléphone au fond du sac. Il sonne.
A peur appel telephone : Allô ? … Il connaît mon nom, {B}. Il connaît mon nom ! > B peur recule
#gare nuit zoom | D serieux croises, A peur tient sac
A peur tient : Votre sac, monsieur. Je n’ai rien pris. Comptez.
D content explique : Je sais. Je cherchais un homme honnête pour garder ma gare. > A choc joues
D malin croises gros : Dix-huit autres avant toi ont gardé le sac.
`},
{mots:/conseil|amour|drague|s[ée]duire|tonton|po[èe]me|d[ée]claration|\bplaire\b/i,genre:'romance',musique:'highlife',titre:'Le conseil de Tonton',fin:'Ton pire conseil d’amour, c’est quoi ?',roles:{A:'h djo',B:'h tonton',C:'f go',D:'f tantie'},texte:`
#cour jour zoom | B fier explique, A soupcon repos
A gene explique : Tonton, comment on parle à une femme qui te plaît ?
B fier explique : Regarde-la dans les yeux, et compare-la à ce que tu aimes le plus. > A content pouce
#maquis soir zoom | A amour explique, C content repos
A amour explique : {C}… tu es belle comme un plat d’attiéké poisson. > C choc repos
C soupcon hanches : Pardon ? Tu me traites de poisson ?
#*cour soir zoom | A triste repos, B reflechit pense
A triste explique : Elle est partie avec la moitié de mon attiéké.
B fier explique : Alors, deuxième conseil : chante sous sa fenêtre. À minuit ! > A soupcon pense
#*rue nuit zoom | A fier micro micro, D rage menace balai > | bruit=grillons
A fier micro crie : Mon amour, ouvre ta fenêtre !
D rage menace crie : C’est ma fenêtre, ça ! Et j’ai soixante ans ! > A panique recule
#**cour jour zoom | A fatigue repos, B content explique
A colere accuse : Tonton, tes conseils ont marché pour toi, au moins ?
B gene epaules : Pas une seule fois. Mais je les aime beaucoup. > A choc facepalm
#maquis soir zoom | A triste repos, C content repos >
A triste explique : Je n’ai plus de phrase. Je suis juste nul.
C amour explique gros : Voilà. Ça, au moins, c’est toi. Tu me paies un jus ? > A choc joues
`},
{mots:/copier|triche|tricher|[ée]cole.{0,30}(fr[èe]re|film)|se taire|chantage/i,genre:'comedie',musique:'malice',titre:'Le prix du silence',fin:'Ta petite sœur, elle prend combien ?',roles:{A:'e petite',B:'e petit',C:'f tantie',D:'e junior'},texte:`
#classe jour zoom | B gene pense, D serieux lit cahier, A malin telephone telephone
B gene chuchote chuchote : {D}, la réponse, c’est quoi ? Bouge ton coude !
A malin telephone chuchote : Souris, grand frère. Tu passes bien à l’image. > B choc panique
#cour jour zoom | A malin telephone telephone, B colere poing
B colere accuse : Efface ça ! Tantie va me tuer !
A malin compte : Cinq cents francs. Ou je montre la vidéo au dessert. > B choc joues
#*cour jour zoom | B triste compte billets, A fier croises
B triste tient billets : Voilà. Toutes mes économies.
A fier compte billets : Ça, c’est pour cette semaine. On se revoit lundi. > B rage poing
#**cour soir travelling | D serieux explique, B triste repos
D serieux explique : J’ai calculé. Dans un an, tu lui devras une moto.
B pleure facepalm : Aide-moi au lieu de compter !
#*salon soir zoom | B serieux explique, C soupcon croises
B serieux explique : Tantie, j’avoue. J’ai copié. Voilà, c’est dit !
C content croises : C’est bien d’avouer. Tu es puni une semaine seulement. > B content pouce
#salon soir zoom | C soupcon hanches, A gene repos, B malin croises
C soupcon hanches gros : Et toi, {A}… cinq cents francs par semaine, tu les mettais où ? > A panique recule
B malin croises : Souris, petite sœur. Je filme.
`},
{mots:/augmentation|salaire|cinq francs|patron|bureau|travail|radin|avare|ch[ôo]mage|emploi/i,genre:'comedie',musique:'malice',titre:'L’augmentation',fin:'Ton patron fait pareil ?',roles:{A:'h patron',B:'j apprenti',C:'f fatim',D:'h tonton'},texte:`
#bureau jour zoom | A fier explique, B content repos, C content repos
A fier leve : Mes chers employés, j’ai une grande nouvelle : augmentation pour tous !
B rire victoire crie : Enfin ! Patron, tu es un père pour nous ! > A fier croises
#bureau jour choc | A fier tient enveloppe, C choc repos | titre=Cinq francs ?!;bruit=rate
C choc compte billets : Cinq francs ? Cinq francs… par heure ?
A fier explique : Par mois. Ne gaspillez pas, hein. > C rage hanches
#*bureau jour zoom | B triste repos, C malin chuchote
B triste explique : Avec cinq francs, on achète quoi ?
C malin explique chuchote : Rien. Mais avec cinq francs, on peut lui rendre la monnaie. > B content pouce
#**bureau jour zoom | D rire explique, B gene repos
D rire explique : De mon temps, on payait le patron pour venir travailler !
B gene chuchote chuchote : Ne lui donne pas d’idées, tonton !
#*bureau soir zoom | A content assis, B content >, C content >
A content explique : Il fait chaud. Allumez le climatiseur.
B malin croises : Le climatiseur, c’est cinq francs l’heure, patron. > A choc joues
#bureau soir zoom | A rage panique, C fier compte billets
A panique explique : L’eau, cinq francs ! La chaise, cinq francs ! La porte, cinq francs !
C fier compte gros : En une journée, tu nous dois déjà deux salaires. On signe où ? > A triste facepalm
`},
{mots:/coupure|courant|lumi[èe]re|enveloppe|disparu|vol[ée]?\b|voleur/i,genre:'suspense',musique:'suspense',titre:'Dans le noir',fin:'Tu avais deviné ?',roles:{A:'f tantie',B:'h djo',C:'e petite',D:'h tonton'},texte:`
#salon nuit zoom | A content montre enveloppe, B content repos, D content repos | bandeau=20 h 14
A content montre : L’argent du loyer est là. Demain matin, je paie.
B content explique : Cache bien ça, tantie. Les murs ont des yeux.
#salon nuit choc | A choc joues, B choc repos, D soupcon repos | titre=Plus rien !;bruit=tension
A rage accuse crie : La lumière revient, et l’enveloppe n’est plus là ! Personne ne sort ! > B panique stop
B gene explique : Pourquoi tout le monde me regarde, moi ?
#*salon nuit zoom | D serieux pense, B colere poing
D serieux explique : Dans le noir, j’ai entendu des pas. Légers. Très légers.
B colere accuse : Voilà ! Moi, je marche comme un éléphant ! > D soupcon croises
#**salon nuit zoom | A soupcon hanches, D gene repos
A soupcon pointe : Tonton, et cette bosse dans ta poche ?
D gene montre cuisse : C’est… une cuisse de poulet. J’ai eu peur de manquer.
#*chambre nuit zoom | C malin repos, B soupcon >
B soupcon hanches : {C}, tu ne dors pas ? Et pourquoi ton lit fait du bruit ?
C gene epaules : C’est… la musique de mon rêve. > B soupcon croises
#salon nuit zoom | C triste tient enveloppe, A choc repos, D peur repos
C triste tient : J’ai pris l’enveloppe. Le monsieur du loyer a dit qu’il revenait ce soir… avec des amis.
A choc joues : Quel monsieur ? Je n’ai jamais donné l’heure à personne.
D peur chuchote chuchote gros : Alors… qui a coupé le courant ? > A peur recule
`},
{mots:/bulletin|note|calcul|deux sur vingt|[ée]cole|ma[îi]tresse/i,genre:'comedie',musique:'malice',titre:'Deux sur vingt',fin:'Ta pire note, c’était combien ?',roles:{A:'e petit',B:'f tantie',C:'h tonton',D:'e junior'},texte:`
#salon jour choc | B choc montre cahier, A gene repos | titre=2 sur 20 ?!;bruit=choc
B rage montre crie : Deux sur vingt en calcul ! Explique-moi ça ! > A panique panique
A gene explique : La maîtresse manquait d’encre. Elle n’a pas fini le chiffre.
#*salon jour zoom | C serieux explique, A content repos
C serieux explique : Doucement. Le petit a peut-être un don caché.
A content explique : Oui ! En récréation, j’ai vingt sur vingt ! > C rire ventre
#salon jour zoom | B soupcon croises, A gene pense
B soupcon croises : Si j’ai dix mangues, et que tu en manges sept, il me reste quoi ?
A reflechit compte : Il te reste… un problème, tantie. Moi, j’en veux encore. > B rage hanches
#**cour jour travelling | D fier explique, A triste repos
D fier explique : Je peux t’aider. Une leçon, un beignet.
A blase compte : Donc cinq leçons, cinq beignets. … Mais je sais compter !
#*salon soir zoom | B content lit cahier, A fier repos | bandeau=Un mois plus tard
B choc lit : Dix-huit sur vingt ?! C’est vraiment toi ?
A fier croises : J’ai compris. Je compte tout en beignets. > B content joues
#salon soir zoom | C malin lit cahier, A gene repos, B soupcon repos
C malin montre cahier : Joli bulletin. Mais dis-moi… depuis quand tu t’appelles {D} ? > B rage hanches
A panique recule gros : C’est… mon nom d’artiste !
`},
{mots:/addition|riche|restaurant|maquis|payer|l.argent n.est pas/i,genre:'comedie',musique:'maquis',titre:'L’addition',fin:'Tag ton ami qui fait ça !',roles:{A:'h djo',B:'f go',C:'f voisine',D:'h costaud'},texte:`
#maquis soir zoom | A fier croises, B content repos | bandeau=Maquis Le Bon Coin
A fier explique : {B}, commande tout. L’argent, ce n’est pas un problème.
B rire leve : Alors poisson braisé, poulet, et trois jus ! > A gene repos
#*maquis soir zoom | A gene chuchote, C content repos
A gene chuchote chuchote : Tantie, tu fais crédit, non ? Je suis un habitué.
C blase pointe : Tu vois le mur ? C’est ta photo, là. « Ne plus servir. » > A choc joues
#maquis nuit choc | C malin tient enveloppe, A choc repos | titre=35 000 francs;bruit=caisse
C malin tient : Voilà l’addition. Trente-cinq mille. > A choc joues
A panique appel telephone crie : Allô ? Allô ? Le réseau est coupé, hein !
#*maquis nuit zoom | B blase croises, A gene epaules
B blase pointe : {A}… ton téléphone est en plastique.
A gene explique : C’est… un modèle très léger. > B blase facepalm
#**maquis nuit zoom | D serieux croises, A panique repos
D serieux croises : Il y a deux solutions. Tu paies, ou tu fais la vaisselle.
A triste supplie : Il y a combien d’assiettes ?
#maquis nuit zoom | A fatigue repos assiette, B content repos >
B content explique : J’ai payé ma part. Et j’ai laissé un pourboire au plongeur. > A choc repos
A amour explique gros : Le plongeur finit à minuit. Il est libre demain.
`},
{mots:/amoureux|n.ose pas|timide|serge|costaud/i,genre:'romance',musique:'highlife',titre:'Le cœur du costaud',fin:'Il a bien fait d’attendre ?',roles:{A:'h costaud',B:'f voisine',C:'h djo',D:'e princesse'},texte:`
#marche jour zoom | A amour repos, B content repos
B content explique : {A}, tu achètes encore des tomates ? C’est la cinquième fois aujourd’hui !
A gene explique : Je… j’aime beaucoup… les tomates. > B rire repos
#*rue jour zoom | C rire ventre, A gene repos sac
C rire explique : Toi, tu soulèves un taxi, et tu as peur d’une femme ?
A gene facepalm : Le taxi, il ne me regarde pas dans les yeux.
#cour soir zoom | A gene explique, C content pouce
C content explique : Répète après moi : « {B-}, tu me plais. »
A panique explique : « {B-}… un kilo de tomates. » > C blase facepalm
#**cour soir travelling | A triste repos, D content explique
D content explique : Moi, quand j’aime quelqu’un, je lui donne mon goûter.
A reflechit pense : Ton goûter… Petite, tu es un génie !
#*marche soir zoom | A gene tient assiette, B choc repos
A gene tient assiette : J’ai cuisiné. C’est… une sauce tomate.
B amour repos : Avec toutes les tomates que tu m’as achetées ? > A gene repos
#marche soir zoom | B amour explique, A choc repos | bruit=coeur
B malin explique : Tu sais, {A}… je ne vends pas de tomates le mardi.
A choc explique : Mais… tu es là tous les mardis.
B amour repos gros : Oui. Depuis que toi, tu viens. > A pleure joues
`},
{mots:/revient|vingt ans|retour|quelqu.un l.attend|exil|voyage/i,genre:'drame',musique:'triste',titre:'Le retour',fin:'Vingt ans, c’est trop tard ou pas ?',roles:{A:'h tonton',B:'f tantie',C:'j apprenti',D:'f prisca'},texte:`
#gare soir zoom | A triste repos sac, C content repos | bandeau=Vingt ans après
C content explique : Bonne arrivée, le vieux ! Tu vas où ?
A triste explique : À la cour au manguier. Si elle existe encore. > C choc repos
#*rue soir travelling | A triste repos sac, D soupcon repos
D soupcon explique : Vous cherchez qui, tonton ?
A gene explique : Une femme qui vendait de l’alloco. Elle riait très fort. > D choc repos
#cour soir zoom | A gene repos sac, B serieux hanches
B serieux hanches : Vingt ans. Tu avais dit : « Je reviens après la pluie. »
A triste supplie : Il a beaucoup plu, là-bas. > B colere croises
#**cour jour zoom | A content explique, B rire repos | bandeau=Vingt ans plus tôt
B rire explique : Ramène-moi une robe bleue, et des nouvelles !
A content salue : Je te ramène toute la boutique !
#*cour nuit zoom | B colere accuse, A triste repos
B colere accuse : Pas une lettre. Pas un appel. J’ai cru que tu étais mort !
A pleure explique : J’avais honte. Je n’avais rien gagné. > B triste repos
#cour nuit zoom | A gene tient sac, B triste repos, D choc >
A gene tient : La robe bleue. Je l’ai achetée la première semaine.
B pleure repos gros : {D}… viens saluer. C’est ton père. > D choc joues
`},
{mots:/examen|\bcl[ée]\b|salle de classe|bac\b|dipl[ôo]me/i,genre:'suspense',musique:'suspense',titre:'La clé dans le sac',fin:'Elle a eu raison ou tort ?',roles:{A:'e petite',B:'e junior',C:'h patron',D:'f voisine'},texte:`
#cour jour zoom | C colere hanches, D panique repos | bandeau=7 h 45 • Jour d’examen
C colere accuse crie : La salle est fermée, et la clé a disparu ! > D panique panique
D panique explique : Cent élèves attendent dehors. On fait quoi ?
#cour jour choc | A choc montre cle, B choc repos | titre=La clé !;bruit=tension
A panique chuchote chuchote : {B}… regarde. Elle est dans mon sac.
B choc joues : Mais comment elle est arrivée là ?! > A peur epaules
#*cour jour zoom | A peur repos, B serieux explique
A peur explique : Si je la rends, ils vont dire que je l’ai volée.
B serieux explique : Et si tu la gardes, cent élèves perdent leur année.
#**rue jour travelling | A triste repos, D soupcon hanches
D soupcon hanches : Pourquoi tu serres ton sac comme ça, ma petite ?
A gene recule : Pour rien, madame. Il a… froid.
#*cour jour zoom | A serieux tient cle, C choc repos
A serieux tient : Monsieur, voilà la clé. Je ne sais pas qui l’a mise là. > C soupcon croises
C soupcon explique : Tu sais ce que tu risques ?
#classe jour zoom | A content repos, B gene repos | bandeau=Une heure plus tard
B gene explique : {A}… c’est moi qui l’ai cachée. J’avais peur de l’examen. > A choc joues
A serieux croises gros : Je sais. J’ai reconnu ton porte-clés.
`},
{mots:/re[çc]oit un appel|appel anonyme|je sais ce que|hier soir|inconnu|menace|t[ée]l[ée]phone sonne/i,genre:'suspense',musique:'suspense',titre:'Je sais ce que tu as fait',fin:'Qui appelle, selon toi ?',roles:{A:'f go',B:'h djo',C:'f voisine',D:'h costaud'},texte:`
#chambre nuit zoom | A peur appel telephone | bandeau=23 h 07;bruit=telephone
A soupcon appel : Allô ? Qui est à l’appareil ?
narrateur neutre repos chuchote : Je sais ce que tu as fait hier soir.
#cour jour zoom | A peur explique, B gene repos
A peur explique : Quelqu’un nous a vus, {B}. Quelqu’un sait tout !
B panique panique : Je t’avais dit de fermer le portail ! > A colere croises
#*rue soir zoom | D soupcon croises, A gene repos >
D soupcon croises : Tu as l’air fatiguée. Tu étais où, hier soir ?
A gene explique : Chez moi. Je dormais. Toute seule. Très fort. > D soupcon pense
#**maquis soir zoom | B peur chuchote, A colere repos
B peur chuchote chuchote : Et si on avouait ? On dirait que c’était un accident.
A rage accuse : Un accident ? Avec deux cuillères ?
#*chambre nuit choc | A panique appel telephone | bruit=telephone
A panique appel : Qu’est-ce que vous voulez ? De l’argent ?
narrateur neutre repos chuchote : Non. Je veux… la recette.
#cour nuit zoom | C serieux croises, A choc repos, B gene repos
C serieux hanches : Alors, comme ça, on entre chez moi, et on finit mon gâteau ? > A choc joues
A gene supplie : Tantie… il était tellement bon.
C malin croises gros : Je sais. Demain, vous le vendez pour moi au marché. Tous les deux. > B triste facepalm
`},
{mots:/mariage|mari[ée]e?|dot|fianc|[ée]pouse/i,genre:'comedie',musique:'highlife',titre:'Le jour du mariage',fin:'Tu aurais dit oui, toi ?',roles:{A:'f fatim',B:'h djo',C:'h tonton',D:'f tantie'},texte:`
#villa soir zoom | A content repos, B fier repos, C content explique, D colere repos | bandeau=Le grand jour
C content explique : Si quelqu’un est contre ce mariage, qu’il parle maintenant.
D rage leve crie : Moi ! Il me doit encore six mille francs ! > B choc joues
#*villa soir zoom | B gene chuchote, D rage hanches
B gene chuchote chuchote : Tantie, pas aujourd’hui ! Je te paie avec les cadeaux.
D soupcon croises : Quels cadeaux ? Il y a douze cuvettes et un coq. > B triste facepalm
#villa soir zoom | A soupcon hanches, B panique repos
A soupcon hanches : Six mille francs ? Tu m’avais dit que tu n’avais pas de dettes.
B gene compte : Pas de dettes… en euros. > A rage croises
#**villa nuit travelling | C malin compte, A colere repos
C malin explique : Ma fille, un homme sans dette, c’est un homme sans amis.
A blase croises : Alors {B:il|elle} a beaucoup, beaucoup d’amis.
#*villa nuit zoom | A serieux explique, B triste repos
A serieux explique : Je te pose une question. Une seule. Pourquoi tu veux m’épouser ?
B amour explique : Parce que quand je mens, tu le vois. Et tu restes. > A choc repos
#villa nuit zoom | A amour explique, B amour repos, D content repos | effets=confettis
A amour explique : D’accord. Oui. Mais c’est moi qui tiens la caisse. > B rire victoire
D malin tient enveloppe gros : Parfait. Alors, madame la caisse… voilà ma facture. > A choc facepalm
`},
{mots:/match|foot|ballon|penalty|but\b|[ée]quipe|coupe/i,genre:'comedie',musique:'highlife',titre:'Le penalty',fin:'Quel est ton joueur préféré du quartier ?',roles:{A:'h apprenti',B:'h costaud',C:'e petit',D:'h tonton'},texte:`
#rue jour zoom | A panique repos ballon, B serieux croises | bandeau=Quartier contre quartier • 89e minute;bruit=arbitre
A panique explique : Si je marque, on gagne la coupe. Si je rate, je déménage.
B serieux explique : Respire. Et surtout, tire fort. > A peur repos
#*rue jour zoom | D fier explique, A gene repos ballon
D fier explique : En soixante-douze, j’ai tiré un penalty. Le ballon n’est jamais redescendu.
A choc explique : Tonton, tu avais raté, alors ! > D gene epaules
#rue jour choc | A fier leve, C fier hanches | titre=Tiiire !;bruit=sifflet_monte
A serieux explique : Attention… c’est qui, dans les buts ?
C malin leve : C’est moi. Et tu me dois encore deux beignets, {A}. > A choc joues
#*rue jour zoom | A panique chuchote, C malin croises
A panique chuchote chuchote : Quatre beignets, et tu plonges à gauche.
C reflechit compte : Six. Et un jus. > A triste pouce
#**rue jour travelling | B soupcon croises, D soupcon repos
B soupcon explique : Pourquoi ils parlent aussi longtemps, ces deux-là ?
D malin explique : C’est de la tactique, mon fils.
#rue soir zoom | A choc panique, C fier leve ballon, B rage accuse | bruit=bravo
B rage accuse crie : À gauche ! Il a plongé à gauche, et toi tu as tiré à gauche ! > A pleure facepalm
C fier explique gros : Un accord, c’est un accord. Il a où, mon jus ?
`},
{mots:/loyer|propri[ée]taire|bailleur|expuls|retard de/i,genre:'comedie',musique:'malice',titre:'Le propriétaire est là',fin:'Tu te caches où, toi, le premier du mois ?',roles:{A:'h djo',B:'h patron',C:'e yao',D:'f go'},texte:`
#salon jour choc | A panique chuchote, C content repos | bandeau=Le premier du mois;bruit=tamtam
A panique chuchote chuchote : C’est le propriétaire ! Dis-lui que je ne suis pas là. > C content pouce
#rue jour zoom | B serieux hanches, C content salue
B serieux hanches : Petit, ton grand frère est là ?
C content explique : Il a dit de dire qu’il n’est pas là. > B soupcon croises
#*salon jour zoom | A choc facepalm, D rire ventre
D rire explique : Bravo ! Même un perroquet t’aurait mieux défendu.
A panique panique : Je vais me cacher dans l’armoire !
#**salon jour zoom | B soupcon hanches, D gene repos
B soupcon explique : Bizarre. L’armoire vient de tousser.
D gene explique : C’est… du vieux bois. Il est enrhumé. > B blase croises
#*salon jour zoom | A gene repos, B colere hanches | bruit=rate
B colere accuse : Trois mois, {A} ! Trois mois que tu as « oublié ton portefeuille » !
A gene supplie : Patron, je l’ai cherché partout. Même chez vous. > B rage poing
#salon jour zoom | B content tient enveloppe, A choc repos, D malin repos
B content tient : Calme-toi. Je venais te rendre ta caution. J’ai vendu la maison. > A choc joues
A choc joues : Vendue ? À qui ?
D malin croises gros : À moi. Et moi, je n’oublie jamais le premier du mois.
`},
{mots:/buzz|tiktok|c[ée]l[èe]bre|\bstar\b|influenc|vues|chanteur|artiste|\bchien\b/i,genre:'comedie',musique:'malice',titre:'Le buzz',fin:'Partage, sinon il pleure.',roles:{A:'h apprenti',B:'f grace',C:'h tonton',D:'chien'},texte:`
#rue jour zoom | A fier micro micro, B content telephone telephone
A fier micro crie : Aujourd’hui, je deviens célèbre ! Je saute par-dessus trois tables !
B blase telephone : Hier, tu as raté une chaise. > A gene repos
#*cour jour zoom | C soupcon croises, A fier explique
C soupcon explique : De mon temps, pour être célèbre, il fallait savoir faire quelque chose.
A fier explique : Tonton, maintenant, il suffit de tomber. > C choc repos
#rue jour choc | A panique cours >>, B choc telephone telephone | onomatopee=PAF !;bruit=paf
A panique leve crie : Je suis vivant ! Dis-moi que tu as filmé !
B gene telephone : Euh… j’étais en mode photo. > A pleure facepalm
#**cour soir zoom | D malin repos, A triste repos | bruit=aboie
D malin explique : Moi, je bâille, et tout le monde me trouve mignon.
A triste facepalm : La vie est injuste.
#*cour soir zoom | B choc telephone telephone, A content >>
B choc telephone : Viens voir ! Un million de vues en deux heures !
A rire victoire crie : Ma chute ! Je le savais ! Je suis une star ! > B gene repos
#cour soir zoom | B gene explique, A choc repos, D fier repos
B gene explique : Pas toi. Le chien, derrière. Il a mangé ton goûter pendant que tu volais. > A choc joues
D fier hanches gros : Pour les autographes, c’est la patte droite.
`},
{mots:/t[ée]l[ée]phone|portable|mot de passe|\bcode\b|fouill|jalou/i,genre:'romance',musique:'malice',titre:'Le code du téléphone',fin:'Tu donnes ton code, toi ?',roles:{A:'f prisca',B:'h djo',C:'f fatim',D:'e petite'},texte:`
#salon soir zoom | A soupcon croises, B gene telephone telephone
A soupcon croises : Depuis quand tu souris à ton téléphone ? Donne-moi le code.
B panique recule : Le code ? Quel code ? Il n’y a pas de code ! > A soupcon hanches
#*maquis soir zoom | A colere explique, C malin repos
C malin explique : Un homme qui cache son téléphone, c’est comme une marmite qui fume.
A colere poing : Ce soir, je soulève le couvercle.
#chambre nuit zoom | A malin telephone telephone, D content >
A serieux chuchote chuchote : Sa date de naissance ? Non. Le nom de sa moto ? Non.
D content explique : Tata, le code, c’est ton anniversaire. > A choc joues
#**chambre nuit travelling | A choc repos, D malin croises
A gene explique : Mon anniversaire ? Et comment tu le sais, toi ?
D malin compte : Je joue dessus tous les soirs. C’est deux cents francs la minute.
#*chambre nuit choc | A choc telephone telephone | titre=« Mon amour » ?!;bruit=tension
A rage lit telephone : « Mon amour, tout est prêt pour samedi. » Samedi ?! Avec qui ?!
#salon nuit zoom | A rage accuse, B choc repos >
A rage accuse crie : C’est qui, « mon amour » ?! > B gene joues
B gene montre telephone : C’est… le gérant du maquis. Il s’appelle Monamour Koffi. Samedi, c’est ta fête surprise.
A pleure facepalm gros : Oh non. Fais comme si je ne savais rien, d’accord ? > B blase croises
`},
{mots:/tontine|cotis|caisse|tr[ée]sori/i,genre:'suspense',musique:'suspense',titre:'La tontine',fin:'Tu lui confies ton argent, toi ?',roles:{A:'f tantie',B:'f voisine',C:'f go',D:'h patron'},texte:`
#cour jour zoom | A serieux hanches, B gene repos, C soupcon repos | bandeau=Jour de tontine
A serieux explique : C’est mon tour. Trois cent mille francs. Où est la caisse ? > B gene repos
B gene explique : La caisse… va très bien. Elle se repose.
#cour jour choc | A rage accuse, B panique stop, C soupcon repos | titre=Où est l’argent ?;bruit=choc
A rage accuse crie : {B} ! Ouvre cette boîte devant tout le monde !
B panique stop : Doucement ! J’ai juste… prêté un petit peu. > C choc joues
#*rue jour zoom | C soupcon explique, A colere poing
C soupcon explique : Elle a prêté à qui ? Elle ne prête même pas son balai !
A colere explique : Suis-la. Ce soir, on saura. > C serieux pouce
#**marche soir zoom | B peur chuchote, D serieux croises | bruit=tension
B peur chuchote chuchote : Il me faut l’argent demain. Elles ont compris.
D serieux croises : Encore une nuit. Tu as promis de ne rien dire.
#*cour nuit zoom | C choc explique, A choc repos
C choc explique : Elle donnait notre argent à {D} ! Je l’ai vue de mes yeux !
A rage menace louche : Demain matin, je sors la grande louche. > C peur recule
#cour jour zoom | B content repos, D content explique, A choc repos | effets=confettis
D content explique : Mesdames, voilà votre magasin. J’ai signé hier. {B-} voulait la surprise. > A choc joues
A gene explique : Un magasin ? À nous toutes ?
B malin croises gros : Oui. Et la louche, on la range où, ma sœur ? > A gene facepalm
`},
{mots:/h[ée]ritage|testament|grand-p[èe]re|fun[ée]railles|notaire/i,genre:'drame',musique:'triste',titre:'L’héritage',fin:'Et toi, tu aurais choisi quoi ?',roles:{A:'h tonton',B:'h patron',C:'f go',D:'h apprenti'},texte:`
#salon jour zoom | A serieux lit enveloppe, B content repos, C triste repos | bandeau=Chez la famille
A serieux explique : Le vieux a laissé deux choses. Une maison, et une boîte fermée.
B content leve : La maison, c’est pour moi. Je suis l’aîné ! > C blase repos
#*salon jour zoom | C triste explique, B fier croises
C triste explique : Prends la maison. Moi, je veux la boîte. Elle sent son tabac.
B rire ventre : Une vieille boîte ? Garde-la, ma petite sœur !
#cour soir zoom | D malin explique, B fier repos
D gene explique : Patron, la maison… le toit est tombé hier. > B choc joues
B rage accuse crie : Comment ça, tombé ?!
#**cour soir travelling | B colere pense, D soupcon repos
B colere explique : La boîte ! Il a caché l’argent dans la boîte !
D soupcon explique : Vous venez de la donner, patron.
#*chambre nuit zoom | C pleure lit enveloppe | bruit=grillons
C pleure lit : « À celui qui choisira le souvenir : regarde sous le manguier. »
#cour nuit zoom | C content tient sac, B gene repos >
B gene supplie : Petite sœur… tu as trouvé beaucoup ?
C content explique : Assez pour réparer ton toit. > B choc repos
B pleure pleure_yeux gros : Après ce que je t’ai dit ? Pourquoi ?
`},
{mots:/r[êe]ve|loto|gagn[ée]|million|ticket|chance/i,genre:'comedie',musique:'highlife',titre:'Le ticket gagnant',fin:'Tu ferais quoi avec dix millions ?',roles:{A:'h tonton',B:'f tantie',C:'h djo',D:'e petit'},texte:`
#salon jour choc | A choc leve journal, B soupcon hanches | titre=Dix millions !;bruit=tada
A rire leve crie : J’ai gagné ! Dix millions ! Regarde les numéros !
B choc joues : Mon chéri ! Mon trésor ! Mon petit bœuf aux carottes ! > A content repos
#*salon jour zoom | B content explique, A soupcon repos
A soupcon explique : Hier, tu m’appelais « vieux parasol ».
B amour explique : Un parasol en or, mon amour !
#rue jour zoom | C content salue >>, A fier repos
C content salue : Papa ! Tu te souviens de moi ? Ton fils préféré !
A soupcon croises : Tu es le fils du voisin. > C gene epaules
#**cour jour travelling | A fier assis, C content balaie balai, B content tient assiette
A fier explique : Un peu plus à gauche, le balai. Et mon jus, il arrive ?
C content balaie : Tout de suite, papa millionnaire !
#*salon soir zoom | A panique repos, B soupcon hanches
A panique explique : Le ticket ! Il était dans ma poche, le ticket !
B choc explique : Ta chemise ? Je l’ai lavée ce matin, mon trésor. > A choc panique
#salon soir zoom | D content repos, A pleure facepalm, B rage hanches
D content explique : Tonton, le journal que tu lisais… c’est celui de l’année dernière. > A choc joues
B rage croises gros : Vieux parasol. Va laver l’assiette.
`}
];
