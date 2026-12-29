// Démarrage de Yobou Toons
import{$,annonce}from'./dom.js';import{accueil,montrerAccueil,rangMiens}from'./accueil.js';import{studio,montrer,lecteur}from'./studio.js';import{creer,plume}from'./creation.js';import{credits}from'./feuilles.js';import{E,quand}from'./etat.js';import*as stock from'./stock.js';import{fermerEdition}from'./edition.js';import{brancherPhotos}from'./film.js';import{ajouterPhoto,visagePhoto}from'./photo.js';
const police=Promise.all(['20px Anton','20px Bangers','italic 700 20px "Barlow Condensed"','800 20px Montserrat'].map(f=>document.fonts.load(f).catch(()=>{})));
brancherPhotos(visagePhoto);
const ouvrirEp=async(ep,o)=>{montrerAccueil(false);await police;await montrer(ep,o)};
const retour=()=>{$('studio').hidden=true;montrerAccueil(true);rangMiens(ouvrirEp);scrollTo(0,0)};
studio({retour});
accueil({creer,credits,photo:ajouterPhoto,ouvrirEp,ouvrirExemple:ep=>ouvrirEp(JSON.parse(JSON.stringify(ep)),{exemple:true,jouer:true})});montrerAccueil(true);
quand(q=>{if(q==='garde'&&!$('accueil').hidden)rangMiens(ouvrirEp)});
plume();stock.menage();
// si une nouvelle version recharge la page, on revient au même endroit
const chaud=self.claude?.hot;chaud?.snapshot?.(()=>({ep:!$('studio').hidden&&E.ep?JSON.parse(JSON.stringify(E.ep)):null,ex:E.exemple,t:lecteur?.t||0}));
const reprendre=async d=>{if(!d?.ep)return;await ouvrirEp(d.ep,{exemple:d.ex});lecteur.aller(d.t||0)};
if(chaud?.ready)chaud.ready(reprendre);else if(chaud?.data)reprendre(chaud.data);
addEventListener('unhandledrejection',e=>console.warn('promesse',e.reason?.message||e.reason));
self.yobou={E,montrer:ouvrirEp,lecteur:()=>lecteur};
// le bouton « retour » du téléphone : ferme ce qui est ouvert, un étage à la fois ; rend faux quand on est à l'accueil
self.yobouRetour=()=>{const d=[...document.querySelectorAll('dialog[open]')].at(-1);if(d){if(d.dispatchEvent(new Event('cancel',{cancelable:true})))d.close();return true}if(!$('fabrique').hidden)return true;if(!$('panneau').hidden){fermerEdition();return true}if(!$('studio').hidden){$('s-retour').click();return true}return false};
