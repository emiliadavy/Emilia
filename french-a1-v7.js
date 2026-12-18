/* French translations aligned by stable lesson ID, checked at startup. */
function addFrench(level,raw){for(const row of raw.trim().split('\n')){const [id,...fr]=row.split('|');const c=COURSE.find(c=>c.id===id&&c.level===level);if(!c||fr.length!==c.items.length||fr.some(x=>!x.trim()))throw Error('French alignment: '+id+' '+fr.length);c.items.forEach((i,j)=>i.text.fr=fr[j])}}
addFrench('A1',`
school|professeur|élève|livre|cahier|stylo|crayon|bureau|tableau noir|ouvre le livre|J’ai une question.
body|tête|œil|oreille|nez|bouche|main|bras|jambe|pied|Touche ton nez.
jobs|médecin|enseignant|cuisinier|chauffeur|infirmier|ingénieur|artiste|agriculteur|Je travaille dans un magasin.|Que fais-tu dans la vie ?
fruit|fraise|orange|raisin|poire|citron|carotte|tomate|pomme de terre|oignon|J’aime les fraises.
weather|printemps|été|automne|hiver|neige|vent|nuage|chaud|froid|Il pleut.
transport|voiture|bus|train|avion|vélo|bateau|taxi|moto|billet|Je prends le bus.
town|magasin|banque|hôpital|école|bibliothèque|pharmacie|cinéma|marché|bureau de poste|Où est la banque ?
actions|manger|boire|dormir|marcher|courir|lire|écrire|écouter|parler|Je lis tous les jours.
feelings|heureux|triste|fatigué|en colère|avoir faim|avoir soif|inquiet|surpris|avoir peur|Je me sens très bien.
breakfast|œuf|beurre|confiture|pain grillé|céréales|yaourt|thé|jus|tasse|Je bois du thé le matin.
furniture|canapé|table|lampe|armoire|étagère|miroir|tapis|bureau|horloge|La lampe est sur la table.
directionsbasic|gauche|droite|tout droit|près|loin|ici|là-bas|à l’intérieur|dehors|Tourne à droite ici.
shapes|cercle|carré|triangle|rectangle|étoile|grand|petit|long|court|C’est un petit cercle.
countries|Italie|Angleterre|Russie|Espagne|France|Allemagne|anglais|italien|russe|Je viens de France.
sports|football|tennis|basket-ball|volley-ball|natation|course à pied|cyclisme|boxe|équipe|Je joue au tennis.
bathroom|savon|serviette|brosse à dents|dentifrice|shampoing|peigne|douche|lavabo|lave-toi les mains|Je me brosse les dents.
calendar|mardi|mercredi|jeudi|vendredi|samedi|dimanche|janvier|juin|décembre|Aujourd’hui, c’est vendredi.
phone|téléphone|message|appel|photo|numéro|chargeur|écran|mot de passe|Appelle-moi, s’il te plaît.|Envoie-moi un message.
petscare|animal de compagnie|collier|laisse|gamelle|cage|nourrir le chien|promener le chien|eau propre|Mon chat dort.|J’aime mon animal de compagnie.
`);
