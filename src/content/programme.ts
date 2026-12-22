import type { SubjectId } from '@/types/education';

/**
 * Plan des chapitres de Terminale (C/D), INDICATIF :
 * il sera remplacé par les programmes officiels APC une fois collectés et validés (agent de collecte).
 * Un chapitre est « disponible » dès qu'au moins une leçon MHÉVORA lui est rattachée.
 *
 * Chaque chapitre décrit aussi ses notions (mots-clés servant à reconnaître une question ou un document)
 * et les compétences évaluables. Les identifiants sont stables : ils sont enregistrés dans l'historique des élèves.
 */
export interface NotionPlan {
  id: string;
  label: string;
  /** Mots-clés en minuscules, sans accents (comparés au texte normalisé). */
  keywords: string[];
}

export interface CompetencyPlan {
  id: string;
  label: string;
}

export interface ChapterPlan {
  id: string;
  title: string;
  /** Leçons MHÉVORA rattachées (identifiants de src/content/lessons). */
  lessonIds: string[];
  notions?: NotionPlan[];
  competencies?: CompetencyPlan[];
}

const n = (id: string, label: string, ...keywords: string[]): NotionPlan => ({ id, label, keywords });
const k = (id: string, label: string): CompetencyPlan => ({ id, label });

export const PROGRAMME_TLE: Partial<Record<SubjectId, ChapterPlan[]>> = {
  maths: [
    // Plan fourni par le propriétaire du projet (programme APC de Terminale C, 4 modules, 17 chapitres), le 15 décembre 2026.
    // Il reste présenté comme INDICATIF tant qu’il n’a pas été vérifié sur le texte officiel du MINESEC.
    // Module 1 : Relations et opérations fondamentales dans ℝ et ℂ
    { id: 'arithmetique', title: 'Arithmétique dans ℤ', lessonIds: ['maths-arithmetique'], notions: [n('pgcd', 'PGCD et algorithme d’Euclide', 'pgcd', 'euclide', 'diviseur commun'), n('congruences', 'Congruences', 'congru', 'modulo', 'congruence'), n('bezout', 'Théorème de Bézout et de Gauss', 'bezout', 'gauss', 'premiers entre eux')], competencies: [k('maths.arith.congruence', 'Raisonner avec les congruences'), k('maths.arith.bezout', 'Résoudre une équation diophantienne')] },
    { id: 'complexes', title: 'Nombres complexes', lessonIds: ['maths-complexes'], notions: [n('forme-algebrique', 'Forme algébrique', 'nombre complexe', 'nombres complexes', 'partie reelle', 'partie imaginaire', 'conjugue'), n('forme-exponentielle', 'Module, argument, forme exponentielle', 'module et argument', 'un argument de', 'module de', 'forme trigonometrique', 'forme exponentielle'), n('equations-complexes', 'Équations dans ℂ', 'racines carrees', 'racine n-ieme', 'equation dans c')], competencies: [k('maths.complexes.forme', 'Passer d’une forme algébrique à une forme exponentielle'), k('maths.complexes.equation', 'Résoudre une équation dans ℂ'), k('maths.complexes.algebrique', 'Calculer avec i et la forme algébrique')] },
    { id: 'espaces-vectoriels', title: 'Espaces vectoriels et applications linéaires', lessonIds: ['maths-espaces-vectoriels'], notions: [n('espace-vectoriel', 'Espaces vectoriels, bases, dimension', 'espace vectoriel', 'sous-espace', 'famille libre', 'famille generatrice', 'base de', 'dimension'), n('application-lineaire', 'Applications linéaires, noyau, image, matrices', 'application lineaire', 'noyau', 'image de f', 'theoreme du rang', 'matrice')], competencies: [k('maths.ev.base', 'Démontrer qu’une famille est une base'), k('maths.ev.lineaire', 'Étudier une application linéaire (noyau, image, matrice)')] },
    { id: 'limites', title: 'Limites et continuité des fonctions numériques', lessonIds: ['maths-limites'], notions: [n('limites', 'Calcul de limites', 'limite', 'forme indeterminee', 'asymptote'), n('continuite', 'Continuité, théorème des valeurs intermédiaires', 'continuite', 'continue', 'valeurs intermediaires', 'tvi')], competencies: [k('maths.limites.calcul', 'Calculer une limite'), k('maths.limites.tvi', 'Appliquer le théorème des valeurs intermédiaires')] },
    { id: 'derivation', title: 'Dérivabilité et étude de fonctions', lessonIds: ['maths-derivation'], notions: [n('derivee', 'Dérivée et sens de variation', 'derivee', 'deriver', 'derivable', 'variations', 'tableau de variation'), n('tangente', 'Tangente', 'tangente'), n('etude-fonction', 'Étude complète d’une fonction', 'etude de fonction', 'courbe representative', 'extremum')], competencies: [k('maths.derivation.nombre-derive', 'Comprendre et utiliser le nombre dérivé'), k('maths.derivation.calcul', 'Calculer une dérivée'), k('maths.derivation.variations', 'Étudier les variations d’une fonction')] },
    { id: 'log-exp', title: 'Fonctions logarithmes et exponentielles', lessonIds: ['maths-log-exp'], notions: [n('ln', 'Logarithme népérien', 'logarithme', 'ln(', ' ln '), n('exp', 'Exponentielle', 'exponentielle', 'exp(', 'e^x', 'e^')], competencies: [k('maths.logexp.equations', 'Résoudre des équations avec ln et exp')] },
    { id: 'suites', title: 'Suites numériques', lessonIds: ['maths-suites'], notions: [n('suites-arith-geo', 'Suites arithmétiques et géométriques', 'suite arithmetique', 'suite geometrique', 'raison'), n('recurrence', 'Raisonnement par récurrence', 'recurrence', 'heredite', 'initialisation'), n('limite-suite', 'Limite et convergence d’une suite', 'converge', 'convergente', 'la suite', 'suite (u', 'un+1', 'u(n+1)', 'u_n', 'uₙ')], competencies: [k('maths.suites.recurrence', 'Raisonner par récurrence'), k('maths.suites.limite', 'Étudier la limite d’une suite')] },
    { id: 'integrales', title: 'Primitives et calcul intégral', lessonIds: ['maths-integrales'], notions: [n('primitives', 'Primitives', 'primitive'), n('integrale', 'Intégrale et aire', 'integrale', 'integration par parties', 'aire sous la courbe', '∫')], competencies: [k('maths.integrales.calcul', 'Calculer une intégrale'), k('maths.integrales.parties', 'Calculer une intégrale par parties')] },
    { id: 'equa-diff', title: 'Équations différentielles', lessonIds: ['maths-equa-diff'], notions: [n('equa-diff', 'Équations y′ = ay + b et y″ + ω²y = 0', 'equation differentielle', 'y\'\'', 'y\'=', 'y\' =')], competencies: [k('maths.equadiff.resoudre', 'Résoudre une équation différentielle')] },
    // Module 2 : Organisation et gestion des données
    { id: 'statistiques', title: 'Statistique à deux variables', lessonIds: ['maths-statistiques'], notions: [n('serie-double', 'Séries statistiques doubles, nuage de points', 'serie statistique', 'nuage de points', 'serie double', 'point moyen'), n('ajustement', 'Covariance, ajustement linéaire', 'covariance', 'ajustement lineaire', 'droite de regression', 'moindres carres', 'coefficient de correlation')], competencies: [k('maths.stats.ajustement', 'Déterminer un ajustement linéaire')] },
    { id: 'probabilites', title: 'Probabilités', lessonIds: ['maths-probabilites'], notions: [n('denombrement', 'Dénombrement', 'denombrement', 'combinaison', 'arrangement', 'tirage'), n('variable-aleatoire', 'Variable aléatoire, loi binomiale', 'variable aleatoire', 'esperance mathematique', 'loi binomiale', 'probabilite')], competencies: [k('maths.proba.loi', 'Déterminer une loi de probabilité')] },
    { id: 'graphes', title: 'Théorie des graphes', lessonIds: ['maths-graphes'], notions: [n('graphes', 'Graphes, degrés, matrice d’adjacence, chaînes eulériennes', 'graphe', 'sommet', 'arete', 'matrice d\'adjacence', 'eulerien', 'dijkstra', 'plus court chemin')], competencies: [k('maths.graphes.euler', 'Reconnaître une chaîne ou un cycle eulérien'), k('maths.graphes.dijkstra', 'Déterminer un plus court chemin')] },
    // Module 3 : Configurations et transformations élémentaires du plan
    { id: 'barycentres', title: 'Barycentres et lignes de niveau', lessonIds: ['maths-barycentres'], notions: [n('barycentre', 'Barycentre de points pondérés, lignes de niveau', 'barycentre', 'points ponderes', 'ligne de niveau', 'lignes de niveau')], competencies: [k('maths.barycentre.reduction', 'Réduire une somme vectorielle et déterminer une ligne de niveau')] },
    { id: 'similitudes', title: 'Similitudes planes', lessonIds: ['maths-similitudes'], notions: [n('isometries', 'Isométries : translations, rotations, symétries', 'isometrie', 'antideplacement', 'symetrie orthogonale', 'rotation de centre', 'translation de vecteur'), n('similitudes', 'Similitudes directes et indirectes', 'similitude', 'rapport et angle', 'centre de la similitude')], competencies: [k('maths.similitudes.elements', 'Déterminer les éléments caractéristiques d’une similitude')] },
    { id: 'coniques', title: 'Coniques', lessonIds: ['maths-coniques'], notions: [n('coniques', 'Parabole, ellipse, hyperbole', 'conique', 'excentricite', 'axe focal', 'parabole (p)', 'ellipse (e)', 'hyperbole (h)')], competencies: [k('maths.coniques.elements', 'Déterminer les éléments d’une conique')] },
    // Module 4 : Solides de l’espace
    { id: 'geometrie-espace', title: 'Géométrie vectorielle et analytique de l’espace', lessonIds: ['maths-geometrie-espace'], notions: [n('produit-vectoriel', 'Produit vectoriel, produit mixte', 'produit vectoriel', 'produit mixte'), n('droites-plans', 'Droites et plans de l’espace', 'equation cartesienne d\'un plan', 'representation parametrique', 'plan (p)')], competencies: [k('maths.espace.plan', 'Déterminer l’équation d’un plan')] },
    { id: 'isometries-espace', title: 'Isométries de l’espace', lessonIds: ['maths-isometries-espace'], notions: [n('isometries-espace', 'Translations, réflexions, demi-tours, rotations de l’espace', 'reflexion par rapport au plan', 'demi-tour', 'rotation d\'axe', 'isometrie de l\'espace')], competencies: [k('maths.isoespace.identifier', 'Identifier et composer des isométries de l’espace')] },
  ],
  physique: [
    // Plan fourni par le propriétaire du projet (programme APC de Terminale C), le 15 décembre 2026.
    // Il reste présenté comme INDICATIF tant qu’il n’a pas été vérifié sur le texte officiel du MINESEC.
    // Module 1 : Mesures et incertitudes
    { id: 'mesures', title: 'Mesures, erreurs et incertitudes', lessonIds: ['physique-mesures'], notions: [n('incertitudes', 'Erreurs, incertitudes, chiffres significatifs', 'incertitude', 'chiffres significatifs', 'erreur systematique', 'erreur aleatoire', 'ecart-type')], competencies: [k('physique.mesures.resultat', 'Écrire un résultat avec son incertitude')] },
    // Module 2 : Mouvements et interactions
    { id: 'champs', title: 'Interactions fondamentales et champs', lessonIds: ['physique-champs'], notions: [n('gravitation', 'Champ de gravitation', 'gravitation', 'champ de gravitation', 'constante de gravitation'), n('champ-electrique', 'Champ électrostatique, condensateur plan', 'champ electrique', 'champ electrostatique', 'condensateur plan'), n('champ-magnetique', 'Champ magnétique, loi de Laplace, force de Lorentz', 'champ magnetique', 'force de laplace', 'loi de laplace', 'force de lorentz', 'teslametre')], competencies: [k('physique.champs.particule', 'Caractériser la force subie dans un champ')] },
    { id: 'newton', title: 'Cinématique et lois de Newton', lessonIds: ['physique-lois-newton'], notions: [n('referentiels', 'Référentiels, repères de Frenet', 'referentiel', 'repere de frenet', 'acceleration normale', 'acceleration tangentielle'), n('pfd', 'Lois de Newton, théorème du centre d’inertie', 'newton', 'principe fondamental', 'somme des forces', 'pfd', 'centre d\'inertie', 'deuxieme loi'), n('energie-cinetique', 'Théorème de l’énergie cinétique', 'energie cinetique', 'theoreme de l\'energie cinetique', 'travail d\'une force')], competencies: [k('physique.newton.pfd', 'Appliquer le principe fondamental de la dynamique'), k('physique.newton.tec', 'Appliquer le théorème de l’énergie cinétique')] },
    { id: 'cinematique', title: 'Applications des lois de Newton', lessonIds: ['physique-mruv', 'physique-applications-newton'], notions: [n('mruv', 'Mouvement rectiligne uniformément varié', 'mruv', 'uniformement varie', 'vitesse initiale', 'chute libre'), n('projectile', 'Projectile dans un champ de pesanteur uniforme', 'projectile', 'portee', 'fleche', 'trajectoire parabolique'), n('particule-chargee', 'Particule chargée dans un champ uniforme', 'particule chargee', 'deflexion', 'deviation electrique', 'mouvement circulaire uniforme', 'spectrographe', 'cyclotron'), n('kepler', 'Satellites et planètes, lois de Kepler', 'satellite', 'kepler', 'geostationnaire', 'orbite')], competencies: [k('physique.cinematique.equations', 'Exploiter les équations horaires'), k('physique.cinematique.trajectoire', 'Établir l’équation d’une trajectoire')] },
    { id: 'oscillateurs', title: 'Oscillateurs mécaniques', lessonIds: ['physique-oscillateurs'], notions: [n('pendule', 'Pendules élastique, simple et pesant', 'pendule', 'ressort', 'oscillateur mecanique', 'periode propre'), n('resonance-mecanique', 'Amortissement et résonance mécanique', 'amortissement', 'resonance mecanique', 'oscillations forcees', 'excitateur')], competencies: [k('physique.oscillateurs.periode', 'Établir l’équation différentielle et la période d’un oscillateur')] },
    // Module 3 : Électricité et électronique
    { id: 'rc-rl', title: 'Condensateurs et bobines en régime variable', lessonIds: ['physique-rc-rl'], notions: [n('dipole-rc', 'Charge et décharge d’un condensateur (RC)', 'dipole rc', 'circuit rc', 'constante de temps', 'charge du condensateur', 'decharge du condensateur'), n('dipole-rl', 'Bobine, dipôle RL, auto-induction', 'dipole rl', 'circuit rl', 'auto-induction', 'inductance', 'bobine')], competencies: [k('physique.rcrl.equation', 'Établir et résoudre l’équation d’un circuit RC ou RL')] },
    { id: 'oscillations-electriques', title: 'Oscillations électriques (circuits LC et RLC)', lessonIds: ['physique-oscillations-electriques'], notions: [n('circuit-lc', 'Circuits LC et RLC, oscillations libres', 'circuit lc', 'circuit rlc', 'oscillations electriques', 'thomson'), n('resonance-intensite', 'Régime sinusoïdal forcé, impédance, résonance', 'impedance', 'resonance d\'intensite', 'facteur de qualite', 'bande passante', 'facteur de puissance')], competencies: [k('physique.rlc.resonance', 'Exploiter la résonance d’intensité')] },
    { id: 'electronique', title: 'Chaînes électroniques et capteurs', lessonIds: ['physique-electronique'], notions: [n('capteurs', 'Capteurs, transistor', 'capteur', 'thermistance', 'photoresistance', 'transistor'), n('ampli-op', 'Amplificateur opérationnel', 'amplificateur operationnel', 'ampli op', 'montage inverseur', 'comparateur', 'saturation')], competencies: [k('physique.electronique.montage', 'Analyser un montage électronique simple')] },
    // Module 4 : Ondes, matière et transformations nucléaires
    { id: 'ondes', title: 'Ondes mécaniques et électromagnétiques', lessonIds: ['physique-ondes'], notions: [n('ondes', 'Ondes progressives, interférences, ondes stationnaires', 'onde progressive', 'celerite', 'longueur d\'onde', 'diffraction', 'onde stationnaire', 'interferences mecaniques'), n('doppler', 'Effet Doppler', 'doppler', 'echographie', 'radar')], competencies: [k('physique.ondes.interferences', 'Exploiter des interférences')] },
    { id: 'lumiere', title: 'Nature ondulatoire et corpusculaire de la lumière', lessonIds: ['physique-lumiere'], notions: [n('young', 'Interférences lumineuses, fentes d’Young', 'fentes d\'young', 'interfrange', 'interferences lumineuses'), n('photoelectrique', 'Effet photoélectrique, photon', 'photoelectrique', 'photon', 'travail d\'extraction', 'seuil photoelectrique'), n('niveaux-energie', 'Niveaux d’énergie, spectres', 'niveaux d\'energie', 'atome d\'hydrogene', 'spectre d\'emission', 'spectre d\'absorption')], competencies: [k('physique.lumiere.photon', 'Relier énergie du photon et longueur d’onde')] },
    { id: 'nucleaire', title: 'Transformations nucléaires', lessonIds: ['physique-nucleaire'], notions: [n('radioactivite', 'Radioactivité, décroissance', 'radioactivite', 'demi-vie', 'desintegration', 'datation', 'activite'), n('energie-liaison', 'Défaut de masse, énergie de liaison, fission, fusion', 'defaut de masse', 'energie de liaison', 'fission', 'fusion', 'radioprotection')], competencies: [k('physique.nucleaire.decroissance', 'Exploiter la loi de décroissance radioactive'), k('physique.nucleaire.bilan', 'Faire le bilan énergétique d’une réaction nucléaire')] },
  ],
  chimie: [
    // Plan fourni par le propriétaire du projet (programme APC de Terminale C), le 15 décembre 2026.
    // Il reste présenté comme INDICATIF tant qu’il n’a pas été vérifié sur le texte officiel du MINESEC.
    // Module 1 : Chimie organique
    { id: 'stereochimie', title: 'Stéréochimie', lessonIds: ['chimie-stereochimie'], notions: [n('stereo', 'Représentations, chiralité, stéréoisomérie', 'stereochimie', 'chiral', 'carbone asymetrique', 'enantiomere', 'diastereoisomere', 'cram', 'newman', 'fischer')], competencies: [k('chimie.stereo.identifier', 'Identifier des stéréoisomères')] },
    { id: 'alcools', title: 'Les alcools', lessonIds: ['chimie-alcools'], notions: [n('alcools', 'Alcools, classes, oxydation ménagée', 'alcool', 'oxydation menagee', 'aldehyde', 'cetone', 'deshydratation')], competencies: [k('chimie.alcools.oxydation', 'Écrire l’oxydation ménagée d’un alcool')] },
    { id: 'acides-carboxyliques', title: 'Les acides carboxyliques et leurs dérivés', lessonIds: ['chimie-acides-carboxyliques'], notions: [n('esterification', 'Estérification, hydrolyse, saponification', 'ester', 'esterification', 'hydrolyse', 'acide carboxylique', 'saponification', 'chlorure d\'acyle', 'anhydride', 'amide')], competencies: [k('chimie.esters.equation', 'Écrire l’équation d’une estérification ou d’une saponification'), k('chimie.acides.rendement', 'Calculer le rendement d’une synthèse')] },
    { id: 'amines', title: 'Les amines', lessonIds: ['chimie-amines'], notions: [n('amines', 'Amines : classes, basicité, nucléophilie', 'amine', 'hofmann', 'acylation', 'amine primaire', 'amine secondaire', 'amine tertiaire')], competencies: [k('chimie.amines.reactivite', 'Expliquer la réactivité d’une amine')] },
    { id: 'acides-amines', title: 'Les acides α-aminés', lessonIds: ['chimie-acides-amines'], notions: [n('acides-amines', 'Acides α-aminés, zwitterion, peptides', 'acide alpha-amine', 'acide amine', 'zwitterion', 'amphion', 'peptide', 'dipeptide', 'point isoelectrique')], competencies: [k('chimie.amines.peptide', 'Écrire la formule d’un dipeptide')] },
    // Module 2 : Acides et bases en solution aqueuse
    { id: 'ph-eau', title: 'Autoprotolyse de l’eau et pH des solutions aqueuses', lessonIds: ['chimie-ph-eau'], notions: [n('autoprotolyse', 'Produit ionique de l’eau, pH des acides et bases forts', 'autoprotolyse', 'produit ionique', 'acide fort', 'base forte')], competencies: [k('chimie.ph.calcul', 'Calculer le pH d’une solution d’acide fort ou de base forte')] },
    { id: 'couples-acide-base', title: 'Couples acide-base et équilibre de dissociation', lessonIds: ['chimie-couples-acide-base'], notions: [n('acide-faible', 'Acides et bases faibles, Ka, pKa, solutions tampons', 'acide faible', 'base faible', 'pka', 'couple acide', 'solution tampon', 'coefficient de dissociation', 'domaine de predominance')], competencies: [k('chimie.couples.pka', 'Comparer des couples acide-base avec le pKa')] },
    { id: 'acide-base', title: 'Dosages acido-basiques', lessonIds: ['pct-dosage-acide-base'], notions: [n('ph', 'pH d’une solution', ' ph ', 'ph =', 'ph='), n('dosage', 'Dosages acido-basiques', 'dosage', 'titrage', 'equivalence', 'burette', 'indicateur colore', 'demi-equivalence')], competencies: [k('pct.dosage.equivalence', 'Repérer l’équivalence'), k('pct.dosage.calcul', 'Exploiter l’équivalence (calcul de Ca)'), k('pct.dosage.lecture', 'Lire un volume à la burette')] },
    // Module 3 : Cinétique chimique
    { id: 'cinetique', title: 'Vitesse de réaction et facteurs cinétiques', lessonIds: ['chimie-cinetique'], notions: [n('vitesse-reaction', 'Vitesse de réaction, facteurs cinétiques', 'cinetique', 'vitesse de reaction', 'vitesse volumique', 'temps de demi-reaction', 'catalyseur')], competencies: [k('chimie.cinetique.vitesse', 'Déterminer une vitesse de réaction')] },
  ],
  pct: [
    { id: 'cinematique', title: 'Cinématique du point', lessonIds: [] },
    { id: 'newton', title: 'Lois de Newton', lessonIds: [] },
    { id: 'oscillateurs', title: 'Oscillateurs mécaniques', lessonIds: [] },
    { id: 'acide-base', title: 'Réactions acido-basiques', lessonIds: ['pct-dosage-acide-base'] },
    { id: 'cinetique', title: 'Cinétique chimique', lessonIds: [] },
    { id: 'alcools', title: 'Alcools et dérivés', lessonIds: [] },
  ],
  svt: [
    // Plan fourni par le propriétaire du projet (programme APC de Terminale C), le 15 décembre 2026.
    // Il reste présenté comme INDICATIF tant qu’il n’a pas été vérifié sur le texte officiel du MINESEC.
    // Matière SVTEEHB. Les quatre premiers identifiants de chapitres sont conservés.
    // Module 1 : Le monde vivant
    { id: 'echanges-cellulaires', title: 'Échanges cellulaires et renouvellement de l’ATP', lessonIds: ['svt-echanges-cellulaires'], notions: [n('echanges-membranaires', 'Osmose, diffusion, transport actif', 'osmose', 'plasmolyse', 'turgescence', 'transport actif', 'diffusion'), n('atp', 'Respiration cellulaire et fermentations', 'atp', 'respiration cellulaire', 'fermentation', 'mitochondrie', 'glycolyse')], competencies: [k('svt.cellule.atp', 'Expliquer la régénération de l’ATP')] },
    { id: 'genetique', title: 'Transmission des caractères héréditaires et génétique humaine', lessonIds: ['svt-genetique'], notions: [n('brassage', 'Méiose, fécondation, brassages', 'meiose', 'brassage', 'fecondation', 'crossing-over'), n('hybridisme', 'Monohybridisme, dihybridisme', 'monohybridisme', 'dihybridisme', 'dominant', 'recessif', 'echiquier de croisement'), n('genetique-humaine', 'Arbres généalogiques, maladies héréditaires', 'arbre genealogique', 'pedigree', 'maladie genetique', 'drepanocytose', 'trisomie')], competencies: [k('svt.genetique.brassage', 'Expliquer le brassage génétique'), k('svt.genetique.risque', 'Évaluer un risque génétique à partir d’un arbre')] },
    { id: 'neurophysiologie', title: 'Communication nerveuse', lessonIds: ['svt-communication-nerveuse'], notions: [n('message-nerveux', 'Neurone, potentiel d’action, synapse', 'neurone', 'potentiel d\'action', 'potentiel de repos', 'synapse', 'neurotransmetteur', 'message nerveux')], competencies: [k('svt.nerf.synapse', 'Expliquer la transmission synaptique')] },
    // Module 2 : L’éducation à la santé
    { id: 'immunologie', title: 'Le système immunitaire et ses dysfonctionnements', lessonIds: ['svt-immunologie'], notions: [n('immunite', 'Soi, non-soi, immunité innée et adaptative', 'immunite', 'lymphocyte', 'anticorps', 'antigene', 'phagocytose', 'non-soi'), n('dysfonctionnements', 'Allergies, VIH/sida, vaccination', 'allergie', 'vih', 'sida', 'vaccination', 'serotherapie', 'auto-immune')], competencies: [k('svt.immunite.reponse', 'Décrire une réponse immunitaire')] },
    { id: 'glycemie-reproduction', title: 'Régulation de la glycémie et santé reproductive', lessonIds: ['svt-glycemie-reproduction'], notions: [n('glycemie', 'Régulation de la glycémie, diabètes', 'glycemie', 'insuline', 'glucagon', 'diabete', 'pancreas'), n('reproduction', 'Régulation des fonctions sexuelles, contraception', 'cycle menstruel', 'ovulation', 'hormones sexuelles', 'contraception', 'testosterone', 'progesterone')], competencies: [k('svt.regulation.glycemie', 'Expliquer la régulation de la glycémie')] },
    // Module 3 : Éducation à l’environnement et au développement durable
    { id: 'geologie', title: 'Catastrophes naturelles et gestion des ressources', lessonIds: ['svt-catastrophes'], notions: [n('risques-naturels', 'Volcanisme, glissements de terrain, inondations', 'volcan', 'volcanisme', 'glissement de terrain', 'inondation', 'lac nyos', 'mont cameroun', 'catastrophe naturelle')], competencies: [k('svt.risques.prevention', 'Proposer des mesures de prévention d’un risque naturel')] },
    // Module 4 : Biotechnologie
    { id: 'biotechnologies', title: 'Valorisation des déchets et biotechnologies alimentaires', lessonIds: ['svt-biotechnologies'], notions: [n('biotech', 'Compostage, biogaz, conservation des aliments', 'compost', 'biogaz', 'biocarburant', 'methanisation', 'conservation des aliments', 'biotechnologie')], competencies: [k('svt.biotech.procede', 'Décrire un procédé de valorisation des déchets')] },
  ],
  informatique: [
    // Plan fourni par le propriétaire du projet (programme APC de Terminale C), le 15 décembre 2026.
    // Il reste présenté comme INDICATIF tant qu’il n’a pas été vérifié sur le texte officiel du MINESEC.
    // Module 1 : Systèmes informatiques et humanités numériques
    { id: 'architecture', title: 'Architecture matérielle, logicielle et maintenance', lessonIds: ['info-architecture'], notions: [n('materiel', 'Composants, logiciels, sécurité', 'carte mere', 'processeur', 'memoire vive', 'systeme d\'exploitation', 'antivirus', 'pare-feu', 'sauvegarde')], competencies: [k('info.archi.decrire', 'Décrire l’architecture d’un ordinateur')] },
    { id: 'tableur', title: 'Tableurs et traitement de données', lessonIds: ['info-tableur'], notions: [n('tableur', 'Références, fonctions, graphiques', 'tableur', 'reference absolue', 'reference relative', 'fonction si', 'recherchev', 'mise en forme conditionnelle')], competencies: [k('info.tableur.formule', 'Écrire une formule de tableur correcte')] },
    { id: 'reseaux', title: 'Réseaux informatiques', lessonIds: ['info-reseaux'], notions: [n('reseaux', 'Topologies, équipements, adressage IPv4', 'reseau', 'adresse ip', 'protocole', 'routeur', 'topologie', 'masque de sous-reseau', 'commutateur')], competencies: [k('info.reseaux.adressage', 'Déterminer un adressage IP')] },
    // Module 2 : Systèmes d’information et bases de données
    { id: 'merise', title: 'Conception d’un système d’information (Merise)', lessonIds: ['info-merise'], notions: [n('mcd', 'MCD et MLD', 'merise', 'mcd', 'mld', 'cardinalite', 'entite', 'association', 'systeme d\'information')], competencies: [k('info.merise.mcd', 'Construire un MCD et le traduire en MLD')] },
    { id: 'bases-de-donnees', title: 'Implémentation et interrogation d’une base de données (SQL)', lessonIds: ['info-sql'], notions: [n('sql', 'SQL : création, mise à jour, interrogation', 'base de donnees', 'sql', 'select', 'requete', 'cle primaire', 'cle etrangere', 'sgbd', 'jointure')], competencies: [k('info.bd.requete', 'Écrire une requête SQL')] },
    // Module 3 : Algorithmique et programmation
    { id: 'algorithmique', title: 'Structures algorithmiques avancées', lessonIds: ['info-algorithmique'], notions: [n('algorithme', 'Structures de contrôle', 'algorithme', 'boucle', 'pour i', 'tant que', 'si alors', 'pseudo-code', 'algorithmique'), n('tableaux', 'Tableaux, enregistrements, recherche, tri', 'tableau d\'entiers', 'tri par', 'tri a bulles', 'recherche sequentielle', 'recherche dichotomique', 'enregistrement'), n('fonctions', 'Fonctions et procédures', 'procedure', 'fonction recursive', 'parametre')], competencies: [k('info.algo.ecrire', 'Écrire un algorithme correct')] },
    { id: 'programmation-c', title: 'Programmation en langage C', lessonIds: ['info-langage-c'], notions: [n('langage-c', 'Programme C : types, entrées-sorties, boucles', 'langage c', 'printf', 'scanf', '#include', 'int main', 'compilation')], competencies: [k('info.c.traduire', 'Traduire un algorithme en C')] },
    // Hors du plan fourni : chapitre déjà présent dans l’application, conservé.
    { id: 'web', title: 'Création de pages web', lessonIds: [], notions: [n('html', 'HTML et CSS', 'html', 'css', 'balise', 'page web')], competencies: [k('info.web.page', 'Construire une page web structurée')] },
  ],
  philosophie: [
    // Plan fourni par le propriétaire du projet (programme APC de Terminale C), le 15 décembre 2026.
    // Il reste présenté comme INDICATIF tant qu’il n’a pas été vérifié sur le texte officiel du MINESEC.
    // Le plan reçu s’arrête au chapitre 5 : le chapitre « connaissance » déjà présent est conservé après.
    // Module 1 : Philosophie générale et africaine
    { id: 'philosophie-africaine', title: 'Philosophie africaine', lessonIds: ['philo-africaine'], notions: [n('philo-africaine', 'Débat sur la philosophie africaine', 'philosophie africaine', 'ethnophilosophie', 'towa', 'hountondji', 'njoh mouelle', 'tempels', 'ubuntu')], competencies: [k('philo.africaine.situer', 'Situer les grands courants de la philosophie africaine')] },
    { id: 'methodologie', title: 'Méthodologie de la dissertation et de l’étude de texte', lessonIds: ['philo-methodologie'], notions: [n('dissertation', 'Dissertation : problématique, plan', 'dissertation', 'problematique', 'plan dialectique', 'introduction de dissertation'), n('commentaire', 'Étude de texte', 'commentaire de texte', 'etude de texte', 'these de l\'auteur', 'texte philosophique')], competencies: [k('philo.dissertation.problematique', 'Dégager une problématique'), k('philo.dissertation.plan', 'Construire un plan argumenté')] },
    { id: 'conscience', title: 'Conscience et inconscient', lessonIds: ['philo-conscience'], notions: [n('conscience', 'Conscience, inconscient, psychanalyse', 'conscience', 'inconscient', 'descartes', 'freud', 'psychanalyse')] },
    { id: 'liberte', title: 'Autrui et morale', lessonIds: ['philo-autrui-morale'], notions: [n('autrui', 'Reconnaissance d’autrui', 'autrui', 'reconnaissance', 'alterite', 'hegel', 'sartre'), n('morale', 'Doctrines morales : intérêt, sentiment, devoir', 'morale', 'devoir', 'kant', 'utilitarisme', 'imperatif categorique')] },
    { id: 'politique', title: 'Politique et liberté', lessonIds: ['philo-politique-liberte'], notions: [n('etat', 'État, droit, justice, pouvoir', 'l\'etat', 'justice', 'le droit', 'pouvoir politique', 'contrat social'), n('liberte', 'Liberté individuelle, déterminisme', 'liberte', 'determinisme', 'libre arbitre')] },
    { id: 'connaissance', title: 'La science, la vérité, la raison', lessonIds: [], notions: [n('verite', 'Vérité, science, raison', 'verite', 'la science', 'la raison', 'epistemologie', 'methode experimentale')] },
  ],
  'histoire-geo': [
    // Géographie (identifiant historique « histoire-geo » conservé). Plan fourni par le propriétaire du projet
    // (programme APC de Terminale, 2 modules, 6 chapitres), le 15 décembre 2026. Il reste présenté comme INDICATIF
    // tant qu’il n’a pas été vérifié sur le texte officiel du MINESEC. Les chapitres d’histoire ont été retirés
    // (voir RETIRED_CHAPTERS) ; les identifiants des anciens chapitres de géographie sont conservés.
    // Module 1 : Le Cameroun, pays des diversités
    { id: 'diversite-cameroun', title: 'La diversité physique et humaine du Cameroun', lessonIds: [], notions: [n('ensembles-physiques', 'Les grands ensembles physiques', 'relief du cameroun', 'hydrographie', 'climats du cameroun', 'vegetation', 'grands ensembles physiques', 'plateau de l\'adamaoua'), n('population-cameroun', 'La population camerounaise', 'population camerounaise', 'densite de population', 'croissance demographique', 'pyramide des ages', 'repartition de la population'), n('migrations-urbanisation', 'Migrations et urbanisation', 'exode rural', 'urbanisation', 'migrations', 'problemes urbains', 'bidonville')] },
    { id: 'activites-traditionnelles', title: 'Les activités traditionnelles et leur évolution', lessonIds: [], notions: [n('agriculture-traditionnelle', 'L’agriculture traditionnelle', 'agriculture traditionnelle', 'systeme de culture', 'cultures vivrieres', 'jachere'), n('elevage-peche', 'L’élevage et la pêche traditionnels', 'elevage', 'transhumance', 'peche artisanale', 'peche traditionnelle'), n('artisanat', 'L’artisanat camerounais', 'artisanat', 'artisan')] },
    { id: 'economie-moderne', title: 'L’économie moderne au Cameroun', lessonIds: [], notions: [n('agro-industrie', 'Plantations et agro-industrie', 'agro-industrie', 'grandes plantations', 'socapalm', 'sosucam', 'sodecoton'), n('ressources-energie-mines', 'Ressources énergétiques et minières', 'ressources minieres', 'barrage hydroelectrique', 'petrole', 'gisement', 'ressources energetiques'), n('industrie', 'L’industrie camerounaise', 'industrie camerounaise', 'foyers industriels', 'industrialisation'), n('transports-commerce', 'Transports, télécommunications, commerce et tourisme', 'port de douala', 'chemin de fer', 'transports', 'telecommunications', 'tourisme')] },
    // Module 2 : La libéralisation des échanges (la mondialisation)
    { id: 'mondialisation', title: 'Les mécanismes de la mondialisation', lessonIds: [], notions: [n('mondialisation', 'Facteurs et acteurs de la mondialisation', 'mondialisation', 'firmes multinationales', 'firmes transnationales', 'organisations internationales'), n('flux-mondiaux', 'Le fonctionnement de la mondialisation : les flux', 'commerce international', 'echanges', 'flux commerciaux', 'flux financiers', 'flux migratoires')] },
    { id: 'puissances', title: 'Les foyers moteurs de l’économie mondiale', lessonIds: [], notions: [n('puissances', 'Amérique du Nord, Union européenne, Asie orientale', 'etats-unis', 'chine', 'japon', 'union europeenne', 'puissance economique', 'alena', 'aceum'), n('emergents', 'Les pays émergents', 'pays emergents', 'brics', 'npi')] },
    { id: 'afrique-developpement', title: 'Le Cameroun et l’Afrique dans la mondialisation', lessonIds: [], notions: [n('developpement', 'La coopération sous-régionale et continentale', 'cemac', 'ceeac', 'union africaine', 'zlecaf', 'integration regionale', 'developpement'), n('cameroun-mondialisation', 'Enjeux, atouts et défis du Cameroun', 'insertion du cameroun', 'exportations', 'matieres premieres', 'sous-developpement')] },
  ],
  ecm: [
    { id: 'citoyennete', title: 'Citoyenneté et vie démocratique', lessonIds: [], notions: [n('citoyennete', 'Citoyen, droits et devoirs', 'citoyen', 'citoyennete', 'droits et devoirs', 'civique'), n('democratie', 'Démocratie, élections', 'democratie', 'election', 'vote', 'suffrage')] },
    { id: 'institutions', title: 'Les institutions du Cameroun', lessonIds: [], notions: [n('institutions', 'Constitution, pouvoirs', 'constitution', 'parlement', 'president de la republique', 'senat', 'assemblee nationale', 'institution')], competencies: [k('ecm.institutions.connaitre', 'Connaître les institutions du Cameroun')] },
    { id: 'droits-humains', title: 'Droits de l’homme et éthique', lessonIds: [], notions: [n('droits-homme', 'Droits de l’homme', 'droits de l\'homme', 'declaration universelle', 'dignite', 'ethique', 'morale')] },
    { id: 'developpement-durable', title: 'Environnement et développement durable', lessonIds: [], notions: [n('environnement', 'Protection de l’environnement', 'environnement', 'developpement durable', 'pollution', 'deforestation')] },
  ],
  'langue-francaise': [
    { id: 'contraction-discussion', title: 'Contraction de texte et discussion', lessonIds: [], notions: [n('contraction', 'Contraction (résumé) de texte', 'contraction de texte', 'resume de texte', 'resumez ce texte', 'nombre de mots'), n('discussion', 'Discussion (essai argumentatif)', 'discussion', 'essai argumentatif', 'argumentation', 'arguments et exemples')], competencies: [k('lfl.contraction.resumer', 'Résumer un texte au quart de sa longueur')] },
  ],
  litterature: [
    { id: 'dissertation-litteraire', title: 'La dissertation littéraire', lessonIds: [], notions: [n('dissertation-litteraire', 'Dissertation littéraire : sujet, problématique, plan', 'dissertation litteraire', 'sujet de dissertation litteraire', 'citation', 'genre litteraire')], competencies: [k('lfl.dissertation.plan', 'Construire le plan d’une dissertation littéraire')] },
    { id: 'commentaire-compose', title: 'Le commentaire composé', lessonIds: [], notions: [n('commentaire-compose', 'Commentaire composé : centres d’intérêt, procédés', 'commentaire compose', 'centres d\'interet', 'centre d\'interet', 'axes de lecture'), n('figures-de-style', 'Figures de style et procédés d’écriture', 'figure de style', 'figures de style', 'metaphore', 'comparaison', 'hyperbole', 'anaphore', 'personnification', 'champ lexical')], competencies: [k('lfl.commentaire.procedes', 'Identifier et interpréter les procédés d’écriture')] },
    { id: 'oeuvres', title: 'Étude des œuvres au programme', lessonIds: [], notions: [n('roman', 'Roman et récit', 'roman', 'romancier', 'narrateur', 'personnage', 'recit'), n('poesie', 'Poésie', 'poesie', 'poeme', 'poete', 'strophe', 'vers', 'rime'), n('theatre', 'Théâtre', 'theatre', 'piece de theatre', 'tragedie', 'comedie', 'scene', 'didascalie')] },
    { id: 'litterature-africaine', title: 'Littérature africaine et mouvements littéraires', lessonIds: [], notions: [n('negritude', 'Négritude et littérature africaine', 'negritude', 'senghor', 'cesaire', 'litterature africaine', 'mongo beti', 'ferdinand oyono'), n('mouvements', 'Mouvements littéraires', 'mouvement litteraire', 'romantisme', 'realisme', 'naturalisme', 'surrealisme', 'humanisme')] },
  ],
  anglais: [
    { id: 'grammar', title: 'Grammar', lessonIds: [], notions: [n('tenses', 'Tenses', 'present perfect', 'past simple', 'tense', 'future'), n('reported-speech', 'Reported speech, passive voice', 'reported speech', 'passive voice', 'indirect speech'), n('conditionals', 'Conditionals', 'conditional', 'if clause')], competencies: [k('anglais.grammar.tenses', 'Use tenses correctly')] },
    { id: 'reading', title: 'Reading comprehension', lessonIds: [], notions: [n('comprehension', 'Text comprehension', 'read the text', 'comprehension', 'answer the following questions', 'passage')], competencies: [k('anglais.reading.understand', 'Understand a written text')] },
    { id: 'writing', title: 'Essay writing', lessonIds: [], notions: [n('essay', 'Essays and letters', 'essay', 'write a letter', 'composition', 'paragraph')], competencies: [k('anglais.writing.essay', 'Write a structured essay')] },
    { id: 'vocabulary', title: 'Vocabulary', lessonIds: [], notions: [n('vocabulary', 'Vocabulary and word formation', 'vocabulary', 'synonym', 'antonym', 'word formation')] },
  ],
};

