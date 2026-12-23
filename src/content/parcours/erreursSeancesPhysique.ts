import { SEANCE_PHYSIQUE_MESURES_UNITES_SI } from '@/content/seances/physique-mesures-unites-si';
import { erreurDeSeance } from './erreurDeSeance';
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

export const ERREURS_SEANCES_PHYSIQUE: Erreur[] = [...MESURES_UNITES];
