// Les décors peints : nom, intérieur ou non, lumières de nuit [x, y, z, rayon, couleur]
export const DECORS={
 maquis:{nom:'Maquis',lampes:[[-4,2.4,-5.4,2.6],[-2.85,3,.9,1.1],[0,3,.9,1.1],[2.75,3,.9,1.1],[4.4,3.1,-5.2,1.5],[6.2,3.3,-1.2,1.5],[9.8,3.4,-20,3]]},
 villa:{nom:'Villa et piscine',horizon:.43,lampes:[[-8.8,1.5,-10,3.4],[-6.2,1.5,-10,3.4],[-3.6,1.5,-10,3.4],[-4.2,4.7,-10.8,2.6],[0,0,-6.2,4,'90,190,230'],[4,0,-6.2,4,'90,190,230']]},
 cour:{nom:'Cour commune',lampes:[[-2.6,2.3,-4.5,2.2],[4.2,2.3,-5.1,2.2],[-2.9,.3,-1.7,1.0,'255,120,40']]},
 rue:{nom:'Rue',lampes:[[-6.6,2.5,-5.6,2.4],[-1.3,2.6,-6,2.2],[6.9,2.5,-5.7,2.4,'120,235,160'],[-3.2,1.8,-4,1.6],[4.0,.7,-1.6,1.2]]},
 salon:{nom:'Salon',interieur:true,recul:9.2,lampes:[[0,2.8,-1.2,3.6],[2.05,.9,-2.9,1.5,'110,170,255']]},
 cuisine:{nom:'Cuisine',interieur:true,recul:9.2,lampes:[[0,2.8,-1.2,3.6]]},
 chambre:{nom:'Chambre',interieur:true,recul:9.2,lampes:[[-3.45,1,-2.9,2.6]]},
 classe:{nom:'Salle de classe',interieur:true,recul:9.4,lampes:[[0,3,-1.2,3.8]]},
 bureau:{nom:'Bureau',interieur:true,horizon:.62,recul:9.4,lampes:[[0,2.9,-1.2,3.6]]},
 marche:{nom:'Marché',lampes:[[-3.5,2,-2.6,1.8],[3.4,2,-2.8,1.8],[0,2,-4.8,1.8]]},
 gare:{nom:'Gare de gbakas',lampes:[[.3,4.3,-6.7,3],[-1.6,.8,-3.4,1.4],[2.2,.8,-4.2,1.4]]}
};