/** Chapitres d'une matière ; une matière regroupée (PCT) ne liste que ses propres chapitres. */
export const chaptersOf = (subjectId: SubjectId): ChapterPlan[] => PROGRAMME_TLE[subjectId] ?? [];

/**
 * Chapitres retirés du programme (Histoire, absente du programme de Terminale C) : ils ne sont plus proposés,
 * mais leurs identifiants peuvent figurer dans l'historique des élèves. Ces libellés gardent cet historique lisible.
 */
export const RETIRED_CHAPTERS: Partial<Record<SubjectId, Record<string, string>>> = {
  'histoire-geo': { 'relations-internationales': 'Les relations internationales depuis 1945 (retiré)', decolonisation: 'Décolonisation et indépendances (retiré)' },
};
export const RETIRED_NOTIONS: Partial<Record<SubjectId, Record<string, string>>> = {
  'histoire-geo': { 'guerre-froide': 'Guerre froide (retiré)', onu: 'ONU et coopération (retiré)', decolonisation: 'Décolonisation de l’Afrique (retiré)', 'cameroun-independance': 'Le Cameroun : indépendance et réunification (retiré)' },
};
/** Libellé d'un chapitre, y compris retiré du programme (historique). */
export const chapterLabel = (subjectId: SubjectId, chapterId: string): string => findChapter(subjectId, chapterId)?.title ?? RETIRED_CHAPTERS[subjectId]?.[chapterId] ?? chapterId;

