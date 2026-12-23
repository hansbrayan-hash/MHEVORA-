import { SEANCE_PHYSIQUE_MESURES_CHIFFRES_SIGNIFICATIFS } from '@/content/seances/physique-mesures-chiffres-significatifs';
import { SEANCE_PHYSIQUE_MESURES_ERREURS } from '@/content/seances/physique-mesures-erreurs';
import { SEANCE_PHYSIQUE_MESURES_INCERTITUDES_AB } from '@/content/seances/physique-mesures-incertitudes-ab';
import { SEANCE_PHYSIQUE_MESURES_INCERTITUDES_ELARGIES } from '@/content/seances/physique-mesures-incertitudes-elargies';
import { SEANCE_PHYSIQUE_MESURES_UNITES_SI } from '@/content/seances/physique-mesures-unites-si';
import { SEANCES_PHYSIQUE } from '@/content/seances/physique';
import { erreurDeSeance } from './erreurDeSeance';
import { TEXTES_ERREURS_PHYSIQUE } from './erreursTextesPhysique';
import type { Erreur } from './erreurs';

/**
 * Erreurs fréquentes déclarées par les séances de physique (même principe que erreursSeancesE.ts) : détection, preuve
 * de correction et source sont lues dans la séance ; les textes d'analyse sont rédigés par MHÉVORA, à relire.
 */

// ─── Mesures : unités SI ───
const UNITES = SEANCE_PHYSIQUE_MESURES_UNITES_SI;
const MESURES_UNITES: Erreur[] = [
  erreurDeSeance(UNITES, 'sens-3-6', {
    categorie: 'mesure-grandeurs',
    natures: ['procedure'],
    description: 'Multiplier par 3,6 au lieu de diviser pour convertir des km/h en m/s : 54 km/h donné comme 194,4 m/s.',
    raisonnementErrone: 'Le facteur 3,6 serait à appliquer dans n’importe quel sens, ou « plus grand » semblerait plus juste.',
    difficulte: 'Le m/s est une unité plus grande que le km/h ; le nombre doit donc diminuer, ce qui n’est pas intuitif.',
    bonneDemarche: 'Écrire la distance en mètres et la durée en secondes, puis diviser ; raccourci : ÷ 3,6.',
    strategie: 'Revenir à 1 km/h = 1000 m en 3600 s, puis contrôler l’ordre de grandeur (une marche ≈ 1,4 m/s).',
    niveau: 'application',
    critere: 'Les vitesses converties en m/s sont plus petites que les mêmes en km/h, avec le bon facteur.',
    justification: 'Un résultat exactement 3,6² fois trop grand (194,4 au lieu de 15) montre une multiplication par 3,6.',
  }),
  erreurDeSeance(UNITES, 'prefixe', {
    categorie: 'mesure-grandeurs',
    natures: ['procedure'],
    description: 'Multiplier par 1000 au lieu de diviser pour passer à une unité plus grande : 250 g donné comme 250 000 kg.',
    raisonnementErrone: 'Le préfixe « kilo » ferait penser à « multiplier par 1000 », quel que soit le sens de la conversion.',
    difficulte: 'Quand l’unité grandit, le nombre diminue : le sens de l’opération dépend du sens de la conversion.',
    bonneDemarche: 'Écrire l’égalité entre unités (1 kg = 1000 g), puis diviser ou multiplier selon le sens.',
    strategie: 'Faire écrire l’égalité 1 kg = 1000 g avant la conversion et vérifier que le nombre a diminué.',
    niveau: 'application',
    critere: 'Les conversions vers une unité plus grande donnent un nombre plus petit, avec le facteur juste.',
    justification: 'Un résultat 10⁶ fois trop grand montre une multiplication à la place d’une division.',
  }),
];


