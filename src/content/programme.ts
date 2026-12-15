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
    { id: 'complexes', title: 'Nombres complexes', lessonIds: ['maths-complexes'], notions: [n('forme-algebrique', 'Forme algébrique', 'nombre complexe', 'nombres complexes', 'partie reelle', 'partie imaginaire', 'conjugue'), n('forme-exponentielle', 'Module, argument, forme exponentielle', 'module et argument', 'un argument de', 'module de', 'forme trigonometrique', 'forme exponentielle'), n('equations-complexes', 'Équations dans ℂ', 'racines carrees', 'racine n-ieme', 'equation dans c')], competencies: [k('maths.complexes.forme', 'Passer d’une forme algébrique à une forme exponentielle'), k('maths.complexes.equation', 'Résoudre une équation dans ℂ')] },
    { id: 'espaces-vectoriels', title: 'Espaces vectoriels et applications linéaires', lessonIds: ['maths-espaces-vectoriels'], notions: [n('espace-vectoriel', 'Espaces vectoriels, bases, dimension', 'espace vectoriel', 'sous-espace', 'famille libre', 'famille generatrice', 'base de', 'dimension'), n('application-lineaire', 'Applications linéaires, noyau, image, matrices', 'application lineaire', 'noyau', 'image de f', 'theoreme du rang', 'matrice')], competencies: [k('maths.ev.base', 'Démontrer qu’une famille est une base'), k('maths.ev.lineaire', 'Étudier une application linéaire (noyau, image, matrice)')] },
    { id: 'limites', title: 'Limites et continuité des fonctions numériques', lessonIds: ['maths-limites'], notions: [n('limites', 'Calcul de limites', 'limite', 'forme indeterminee', 'asymptote'), n('continuite', 'Continuité, théorème des valeurs intermédiaires', 'continuite', 'continue', 'valeurs intermediaires', 'tvi')], competencies: [k('maths.limites.calcul', 'Calculer une limite'), k('maths.limites.tvi', 'Appliquer le théorème des valeurs intermédiaires')] },
    { id: 'derivation', title: 'Dérivabilité et étude de fonctions', lessonIds: ['maths-derivation'], notions: [n('derivee', 'Dérivée et sens de variation', 'derivee', 'deriver', 'derivable', 'variations', 'tableau de variation'), n('tangente', 'Tangente', 'tangente'), n('etude-fonction', 'Étude complète d’une fonction', 'etude de fonction', 'courbe representative', 'extremum')], competencies: [k('maths.derivation.calcul', 'Calculer une dérivée'), k('maths.derivation.variations', 'Étudier les variations d’une fonction')] },
    { id: 'log-exp', title: 'Fonctions logarithmes et exponentielles', lessonIds: ['maths-log-exp'], notions: [n('ln', 'Logarithme népérien', 'logarithme', 'ln(', ' ln '), n('exp', 'Exponentielle', 'exponentielle', 'exp(', 'e^x', 'e^')], competencies: [k('maths.logexp.equations', 'Résoudre des équations avec ln et exp')] },
    { id: 'suites', title: 'Suites numériques', lessonIds: ['maths-suites'], notions: [n('suites-arith-geo', 'Suites arithmétiques et géométriques', 'suite arithmetique', 'suite geometrique', 'raison'), n('recurrence', 'Raisonnement par récurrence', 'recurrence', 'heredite', 'initialisation'), n('limite-suite', 'Limite et convergence d’une suite', 'converge', 'convergente', 'la suite', 'suite (u', 'un+1', 'u(n+1)', 'u_n', 'uₙ')], competencies: [k('maths.suites.recurrence', 'Raisonner par récurrence'), k('maths.suites.limite', 'Étudier la limite d’une suite')] },
    { id: 'integrales', title: 'Primitives et calcul intégral', lessonIds: ['maths-integrales'], notions: [n('primitives', 'Primitives', 'primitive'), n('integrale', 'Intégrale et aire', 'integrale', 'integration par parties', 'aire sous la courbe', '∫')], competencies: [k('maths.integrales.calcul', 'Calculer une intégrale')] },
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
    { id: 'cinematique', title: 'Cinématique du point', lessonIds: ['physique-mruv'], notions: [n('mruv', 'Mouvement rectiligne uniformément varié', 'mruv', 'uniformement varie', 'acceleration', 'vitesse initiale'), n('projectile', 'Mouvement dans un champ uniforme', 'projectile', 'portee', 'fleche', 'trajectoire parabolique')], competencies: [k('physique.cinematique.equations', 'Exploiter les équations horaires')] },
    { id: 'newton', title: 'Lois de Newton', lessonIds: [], notions: [n('pfd', 'Principe fondamental de la dynamique', 'newton', 'principe fondamental', 'somme des forces', 'pfd', 'deuxieme loi')], competencies: [k('physique.newton.pfd', 'Appliquer le principe fondamental de la dynamique')] },
    { id: 'champs', title: 'Champs gravitationnel, électrique, magnétique', lessonIds: [], notions: [n('champ-electrique', 'Champ électrique, déviation', 'champ electrique', 'condensateur plan', 'deviation electrique'), n('champ-magnetique', 'Champ magnétique, force de Lorentz', 'champ magnetique', 'lorentz', 'laplace'), n('gravitation', 'Gravitation, satellites', 'gravitation', 'satellite', 'kepler')], competencies: [k('physique.champs.particule', 'Étudier le mouvement d’une particule dans un champ')] },
    { id: 'oscillateurs', title: 'Oscillateurs mécaniques et électriques', lessonIds: [], notions: [n('pendule', 'Pendules et ressorts', 'pendule', 'ressort', 'oscillateur', 'periode propre'), n('circuit-lc', 'Circuits RC, RL, LC', 'circuit rc', 'circuit rl', 'circuit lc', 'condensateur', 'bobine')], competencies: [k('physique.oscillateurs.periode', 'Établir l’équation et la période d’un oscillateur')] },
    { id: 'ondes', title: 'Ondes et lumière', lessonIds: [], notions: [n('ondes', 'Ondes mécaniques, interférences', 'onde', 'interference', 'longueur d\'onde', 'diffraction'), n('photoelectrique', 'Effet photoélectrique', 'photoelectrique', 'photon', 'travail d\'extraction')], competencies: [k('physique.ondes.interferences', 'Exploiter une figure d’interférences')] },
    { id: 'nucleaire', title: 'Physique nucléaire', lessonIds: [], notions: [n('radioactivite', 'Radioactivité, décroissance', 'radioactivite', 'demi-vie', 'desintegration', 'noyau', 'fission', 'fusion')], competencies: [k('physique.nucleaire.decroissance', 'Appliquer la loi de décroissance radioactive')] },
  ],
  chimie: [
    { id: 'alcools', title: 'Alcools et dérivés', lessonIds: [], notions: [n('alcools', 'Alcools, oxydation ménagée', 'alcool', 'oxydation menagee', 'aldehyde', 'cetone')], competencies: [k('chimie.alcools.oxydation', 'Écrire l’oxydation ménagée d’un alcool')] },
    { id: 'acides-carboxyliques', title: 'Acides carboxyliques et dérivés', lessonIds: [], notions: [n('esterification', 'Estérification, hydrolyse', 'ester', 'esterification', 'hydrolyse', 'acide carboxylique', 'saponification')], competencies: [k('chimie.esters.equation', 'Écrire une réaction d’estérification')] },
    { id: 'amines', title: 'Amines et acides α-aminés', lessonIds: [], notions: [n('amines', 'Amines, acides α-aminés, peptides', 'amine', 'acide alpha-amine', 'peptide', 'dipeptide')], competencies: [k('chimie.amines.peptide', 'Écrire la formule d’un dipeptide')] },
    { id: 'cinetique', title: 'Cinétique chimique', lessonIds: [], notions: [n('vitesse-reaction', 'Vitesse de réaction, facteurs cinétiques', 'cinetique', 'vitesse de reaction', 'temps de demi-reaction', 'catalyseur')], competencies: [k('chimie.cinetique.vitesse', 'Déterminer une vitesse de réaction')] },
    { id: 'acide-base', title: 'Réactions acido-basiques', lessonIds: ['pct-dosage-acide-base'], notions: [n('ph', 'pH, acides et bases forts ou faibles', ' ph ', 'ph =', 'ph=', 'acide fort', 'acide faible', 'base forte', 'base faible', 'pka', 'couple acide'), n('dosage', 'Dosages acido-basiques', 'dosage', 'titrage', 'equivalence', 'burette', 'indicateur colore')], competencies: [k('pct.dosage.equivalence', 'Repérer l’équivalence'), k('pct.dosage.calcul', 'Exploiter l’équivalence (calcul de Ca)'), k('pct.dosage.lecture', 'Lire un volume à la burette')] },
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
    { id: 'genetique', title: 'Génétique et brassage', lessonIds: [] },
    { id: 'immunologie', title: 'Immunologie', lessonIds: [] },
    { id: 'neurophysiologie', title: 'Neurophysiologie', lessonIds: [] },
    { id: 'geologie', title: 'Géologie', lessonIds: [] },
  ],
  informatique: [
    { id: 'algorithmique', title: 'Algorithmique et programmation', lessonIds: [], notions: [n('algorithme', 'Algorithmes, boucles, conditions', 'algorithme', 'boucle', 'pour i', 'tant que', 'si alors', 'pseudo-code', 'algorithmique'), n('tableaux', 'Tableaux, tri, recherche', 'tableau d\'entiers', 'tri par', 'tri a bulles', 'recherche dichotomique'), n('fonctions', 'Fonctions et procédures', 'procedure', 'fonction recursive', 'parametre')], competencies: [k('info.algo.ecrire', 'Écrire un algorithme correct')] },
    { id: 'bases-de-donnees', title: 'Bases de données', lessonIds: [], notions: [n('sql', 'Modèle relationnel, SQL', 'base de donnees', 'sql', 'select', 'requete', 'cle primaire', 'cle etrangere')], competencies: [k('info.bd.requete', 'Écrire une requête SQL')] },
    { id: 'reseaux', title: 'Réseaux informatiques', lessonIds: [], notions: [n('reseaux', 'Réseaux, adressage IP', 'reseau', 'adresse ip', 'protocole', 'routeur', 'topologie')], competencies: [k('info.reseaux.adressage', 'Déterminer un adressage IP')] },
    { id: 'web', title: 'Création de pages web', lessonIds: [], notions: [n('html', 'HTML et CSS', 'html', 'css', 'balise', 'page web')], competencies: [k('info.web.page', 'Construire une page web structurée')] },
  ],
  philosophie: [
    { id: 'methodologie', title: 'Méthodologie de la dissertation et du commentaire', lessonIds: [], notions: [n('dissertation', 'Dissertation : problématique, plan', 'dissertation', 'problematique', 'plan dialectique', 'introduction de dissertation'), n('commentaire', 'Commentaire de texte', 'commentaire de texte', 'these de l\'auteur', 'texte philosophique')], competencies: [k('philo.dissertation.problematique', 'Dégager une problématique'), k('philo.dissertation.plan', 'Construire un plan argumenté')] },
    { id: 'conscience', title: 'L’homme, la conscience et l’inconscient', lessonIds: [], notions: [n('conscience', 'Conscience, inconscient', 'conscience', 'inconscient', 'descartes', 'freud')] },
    { id: 'liberte', title: 'La liberté et le devoir', lessonIds: [], notions: [n('liberte', 'Liberté, déterminisme, devoir', 'liberte', 'determinisme', 'devoir', 'morale', 'kant')] },
    { id: 'politique', title: 'L’État, la justice et le droit', lessonIds: [], notions: [n('etat', 'État, justice, droit', 'l\'etat', 'justice', 'le droit', 'pouvoir politique')] },
    { id: 'connaissance', title: 'La science, la vérité, la raison', lessonIds: [], notions: [n('verite', 'Vérité, science, raison', 'verite', 'la science', 'la raison', 'epistemologie', 'methode experimentale')] },
    { id: 'philosophie-africaine', title: 'Philosophie africaine', lessonIds: [], notions: [n('philo-africaine', 'Débat sur la philosophie africaine', 'philosophie africaine', 'ethnophilosophie', 'towa', 'hountondji', 'njoh mouelle', 'tempels')] },
  ],
  'histoire-geo': [
    { id: 'relations-internationales', title: 'Les relations internationales depuis 1945', lessonIds: [], notions: [n('guerre-froide', 'Guerre froide', 'guerre froide', 'bipolarisation', 'otan', 'pacte de varsovie'), n('onu', 'ONU et coopération', 'onu', 'nations unies', 'cooperation internationale')] },
    { id: 'decolonisation', title: 'Décolonisation et indépendances', lessonIds: [], notions: [n('decolonisation', 'Décolonisation de l’Afrique', 'decolonisation', 'independance', 'nationalisme', 'colonisation'), n('cameroun-independance', 'Le Cameroun : indépendance et réunification', 'reunification', 'upc', 'independance du cameroun')], competencies: [k('hg.reperes.cameroun', 'Situer les grands repères de l’histoire du Cameroun')] },
    { id: 'mondialisation', title: 'Mondialisation et grands ensembles économiques', lessonIds: [], notions: [n('mondialisation', 'Mondialisation, échanges', 'mondialisation', 'commerce international', 'firmes multinationales', 'echanges')] },
    { id: 'puissances', title: 'Les grandes puissances économiques', lessonIds: [], notions: [n('puissances', 'États-Unis, Chine, Japon, Union européenne', 'etats-unis', 'chine', 'japon', 'union europeenne', 'puissance economique')] },
    { id: 'afrique-developpement', title: 'L’Afrique et le développement', lessonIds: [], notions: [n('developpement', 'Développement, intégration régionale', 'developpement', 'cemac', 'union africaine', 'sous-developpement', 'integration regionale')] },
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
  'hg.reperes.cameroun': ['cameroun-independance'],
  'ecm.institutions.connaitre': ['institutions'],
};

/** Libellé et chapitre d'une notion d'une matière (null si inconnue). */
export function findNotion(subjectId: SubjectId, notionId: string): { label: string; chapterId: string } | null {
  for (const c of chaptersOf(subjectId)) for (const n of c.notions ?? []) if (n.id === notionId) return { label: n.label, chapterId: c.id };
  return null;
}