export function findChapter(subjectId: SubjectId, chapterId: string | null | undefined): ChapterPlan | undefined {
  return chapterId ? chaptersOf(subjectId).find((c) => c.id === chapterId) : undefined;
}

/** Libellé d'une compétence d'après le programme (null si inconnue). */
export function competencyLabel(id: string): string | null {
  for (const chapters of Object.values(PROGRAMME_TLE)) for (const c of chapters ?? []) for (const x of c.competencies ?? []) if (x.id === id) return x.label;
  return null;
}

/**
 * Notion entraînée par chaque compétence évaluable : relie une preuve (réponse à un questionnaire,
 * étape de simulation…) à la notion du programme qu'elle met en jeu. Une compétence absente de cette table
 * reste rattachée aux notions de l'activité elle-même.
 */
export const COMPETENCY_NOTIONS: Record<string, string[]> = {
  'maths.suites.recurrence': ['recurrence'],
  'maths.suites.limite': ['limite-suite', 'suites-arith-geo'],
  'maths.complexes.forme': ['forme-algebrique', 'forme-exponentielle'],
  'maths.complexes.equation': ['equations-complexes'],
  'maths.complexes.algebrique': ['forme-algebrique'],
  'maths.derivation.nombre-derive': ['derivee', 'tangente'],
  'maths.integrales.parties': ['integrale'],
  'maths.derivation.calcul': ['derivee'],
  'maths.derivation.variations': ['derivee', 'etude-fonction'],
  'maths.stats.ajustement': ['ajustement'],
  'maths.similitudes.elements': ['similitudes'],
  'maths.coniques.elements': ['coniques'],
  'maths.espace.plan': ['droites-plans'],
  'pct.dosage.equivalence': ['dosage'],
  'pct.dosage.calcul': ['dosage'],
  'pct.dosage.lecture': ['dosage'],
  'pct.dosage.indicateur': ['dosage', 'ph'],
  'pct.dosage.materiel': ['dosage'],
  'pct.dosage.montage': ['dosage'],
  'pct.dosage.protocole': ['dosage'],
  'physique.cinematique.equations': ['mruv'],
  'philo.dissertation.problematique': ['dissertation'],
  'philo.dissertation.plan': ['dissertation'],
  'anglais.grammar.tenses': ['tenses'],
  'info.algo.ecrire': ['algorithme'],
  'ecm.institutions.connaitre': ['institutions'],
};