// ─── Mesures : erreurs systématiques et aléatoires ───
const ERREURS_MESURE = SEANCE_PHYSIQUE_MESURES_ERREURS;
const MESURES_ERREURS: Erreur[] = [
  erreurDeSeance(ERREURS_MESURE, 'repeter-tout', {
    categorie: 'protocole-experimental',
    natures: ['conception-erronee'],
    description: 'Croire que répéter une mesure et faire la moyenne élimine aussi une erreur systématique (balance décalée, chronomètre en retard).',
    raisonnementErrone: 'La moyenne « corrigerait » toutes les erreurs, puisqu’elle améliore la précision.',
    difficulte: 'La moyenne compense des écarts de sens différents ; un décalage commun à toutes les mesures s’y retrouve intact.',
    bonneDemarche: 'Répéter pour réduire l’erreur aléatoire ; corriger l’appareil ou la méthode pour l’erreur systématique.',
    strategie: 'Calculer la moyenne de mesures toutes décalées de 3 g et constater que le décalage reste.',
    niveau: 'comprehension',
    critere: 'L’élève choisit « corriger » pour un décalage et « répéter » pour une dispersion.',
    justification: 'Répondre que la moyenne fait disparaître ou divise un décalage montre la confusion.',
  }),
  erreurDeSeance(ERREURS_MESURE, 'sens-correction', {
    categorie: 'mesure-grandeurs',
    natures: ['procedure'],
    description: 'Ajouter le décalage d’un appareil au lieu de le retirer : balance à 5 g à vide, lecture 245 g, masse donnée 250 g.',
    raisonnementErrone: 'On « compenserait » le décalage en l’ajoutant.',
    difficulte: 'Le décalage lu à vide est déjà inclus dans la lecture ; le corriger, c’est l’enlever.',
    bonneDemarche: 'Valeur corrigée = valeur lue − ce que l’appareil affiche quand il devrait afficher 0.',
    strategie: 'Faire dire d’abord si l’appareil affiche trop ou pas assez, puis le sens de la correction.',
    niveau: 'application',
    critere: 'Les valeurs corrigées sont plus petites que la lecture quand l’appareil affiche trop.',
    justification: 'Un résultat égal à lecture + décalage montre le sens inversé.',
  }),
];

// ─── Mesures : incertitudes de type A et B ───
const AB = SEANCE_PHYSIQUE_MESURES_INCERTITUDES_AB;
const MESURES_AB: Erreur[] = [
  erreurDeSeance(AB, 'racine-n', {
    categorie: 'application-loi',
    natures: ['procedure'],
    description: 'Calculer l’incertitude de type A en divisant l’écart type par n au lieu de √n, ou sans diviser.',
    raisonnementErrone: 'La moyenne divise par n, donc l’incertitude aussi ; ou bien l’écart type serait déjà l’incertitude.',
    difficulte: 'La racine de n traduit la compensation partielle des erreurs aléatoires dans la moyenne.',
    bonneDemarche: 'u = s / √n : calculer √n, puis diviser s.',
    strategie: 'Comparer les trois calculs (s, s/n, s/√n) sur 4 mesures et retenir celui de la formule.',
    niveau: 'application',
    critere: 'Les incertitudes de type A calculées valent s / √n.',
    justification: 'Une réponse égale à s/n ou à s montre la racine oubliée.',
  }),
  erreurDeSeance(AB, 'u-egal-a', {
    categorie: 'application-loi',
    natures: ['lacune'],
    description: 'Prendre la précision ± a d’un appareil comme incertitude-type, sans diviser par √3.',
    raisonnementErrone: 'La précision annoncée serait directement l’incertitude.',
    difficulte: 'a est une borne extrême ; l’incertitude-type d’une valeur uniformément répartie vaut a / √3.',
    bonneDemarche: 'u = a / √3 pour une précision ± a.',
    strategie: 'Rappeler que u est toujours plus petite que a en type B, puis refaire le calcul.',
    niveau: 'application',
    critere: 'Les incertitudes de type B valent a / √3.',
    justification: 'Une réponse égale à a montre l’oubli de la division.',
  }),
];

// ─── Mesures : incertitudes élargies ───
const ELARGIES = SEANCE_PHYSIQUE_MESURES_INCERTITUDES_ELARGIES;
const MESURES_ELARGIES: Erreur[] = [
  erreurDeSeance(ELARGIES, 'oubli-k', {
    categorie: 'application-loi',
    natures: ['lacune'],
    description: 'Écrire l’incertitude-type u à la place de l’incertitude élargie U = k u (k = 2).',
    raisonnementErrone: 'u et U désigneraient la même chose.',
    difficulte: 'Le niveau de confiance visé exige d’élargir l’intervalle : u seul donne un intervalle trop étroit.',
    bonneDemarche: 'U = 2u, puis écrire (valeur ± U) unité.',
    strategie: 'Distinguer la petite lettre u et la grande lettre U, deux fois plus grande.',
    niveau: 'application',
    critere: 'Les incertitudes élargies valent deux fois l’incertitude-type.',
    justification: 'Une réponse égale à u montre l’oubli du facteur.',
  }),
  erreurDeSeance(ELARGIES, 'proche-compatible', {
    categorie: 'interpretation',
    natures: ['conception-erronee'],
    description: 'Juger une mesure compatible avec la référence parce que les valeurs « sont proches », sans comparer aux bornes de l’intervalle.',
    raisonnementErrone: 'Une petite différence suffirait à dire que la mesure est bonne.',
    difficulte: 'La compatibilité se juge à l’échelle de l’incertitude, pas à l’œil.',
    bonneDemarche: 'Calculer valeur − U et valeur + U, puis situer la référence.',
    strategie: 'Faire calculer les bornes avant tout jugement.',
    niveau: 'comprehension',
    critere: 'Les jugements de compatibilité s’appuient sur les bornes.',
    justification: 'Choisir « proches donc compatibles » quand la référence est hors de l’intervalle révèle l’erreur.',
  }),
];

// ─── Mesures : chiffres significatifs ───
const CS = SEANCE_PHYSIQUE_MESURES_CHIFFRES_SIGNIFICATIFS;
const MESURES_CS: Erreur[] = [
  erreurDeSeance(CS, 'zeros-gauche', {
    categorie: 'notation-formalisme',
    natures: ['conception-erronee'],
    description: 'Compter les zéros du début comme chiffres significatifs : 0,0350 annoncé avec 5 chiffres.',
    raisonnementErrone: 'Tous les chiffres écrits compteraient.',
    difficulte: 'Les zéros du début dépendent de l’unité choisie (0,0350 m = 3,50 cm) : ils ne portent aucune précision.',
    bonneDemarche: 'Compter à partir du premier chiffre non nul, zéros finaux compris.',
    strategie: 'Changer d’unité pour faire disparaître les zéros du début, puis compter.',
    niveau: 'connaissance',
    critere: 'Les comptes de chiffres significatifs commencent au premier chiffre non nul.',
    justification: 'Un compte qui inclut les zéros du début (5 pour 0,0350) révèle l’erreur.',
  }),
  erreurDeSeance(CS, 'trop-de-chiffres', {
    categorie: 'notation-formalisme',
    natures: ['lacune'],
    description: 'Garder tous les chiffres de la calculatrice alors que l’incertitude s’arrête plus tôt : (1,4836 ± 0,02) s.',
    raisonnementErrone: 'Plus de chiffres rendrait le résultat plus précis.',
    difficulte: 'La précision réelle est fixée par l’incertitude, pas par l’affichage de la calculatrice.',
    bonneDemarche: 'Arrondir la valeur au rang du dernier chiffre de l’incertitude.',
    strategie: 'Aligner les dernières décimales de la valeur et de l’incertitude.',
    niveau: 'application',
    critere: 'La valeur et l’incertitude finissent au même rang.',
    justification: 'Choisir une écriture plus longue que l’incertitude montre l’erreur.',
  }),
];

// ─── Autres chapitres : textes rangés par séance (erreursTextesPhysique.ts) ───
const DEPUIS_TEXTES: Erreur[] = Object.entries(TEXTES_ERREURS_PHYSIQUE).flatMap(([seanceId, parHypothese]) => {
  const S = SEANCES_PHYSIQUE.find((x) => x.id === seanceId);
  if (!S) throw new Error(`erreurs de physique : séance ${seanceId} introuvable`);
  return Object.entries(parHypothese).map(([h, t]) => erreurDeSeance(S, h, t));
});

export const ERREURS_SEANCES_PHYSIQUE: Erreur[] = [...MESURES_UNITES, ...MESURES_ERREURS, ...MESURES_AB, ...MESURES_ELARGIES, ...MESURES_CS, ...DEPUIS_TEXTES];