/**
 * Notion du programme évaluée par chaque sous-chapitre (mission mathématiques, phase B, règle R10) : une preuve dont
 * l'élément évalue UN sous-chapitre de cette table nourrit cette notion seulement, et non toutes les notions de sa
 * compétence. `COMPETENCY_NOTIONS` ne sert plus qu'en dernier recours (anciennes données, élément non localisé).
 * Correspondances rédigées par MHÉVORA, à relire par un enseignant. Un sous-chapitre absent n'a pas de notion connue
 * (par exemple l'écriture complexe des transformations planes) : c'est signalé, rien n'est deviné.
 */
export const NOTION_DU_SOUS_CHAPITRE: Record<string, string> = {
  'maths/complexes/forme-algebrique': 'forme-algebrique',
  'maths/complexes/conjugue': 'forme-algebrique',
  'maths/complexes/module': 'forme-exponentielle',
  'maths/complexes/argument': 'forme-exponentielle',
  'maths/complexes/formes-trigonometrique-exponentielle': 'forme-exponentielle',
  'maths/complexes/formules-moivre-euler': 'forme-exponentielle',
  'maths/complexes/racines-n-iemes': 'equations-complexes',
  'maths/complexes/equations-c': 'equations-complexes',
  'maths/suites/raisonnement-recurrence': 'recurrence',
  'maths/suites/suites-arith-geo-arithmetico-geo': 'suites-arith-geo',
  'maths/suites/suites-monotones-bornees': 'limite-suite',
  'maths/suites/convergence': 'limite-suite',
  'maths/suites/suites-recurrentes-un1-f-un': 'limite-suite',
  'maths/derivation/nombre-derive': 'derivee',
  'maths/derivation/derivees-successives': 'derivee',
  'maths/derivation/derivee-fonction-composee-reciproque': 'derivee',
  'maths/derivation/theoreme-inegalite-accroissements-finis': 'derivee',
  'maths/derivation/representation-graphique': 'etude-fonction',
  'maths/integrales/primitives': 'primitives',
  'maths/integrales/integrale-sur-a-b': 'integrale',
  'maths/integrales/relation-chasles': 'integrale',
  'maths/integrales/linearite': 'integrale',
  'maths/integrales/inegalite-moyenne': 'integrale',
  'maths/integrales/valeur-moyenne': 'integrale',
  'maths/integrales/integration-parties': 'integrale',
  'maths/integrales/changement-variable-affine': 'integrale',
  'maths/integrales/calcul-aires-volumes': 'integrale',
  'maths/statistiques/nuage-points': 'serie-double',
  'maths/statistiques/point-moyen': 'serie-double',
  'maths/statistiques/covariance': 'ajustement',
  'maths/statistiques/coefficient-correlation-lineaire': 'ajustement',
  'maths/statistiques/ajustement-affine': 'ajustement',
  'maths/graphes/vocabulaire-graphes': 'graphes',
  'maths/graphes/matrice-adjacence': 'graphes',
  'maths/graphes/chaines-cycles-euleriens': 'graphes',
  'maths/graphes/graphes-ponderes-plus-court-chemin': 'graphes',
  'maths/coniques/definition-foyer-directrice': 'coniques',
  'maths/coniques/definition-bifocale': 'coniques',
  'maths/coniques/equations-cartesiennes-reduites': 'coniques',
  'maths/coniques/elements-caracteristiques': 'coniques',
  'maths/coniques/tangente': 'coniques',
  'maths/coniques/representation-parametrique': 'coniques',
};

/** Libellé et chapitre d'une notion d'une matière (null si inconnue). */
export function findNotion(subjectId: SubjectId, notionId: string): { label: string; chapterId: string } | null {
  for (const c of chaptersOf(subjectId)) for (const n of c.notions ?? []) if (n.id === notionId) return { label: n.label, chapterId: c.id };
  return null;
}
