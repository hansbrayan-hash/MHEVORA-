import type { Dimension } from '@/content/objectives';
import type { EtapeModele, Experience, MethodeSavoir, Pertinence, RegleExperience, TypeEtape, TypeSavoir } from './types';

/**
 * DÉROULÉS PAR TYPE DE SAVOIR — analyse pédagogique MHÉVORA (pas un texte officiel).
 *
 * Chaque type de savoir a :
 * - un déroulé par défaut (étapes ordonnées) ;
 * - des règles de pertinence des supports : simulation, audio, 3D…
 *
 * Règles imposées par les tests :
 * 1. Chaque niveau (dimension) de chaque famille concernée est attesté par au moins une étape qui produit une preuve.
 * 2. Un support utilisé dans une étape n'est jamais « déconseillé » pour ce type.
 * 3. Un support « essentiel » apparaît dans au moins une étape.
 * 4. Une étape « experimenter » précise le mode du LAB visé.
 * 5. Chaque déroulé prévoit des étapes répétées par partie (exigences d'apprentissage du propriétaire).
 *
 * Les niveaux d'une étape sont filtrés selon la famille de la matière. Par exemple, « analyse » ne sert pas
 * en sciences et « application » ne sert pas en lettres (voir FAMILY_DIMENSIONS).
 */

const e = (
  type: TypeEtape,
  consigne: string,
  dimensions: Dimension[] = [],
  experiences: Experience[] = ['texte'],
  options: Pick<EtapeModele, 'modeLab' | 'parPartie'> = {},
): EtapeModele => ({ type, consigne, dimensions, experiences, ...options });

const r = (experience: Experience, pertinence: Pertinence, raison: string): RegleExperience => ({ experience, pertinence, raison });

const P = { parPartie: true } as const;

/** Simulation déconseillée : raison commune aux savoirs où la manipulation n'apporte rien. */
const SANS_SIMULATION = (pourquoi: string) => r('simulation', 'deconseillee', pourquoi);

const LISTE: MethodeSavoir[] = [
  // ─── Sciences ────────────────────────────────────────────────────────────────
  {
    id: 'concept-mathematique',
    label: 'Notion mathématique',
    approche: 'Une notion mathématique se comprend par l’intuition, se fixe par une définition précise et se maîtrise par l’usage dans des exercices variés.',
    familles: ['sciences'],
    deroule: [
      e('decouvrir', 'Partir d’une situation ou d’un graphique qui fait apparaître le besoin de la notion.', [], ['texte', 'graphique-interactif']),
      e('expliquer', 'Énoncer la définition et les propriétés, avec leurs conditions d’emploi.', [], ['texte', 'figure'], P),
      e('exemple-resolu', 'Montrer un calcul ou une étude type, rédigé étape par étape.', [], ['texte'], P),
      e('verification', 'Vérifier la définition et les conditions d’emploi par des questions courtes.', ['connaissance', 'comprehension']),
      e('pratique-guidee', 'Exercices progressifs avec indices.', ['application'], ['texte'], P),
      e('pratique-autonome', 'Exercices sans aide, dont des exercices de type examen.', ['comprehension', 'application']),
      e('synthese', 'Retenir définitions, propriétés et méthodes.'),
      e('revision', 'Questions de rappel espacées dans le temps.', ['connaissance']),
    ],
    seance: {
      intention: 'Faire comprendre ce que la notion DIT (son sens), puis la faire reconnaître et employer avec ses conditions. Une définition récitée ne suffit pas.',
      exigences: [
        { role: 'reconnaître la notion ou sa définition dans une situation (exemple et contre-exemple)', formes: ['choix', 'classement'] },
        { role: 'employer la notion dans un calcul ou une lecture', formes: ['nombre', 'complexe', 'expression'] },
        { role: 'expliquer ou justifier (interprétation, condition d’emploi)', formes: ['choix', 'classement', 'probleme'] },
      ],
      observations: ['Confusion entre la notion et une notion voisine', 'Condition d’emploi oubliée (domaine, hypothèse)', 'Calcul juste mais sens non compris (interprétation fausse)'],
      diversite: ['Changer de registre : calcul, graphique, phrase', 'Changer de fonction, de suite ou de nombre', 'Exemple puis contre-exemple'],
      figure: 'recommandee',
      aEviter: ['Une suite de calculs sans question de sens', 'Une seule représentation (tout en calcul ou tout en graphique)'],
    },
    experiences: [
      r('graphique-interactif', 'recommandee', 'Faire varier un paramètre montre ce qu’une définition décrit : limite, variation, convergence.'),
      r('figure', 'recommandee', 'Une représentation graphique aide à relier le calcul à son sens.'),
      SANS_SIMULATION('Une notion mathématique se manipule par le calcul, pas par une expérience simulée.'),
      r('audio', 'possible', 'Utile seulement pour réécouter une explication ; il ne remplace jamais une formule écrite.'),
    ],
  },
  {
    id: 'technique-calcul',
    label: 'Technique de calcul',
    approche: 'Une technique se maîtrise par imitation d’un modèle puis par répétition graduée. Le plus important est de savoir quand l’employer.',
    familles: ['sciences'],
    deroule: [
      e('expliquer', 'Présenter la méthode, ses étapes et les situations où elle s’applique.', [], ['texte'], P),
      e('exemple-resolu', 'Dérouler la méthode sur un exemple complet, en justifiant chaque étape.', [], ['texte'], P),
      e('pratique-guidee', 'Appliquer la méthode avec les étapes rappelées.', ['application'], ['texte'], P),
      e('verification', 'Reconnaître dans quelle situation employer la méthode.', ['connaissance', 'comprehension']),
      e('pratique-autonome', 'Exercices gradués sans aide, puis exercices où il faut choisir la méthode.', ['comprehension', 'application']),
      e('synthese', 'Retenir les étapes et les erreurs fréquentes.'),
      e('revision', 'Refaire un calcul type plus tard.', ['application']),
    ],
    seance: {
      intention: 'Faire maîtriser une méthode : ses étapes, le moment où l’employer et les erreurs fréquentes. Le calcul se fait par l’élève, pas par le choix d’une réponse.',
      exigences: [
        { role: 'choisir la méthode adaptée à une situation', formes: ['choix', 'classement'] },
        { role: 'mener le calcul soi-même et donner le résultat', formes: ['nombre', 'complexe', 'expression'] },
        { role: 'reprendre une étape intermédiaire (où l’erreur s’est produite)', formes: ['nombre', 'complexe', 'expression', 'choix'] },
      ],
      observations: ['Étape de la méthode sautée ou inversée', 'Erreur de signe ou de calcul à une étape précise', 'Méthode employée hors de ses conditions'],
      diversite: ['Varier la forme de l’expression (coefficients, fonctions en jeu)', 'Un cas direct puis un cas où il faut d’abord reconnaître la méthode'],
      figure: 'facultative',
      aEviter: ['Des questions à choix pour un résultat de calcul (l’élève doit écrire le résultat)', 'Répéter le même calcul en changeant un seul nombre et l’appeler « autre situation »'],
    },
    experiences: [
      r('exemple-annote', 'recommandee', 'Un calcul commenté montre la rédaction attendue.'),
      r('figure', 'possible', 'Utile quand le calcul a une interprétation graphique (aire, courbe).'),
      SANS_SIMULATION('La technique s’apprend en calculant soi-même.'),
    ],
  },
  {
    id: 'raisonnement-preuve',
    label: 'Raisonnement et démonstration',
    approche: 'Un raisonnement s’apprend en comprenant sa structure, en suivant des preuves guidées puis en rédigeant soi-même. La rédaction fait partie de ce qui est appris.',
    familles: ['sciences'],
    deroule: [
      e('decouvrir', 'Montrer une affirmation qu’on ne peut pas vérifier cas par cas.', [], ['texte']),
      e('expliquer', 'Présenter la structure du raisonnement et ce que chaque étape prouve.', [], ['texte'], P),
      e('exemple-resolu', 'Démonstration modèle, étape par étape, avec la rédaction attendue.', [], ['exemple-annote'], P),
      e('verification', 'Identifier les étapes d’une preuve et repérer celle qui manque.', ['connaissance', 'comprehension']),
      e('pratique-guidee', 'Compléter une démonstration à trous.', ['application'], ['texte'], P),
      e('production', 'Rédiger une démonstration complète sans aide.', ['comprehension', 'application']),
      e('synthese', 'Retenir le schéma de rédaction.'),
      e('revision', 'Rédiger une nouvelle preuve plus tard.', ['application']),
    ],
    seance: {
      intention: 'Faire comprendre la STRUCTURE d’un raisonnement (ce que chaque étape prouve) avant de le faire rédiger. On observe le raisonnement, pas seulement la conclusion.',
      exigences: [
        { role: 'remettre les étapes d’une preuve dans l’ordre', formes: ['ordre'] },
        { role: 'compléter une preuve (justification d’une étape)', formes: ['preuve-a-completer'] },
        { role: 'repérer une étape fausse ou manquante dans une preuve', formes: ['choix'] },
      ],
      observations: ['Hérédité confondue avec la conclusion (hypothèse utilisée comme si elle était prouvée)', 'Initialisation oubliée', 'Étape juste mais sans justification'],
      diversite: ['Propriété sur une suite puis sur une somme ou une divisibilité', 'Preuve juste à compléter, puis preuve fausse à corriger'],
      figure: 'facultative',
      aEviter: ['Une vérification numérique présentée comme une preuve', 'Seulement des questions sur le résultat final'],
    },
    experiences: [
      r('exemple-annote', 'essentielle', 'La rédaction attendue ne se devine pas : il faut un modèle commenté.'),
      SANS_SIMULATION('Une preuve ne se remplace pas par une observation, même répétée.'),
      r('graphique-interactif', 'deconseillee', 'Une observation graphique peut donner l’illusion d’une preuve.'),
    ],
  },
  {
    id: 'objet-geometrique',
    label: 'Objet et transformation géométriques',
    approche: 'La géométrie demande de voir les figures et de les relier à leur description par le calcul (vecteurs, complexes, équations).',
    familles: ['sciences'],
    deroule: [
      e('decouvrir', 'Observer la figure ou la transformation et ses effets.', [], ['figure', 'graphique-interactif', 'vue-3d']),
      e('expliquer', 'Définir l’objet ou la transformation et ses éléments caractéristiques.', [], ['texte', 'figure'], P),
      e('exemple-resolu', 'Passer de la figure au calcul et du calcul à la figure.', [], ['texte', 'figure'], P),
      e('verification', 'Reconnaître une transformation ou un objet à partir de sa description.', ['connaissance', 'comprehension']),
      e('pratique-guidee', 'Construire ou calculer avec aide.', ['application'], ['texte', 'figure'], P),
      e('pratique-autonome', 'Exercices complets, construction comprise.', ['comprehension', 'application']),
      e('synthese', 'Retenir les éléments caractéristiques et les écritures.'),
      e('revision', 'Reconnaître et caractériser plus tard.', ['connaissance']),
    ],
    seance: {
      intention: 'Faire voir l’objet, puis relier la figure à sa caractérisation (définition, éléments caractéristiques) et au calcul (coordonnées, complexes, équations).',
      exigences: [
        { role: 'lire ou reconnaître sur une figure', formes: ['choix', 'classement'] },
        { role: 'calculer un élément caractéristique (coordonnées, rapport, angle, équation)', formes: ['nombre', 'complexe', 'expression'] },
        { role: 'relier la figure et le calcul dans un même problème', formes: ['probleme'] },
      ],
      observations: ['Élément caractéristique confondu (foyer et sommet, centre et point fixe)', 'Figure lue juste mais calcul faux, ou l’inverse', 'Orientation ou sens oublié'],
      diversite: ['Passer de la figure au calcul, puis du calcul à la figure', 'Changer la position ou les paramètres de l’objet'],
      figure: 'obligatoire',
      aEviter: ['Une séance de géométrie sans figure', 'Des calculs qui ne renvoient jamais à la figure'],
    },
    experiences: [
      r('figure', 'essentielle', 'Un objet géométrique doit être vu.'),
      r('graphique-interactif', 'recommandee', 'Déplacer un point montre ce qui reste invariant.'),
      r('vue-3d', 'recommandee', 'Indispensable pour la géométrie de l’espace ; facultatif dans le plan.'),
      SANS_SIMULATION('La figure interactive suffit ; il n’y a pas de phénomène physique à simuler.'),
    ],
  },
  {
    id: 'loi-modele-physique',
    label: 'Loi et modèle physiques',
    approche: 'Une loi physique décrit un phénomène. On l’observe, on la modélise, on l’exprime par une relation, puis on l’exploite dans un problème.',
    familles: ['sciences'],
    deroule: [
      e('decouvrir', 'Observer le phénomène et poser la question qu’il soulève.', [], ['texte', 'simulation'], { modeLab: 'demo' }),
      e('expliquer', 'Énoncer la loi ou le modèle, ses grandeurs, ses unités et son domaine de validité.', [], ['texte', 'figure'], P),
      e('experimenter', 'Faire varier les paramètres et vérifier la loi.', ['comprehension'], ['simulation', 'graphique-interactif'], { modeLab: 'guided' }),
      e('exemple-resolu', 'Résoudre un problème type : bilan des forces, équations, application numérique.', [], ['texte'], P),
      e('verification', 'Questions sur la loi, les grandeurs et les unités.', ['connaissance', 'comprehension']),
      e('pratique-guidee', 'Exercices avec méthode rappelée.', ['application'], ['texte'], P),
      e('pratique-autonome', 'Exercices de type examen.', ['application']),
      e('synthese', 'Retenir lois, relations et méthodes.'),
      e('revision', 'Rappels espacés.', ['connaissance']),
    ],
    experiences: [
      r('simulation', 'recommandee', 'Faire varier un paramètre montre la loi en action, ce qu’un texte ne montre pas.'),
      r('graphique-interactif', 'recommandee', 'Les courbes temporelles font comprendre la dynamique du phénomène.'),
      r('figure', 'recommandee', 'Schéma des forces, du circuit ou du dispositif.'),
      r('schema-anime', 'possible', 'Pour un phénomène difficile à voir (onde, champ).'),
    ],
  },
  {
    id: 'demarche-experimentale',
    label: 'Démarche expérimentale et mesure',
    approche: 'On apprend une démarche en la pratiquant : but, protocole, mesures, exploitation et regard critique sur les résultats.',
    familles: ['sciences'],
    deroule: [
      e('decouvrir', 'Poser le problème expérimental.', [], ['texte']),
      e('expliquer', 'Présenter le protocole, le matériel et les grandeurs mesurées.', [], ['texte', 'figure'], P),
      e('experimenter', 'Réaliser la manipulation guidée.', ['comprehension'], ['simulation'], { modeLab: 'guided' }),
      e('exemple-resolu', 'Exploiter des mesures types : courbe, calcul, incertitude.', [], ['texte', 'graphique-interactif'], P),
      e('verification', 'Questions sur le protocole et les étapes de l’exploitation.', ['connaissance', 'comprehension']),
      e('pratique-guidee', 'Exploiter des mesures avec aide.', ['application'], ['texte'], P),
      e('experimenter', 'Réaliser la manipulation sans aide et exploiter les résultats.', ['application'], ['simulation'], { modeLab: 'practice' }),
      e('synthese', 'Retenir le protocole et les règles d’exploitation.'),
      e('revision', 'Exploiter un nouveau jeu de mesures plus tard.', ['application']),
    ],
    experiences: [
      r('simulation', 'essentielle', 'La démarche s’apprend en manipulant ; sans laboratoire, la simulation en tient lieu.'),
      r('graphique-interactif', 'recommandee', 'L’exploitation passe par des courbes.'),
      r('figure', 'recommandee', 'Schéma du montage.'),
    ],
  },
  {
    id: 'structure-moleculaire',
    label: 'Structure des molécules',
    approche: 'La structure d’une molécule se voit dans l’espace. Il faut passer d’une représentation à une autre et nommer correctement.',
    familles: ['sciences'],
    deroule: [
      e('decouvrir', 'Observer la molécule dans l’espace.', [], ['vue-3d']),
      e('expliquer', 'Présenter la représentation, la règle de nomenclature ou la notion de stéréochimie.', [], ['texte', 'figure', 'vue-3d'], P),
      e('exemple-resolu', 'Représenter, nommer ou classer une molécule type, étape par étape.', [], ['texte', 'figure'], P),
      e('verification', 'Reconnaître une représentation, une classe, un isomère.', ['connaissance', 'comprehension']),
      e('pratique-guidee', 'Représenter et nommer avec aide.', ['application'], ['texte', 'vue-3d'], P),
      e('pratique-autonome', 'Passer d’une représentation à une autre et nommer sans aide.', ['comprehension', 'application']),
      e('synthese', 'Retenir règles et représentations.'),
      e('revision', 'Nommer et représenter plus tard.', ['application']),
    ],
    experiences: [
      r('vue-3d', 'essentielle', 'Une représentation plane ne se comprend qu’en la reliant à l’objet dans l’espace.'),
      r('figure', 'recommandee', 'Représentations planes normalisées (Cram, Newman, Fischer).'),
      SANS_SIMULATION('Aucun phénomène à faire varier : la vue 3D suffit.'),
    ],
  },
  {
    id: 'transformation-chimique',
    label: 'Transformation chimique',
    approche: 'Une transformation se comprend par l’observation, s’écrit par une équation et s’exploite par le calcul (quantités, pH, vitesse, rendement).',
    familles: ['sciences'],
    deroule: [
      e('decouvrir', 'Observer la transformation ou son résultat.', [], ['texte', 'simulation'], { modeLab: 'demo' }),
      e('expliquer', 'Écrire l’équation, présenter le modèle (équilibre, couple, mécanisme) et ses conditions.', [], ['texte', 'figure'], P),
      e('exemple-resolu', 'Calcul type : avancement, pH, constante, rendement.', [], ['texte'], P),
      e('verification', 'Questions sur l’équation, les réactifs, les conditions.', ['connaissance', 'comprehension']),
      e('pratique-guidee', 'Exercices avec méthode rappelée.', ['application'], ['texte'], P),
      e('pratique-autonome', 'Exercices de type examen.', ['application']),
      e('synthese', 'Retenir équations, conditions et méthodes de calcul.'),
      e('revision', 'Rappels espacés.', ['connaissance']),
    ],
    experiences: [
      r('simulation', 'recommandee', 'Quand la transformation dépend d’un paramètre (pH, température, concentration), la faire varier la montre.'),
      r('graphique-interactif', 'recommandee', 'Courbes d’évolution (avancement, pH, concentration).'),
      r('vue-3d', 'possible', 'Utile pour un mécanisme où la géométrie compte.'),
    ],
  },
  {
    id: 'processus-biologique',
    label: 'Processus biologique',
    approche: 'Un processus biologique s’apprend comme un enchaînement d’étapes, schématisé, puis mobilisé pour expliquer une situation ou des résultats.',
    familles: ['sciences'],
    deroule: [
      e('decouvrir', 'Partir d’une situation, d’une observation ou d’un problème de santé.', [], ['texte', 'document']),
      e('expliquer', 'Décrire le mécanisme étape par étape.', [], ['texte', 'schema-anime'], P),
      e('exemple-resolu', 'Expliquer une observation à partir du mécanisme.', [], ['texte', 'document'], P),
      e('verification', 'Remettre les étapes dans l’ordre, compléter un schéma.', ['connaissance', 'comprehension']),
      e('pratique-guidee', 'Exploiter un document avec questions guidées.', ['application'], ['document'], P),
      e('pratique-autonome', 'Exercice de type examen : expliquer à partir de documents.', ['comprehension', 'application']),
      e('synthese', 'Retenir le schéma bilan.'),
      e('revision', 'Refaire le schéma bilan plus tard.', ['connaissance']),
    ],
    experiences: [
      r('schema-anime', 'recommandee', 'Un mécanisme est un enchaînement : l’animer montre l’ordre et les causes.'),
      r('document', 'essentielle', 'L’épreuve demande d’exploiter des documents (résultats, électronographies, graphiques).'),
      r('figure', 'recommandee', 'Schéma bilan.'),
      r('audio', 'possible', 'Explication réécoutable ; jamais à la place du schéma.'),
      r('simulation', 'possible', 'Seulement si un paramètre peut varier (par exemple, une concentration de glucose).'),
    ],
  },
  {
    id: 'exploitation-donnees',
    label: 'Exploitation de données et de documents',
    approche: 'Il s’agit de lire des données (tableau, graphique, arbre, carte, document), d’en tirer une information fiable puis une conclusion justifiée.',
    familles: ['sciences', 'lettres'],
    deroule: [
      e('decouvrir', 'Présenter le document et la question à laquelle il répond.', [], ['document']),
      e('expliquer', 'Présenter la méthode de lecture et d’interprétation.', [], ['texte', 'document'], P),
      e('exemple-resolu', 'Exploitation commentée d’un document type.', [], ['exemple-annote'], P),
      e('verification', 'Relever une information juste dans un document.', ['connaissance', 'comprehension']),
      e('pratique-guidee', 'Exploiter un document avec questions guidées.', ['application', 'analyse'], ['document'], P),
      e('production', 'Rédiger une conclusion justifiée à partir de plusieurs documents.', ['application', 'analyse', 'argumentation', 'expression'], ['document']),
      e('synthese', 'Retenir la méthode.'),
      e('revision', 'Exploiter un nouveau document plus tard.', ['application', 'analyse']),
    ],
    seance: {
      intention: 'En mathématiques (gabarit écrit pour la phase M0) : faire lire des données correctement, calculer les indicateurs utiles et interpréter le résultat avec prudence.',
      exigences: [
        { role: 'lire une information dans un tableau ou un graphique', formes: ['nombre', 'choix'] },
        { role: 'calculer un indicateur (moyenne, covariance, coefficient, ajustement)', formes: ['nombre', 'expression'] },
        { role: 'interpréter le résultat (sens, limite de l’ajustement)', formes: ['choix', 'probleme'] },
      ],
      observations: ['Lecture fausse d’une valeur ou d’un axe', 'Formule juste appliquée aux mauvaises données', 'Conclusion qui dépasse ce que les données permettent'],
      diversite: ['Changer de série de données', 'Changer de présentation : tableau puis graphique'],
      figure: 'recommandee',
      aEviter: ['Des calculs sans interprétation', 'Des données présentées comme réelles sans source (les données d’exercice sont dites fictives)'],
    },
    experiences: [
      r('document', 'essentielle', 'Le savoir consiste à lire des documents réels.'),
      r('graphique-interactif', 'possible', 'Utile pour comprendre comment un graphique est construit.'),
      r('exemple-annote', 'recommandee', 'Montre ce qu’on attend d’une exploitation rédigée.'),
      SANS_SIMULATION('Les données viennent de documents, pas d’une simulation.'),
    ],
  },
  {
    id: 'algorithme-programmation',
    label: 'Algorithme et programmation',
    approche: 'Un algorithme se comprend en suivant son exécution pas à pas. Il se maîtrise en écrivant et en testant soi-même du code.',
    familles: ['sciences'],
    deroule: [
      e('decouvrir', 'Poser le problème à résoudre.', [], ['texte']),
      e('expliquer', 'Présenter l’idée de l’algorithme, la syntaxe ou l’instruction.', [], ['texte', 'code'], P),
      e('exemple-resolu', 'Suivre l’exécution d’un exemple pas à pas.', [], ['trace-execution', 'code'], P),
      e('verification', 'Prévoir le résultat d’un code, repérer une erreur.', ['connaissance', 'comprehension'], ['code']),
      e('pratique-guidee', 'Compléter un programme ou une requête.', ['application'], ['code'], P),
      e('production', 'Écrire un programme ou une requête complète et le tester.', ['comprehension', 'application'], ['code']),
      e('synthese', 'Retenir la syntaxe et les schémas d’algorithmes.'),
      e('revision', 'Réécrire un algorithme plus tard.', ['application'], ['code']),
    ],
    seance: {
      intention: 'En mathématiques (gabarit écrit pour la phase M0) : faire exécuter l’algorithme pas à pas (état à chaque étape), puis comprendre pourquoi il donne le bon résultat et quand l’employer.',
      exigences: [
        { role: 'remettre dans l’ordre les étapes de l’algorithme', formes: ['ordre'] },
        { role: 'prévoir l’état après une étape (valeur, marque, distance provisoire)', formes: ['nombre', 'choix'] },
        { role: 'donner le résultat final sur un nouvel exemple', formes: ['nombre', 'probleme'] },
      ],
      observations: ['Étape sautée ou ordre inversé', 'État mal mis à jour (valeur provisoire non remplacée)', 'Résultat juste par hasard mais étapes fausses'],
      diversite: ['Changer de graphe ou de données d’entrée', 'Un cas où l’ordre naïf ne donne pas le bon résultat'],
      figure: 'recommandee',
      aEviter: ['Seulement le résultat final (on ne voit pas l’exécution)', 'Du code ou des notations informatiques non demandés en mathématiques'],
    },
    experiences: [
      r('trace-execution', 'essentielle', 'Voir l’état des variables à chaque pas est la clé de la compréhension.'),
      r('code', 'essentielle', 'On apprend à programmer en lisant et en écrivant du code.'),
      SANS_SIMULATION('La trace d’exécution joue ce rôle.'),
    ],
  },
  {
    id: 'modelisation-donnees',
    label: 'Modélisation des données',
    approche: 'Modéliser, c’est passer d’une situation réelle à un schéma normalisé (MCD, MLD), en respectant des règles de passage.',
    familles: ['sciences'],
    deroule: [
      e('decouvrir', 'Partir d’une situation de gestion réelle (école, magasin).', [], ['texte', 'document']),
      e('expliquer', 'Présenter les concepts du modèle et les règles de passage.', [], ['texte', 'figure'], P),
      e('exemple-resolu', 'Modéliser une situation type, étape par étape.', [], ['figure'], P),
      e('verification', 'Reconnaître entités, associations, cardinalités, clés.', ['connaissance', 'comprehension']),
      e('pratique-guidee', 'Compléter un modèle.', ['application'], ['figure'], P),
      e('production', 'Modéliser une situation complète.', ['comprehension', 'application'], ['figure']),
      e('synthese', 'Retenir les règles de passage.'),
      e('revision', 'Modéliser une nouvelle situation plus tard.', ['application']),
    ],
    experiences: [
      r('figure', 'essentielle', 'Un modèle de données est un schéma.'),
      r('document', 'recommandee', 'L’énoncé d’une situation réelle.'),
      SANS_SIMULATION('Rien à faire varier.'),
    ],
  },
  {
    id: 'systeme-technique',
    label: 'Système technique',
    approche: 'Un système se comprend par ses éléments, leur rôle et leurs liaisons, puis par sa mise en œuvre dans un cas concret.',
    familles: ['sciences'],
    deroule: [
      e('decouvrir', 'Présenter le système réel et son usage.', [], ['texte', 'figure']),
      e('expliquer', 'Décrire les éléments, leur rôle et leur fonctionnement.', [], ['texte', 'figure', 'schema-anime'], P),
      e('exemple-resolu', 'Analyser ou configurer un cas type.', [], ['texte', 'figure'], P),
      e('verification', 'Identifier un élément et son rôle.', ['connaissance', 'comprehension']),
      e('pratique-guidee', 'Cas pratique guidé (calcul d’adresse, choix d’un composant).', ['application'], ['texte'], P),
      e('pratique-autonome', 'Cas pratique complet.', ['comprehension', 'application']),
      e('synthese', 'Retenir le schéma du système.'),
      e('revision', 'Rappels espacés.', ['connaissance']),
    ],
    experiences: [
      r('figure', 'essentielle', 'Un système se représente par un schéma.'),
      r('schema-anime', 'recommandee', 'Pour un fonctionnement : circulation des données, commutation.'),
      r('simulation', 'possible', 'Utile si le système a un comportement à faire varier (circuit, réseau).'),
    ],
  },
  {
    id: 'outil-logiciel',
    label: 'Usage d’un outil logiciel',
    approche: 'Un outil s’apprend en l’utilisant sur une tâche réelle, avec la bonne démarche plutôt qu’en mémorisant des menus.',
    familles: ['sciences'],
    deroule: [
      e('decouvrir', 'Présenter la tâche à accomplir.', [], ['texte']),
      e('expliquer', 'Présenter la fonction, la formule ou la démarche.', [], ['texte', 'code'], P),
      e('exemple-resolu', 'Réaliser la tâche type, étape par étape.', [], ['code', 'figure'], P),
      e('verification', 'Prévoir le résultat d’une formule ou d’une action.', ['connaissance', 'comprehension']),
      e('pratique-guidee', 'Réaliser une tâche avec aide.', ['application'], ['code'], P),
      e('pratique-autonome', 'Réaliser une tâche complète.', ['comprehension', 'application']),
      e('synthese', 'Retenir formules et démarches.'),
      e('revision', 'Refaire une tâche plus tard.', ['application']),
    ],
    experiences: [
      r('code', 'recommandee', 'Les formules de tableur s’écrivent comme du code.'),
      r('figure', 'recommandee', 'Capture d’écran ou tableau résultat.'),
      SANS_SIMULATION('On s’entraîne sur l’outil lui-même.'),
    ],
  },
  // ─── Transversal ─────────────────────────────────────────────────────────────
  {
    id: 'enjeu-societal',
    label: 'Enjeu de santé, d’environnement ou de société',
    approche: 'Il faut connaître les faits, comprendre les causes et les conséquences, puis argumenter sur les choix possibles (prévention, gestion, responsabilité).',
    familles: ['sciences', 'lettres'],
    deroule: [
      e('decouvrir', 'Partir d’une situation réelle, de préférence camerounaise.', [], ['document']),
      e('expliquer', 'Présenter les faits, les causes, les conséquences et les mesures possibles.', [], ['texte', 'document'], P),
      e('exemple-resolu', 'Réponse argumentée commentée.', [], ['exemple-annote'], P),
      e('verification', 'Questions sur les faits et les causes.', ['connaissance', 'comprehension']),
      e('pratique-guidee', 'Exploiter un document avec questions guidées.', ['application', 'analyse'], ['document'], P),
      e('production', 'Rédiger une réponse argumentée ou une proposition d’action.', ['application', 'argumentation', 'expression']),
      e('synthese', 'Retenir faits, causes et mesures.'),
      e('revision', 'Rappels espacés.', ['connaissance']),
    ],
    experiences: [
      r('document', 'essentielle', 'L’enjeu est réel : il s’appuie sur des documents et des données.'),
      r('carte', 'recommandee', 'Pour situer un risque ou une ressource.'),
      r('audio', 'possible', 'Témoignage ou explication réécoutable.'),
      r('simulation', 'possible', 'Seulement pour un phénomène physique sous-jacent (par exemple, la décroissance radioactive).'),
    ],
  },
  // ─── Lettres ─────────────────────────────────────────────────────────────────
  {
    id: 'concept-philosophique',
    label: 'Notion philosophique',
    approche: 'Une notion philosophique se travaille à partir d’un problème. On le formule, on confronte des thèses d’auteurs et on construit sa propre réflexion argumentée.',
    familles: ['lettres'],
    deroule: [
      e('decouvrir', 'Partir d’une question ou d’une situation qui fait problème.', [], ['texte']),
      e('expliquer', 'Définir la notion, poser le problème, présenter les thèses d’auteurs.', [], ['texte'], P),
      e('ecouter', 'Écouter la lecture d’un extrait d’auteur.', [], ['audio']),
      e('verification', 'Associer auteurs, thèses et arguments.', ['connaissance']),
      e('pratique-guidee', 'Analyser un sujet ou un extrait avec questions guidées.', ['analyse'], ['texte'], P),
      e('exemple-resolu', 'Plan de dissertation commenté sur la notion.', [], ['exemple-annote'], P),
      e('production', 'Rédiger une introduction, une partie ou un devoir complet.', ['analyse', 'argumentation', 'expression']),
      e('synthese', 'Retenir problèmes, thèses et références.'),
      e('revision', 'Rappels des thèses et des auteurs.', ['connaissance']),
    ],
    experiences: [
      r('audio', 'recommandee', 'Entendre un texte d’auteur aide à en saisir le mouvement.'),
      r('exemple-annote', 'recommandee', 'Montre ce qu’est un raisonnement philosophique rédigé.'),
      SANS_SIMULATION('Une réflexion ne se simule pas.'),
      r('graphique-interactif', 'deconseillee', 'Détourne de l’argumentation.'),
    ],
  },
  {
    id: 'methode-redaction',
    label: 'Méthode de rédaction',
    approche: 'Une méthode d’épreuve (dissertation, étude de texte, commentaire, essai) s’apprend par des modèles commentés et des exercices partiels, avant la production complète.',
    familles: ['lettres', 'langues'],
    deroule: [
      e('expliquer', 'Présenter les étapes de la méthode et les attentes de l’épreuve.', [], ['texte'], P),
      e('exemple-resolu', 'Copie modèle commentée.', [], ['exemple-annote'], P),
      e('verification', 'Reconnaître les étapes et les erreurs de méthode.', ['connaissance']),
      e('pratique-guidee', 'Exercices partiels : analyser un sujet, problématiser, construire un plan, rédiger une introduction.', ['analyse', 'comprehension', 'application'], ['texte'], P),
      e('production', 'Rédiger un devoir complet, puis s’autocorriger avec une grille.', ['analyse', 'argumentation', 'expression', 'comprehension', 'application']),
      e('synthese', 'Retenir la méthode et la grille de correction.'),
      e('revision', 'Nouveau sujet plus tard.', ['expression']),
    ],
    experiences: [
      r('exemple-annote', 'essentielle', 'La méthode ne s’apprend pas sans voir des copies commentées.'),
      SANS_SIMULATION('La méthode se pratique par l’écriture.'),
      r('audio', 'possible', 'Explication de méthode réécoutable.'),
    ],
  },
  {
    id: 'oeuvre-litteraire',
    label: 'Œuvre et texte littéraires',
    approche: 'Une œuvre se lit, se situe dans son contexte et s’analyse : thèmes, personnages, procédés. Puis on la mobilise dans une épreuve.',
    familles: ['lettres'],
    deroule: [
      e('decouvrir', 'Situer l’œuvre : auteur, époque, mouvement.', [], ['texte']),
      e('ecouter', 'Écouter la lecture d’un passage.', [], ['audio']),
      e('expliquer', 'Présenter le résumé, les thèmes, les personnages et les procédés.', [], ['texte'], P),
      e('verification', 'Questions sur l’intrigue, les personnages et les thèmes.', ['connaissance']),
      e('pratique-guidee', 'Analyser un passage avec questions guidées.', ['analyse'], ['texte'], P),
      e('exemple-resolu', 'Commentaire ou dissertation commentés sur l’œuvre.', [], ['exemple-annote'], P),
      e('production', 'Rédiger un commentaire ou une dissertation sur l’œuvre.', ['analyse', 'argumentation', 'expression']),
      e('synthese', 'Retenir thèmes, citations et procédés.'),
      e('revision', 'Rappels espacés.', ['connaissance']),
    ],
    experiences: [
      r('audio', 'recommandee', 'Entendre le texte en fait percevoir le rythme et le ton.'),
      r('exemple-annote', 'recommandee', 'Montre l’analyse attendue.'),
      SANS_SIMULATION('Rien à simuler.'),
    ],
  },
  {
    id: 'phenomene-geographique',
    label: 'Phénomène géographique',
    approche: 'Un phénomène géographique se situe sur une carte, s’explique par des facteurs et s’illustre par des exemples. On le mobilise dans une réponse organisée.',
    familles: ['lettres'],
    deroule: [
      e('decouvrir', 'Situer le phénomène sur une carte.', [], ['carte']),
      e('expliquer', 'Présenter les notions, les facteurs, les acteurs et les exemples.', [], ['texte', 'carte', 'document'], P),
      e('verification', 'Repères : localisations, chiffres clés, définitions.', ['connaissance']),
      e('pratique-guidee', 'Analyser une carte ou un document avec questions guidées.', ['analyse'], ['carte', 'document'], P),
      e('exemple-resolu', 'Réponse organisée commentée.', [], ['exemple-annote'], P),
      e('production', 'Rédiger une réponse organisée ou un croquis commenté.', ['analyse', 'argumentation', 'expression']),
      e('synthese', 'Retenir repères et schéma explicatif.'),
      e('revision', 'Rappels des repères.', ['connaissance']),
    ],
    experiences: [
      r('carte', 'essentielle', 'Un phénomène géographique se situe dans l’espace.'),
      r('document', 'recommandee', 'Statistiques, photos, textes.'),
      r('simulation', 'possible', 'Seulement pour un processus (par exemple, une croissance urbaine), jamais décorative.'),
    ],
  },
  {
    id: 'notion-civique',
    label: 'Notion civique et morale',
    approche: 'Une notion civique relie des institutions et des règles à des situations vécues. Elle demande de connaître, d’analyser un cas et de prendre position de manière argumentée.',
    familles: ['lettres'],
    deroule: [
      e('decouvrir', 'Partir d’une situation de la vie citoyenne.', [], ['texte', 'document']),
      e('expliquer', 'Présenter la notion, l’institution ou la règle, et ses textes de référence.', [], ['texte', 'document'], P),
      e('verification', 'Questions sur les notions et les institutions.', ['connaissance']),
      e('pratique-guidee', 'Analyser un cas avec questions guidées.', ['analyse'], ['document'], P),
      e('exemple-resolu', 'Réponse argumentée commentée.', [], ['exemple-annote'], P),
      e('production', 'Rédiger une réponse argumentée sur un cas.', ['analyse', 'argumentation', 'expression']),
      e('synthese', 'Retenir notions et institutions.'),
      e('revision', 'Rappels espacés.', ['connaissance']),
    ],
    experiences: [
      r('document', 'essentielle', 'Les textes de référence et les situations réelles sont la matière de l’analyse.'),
      r('audio', 'possible', 'Témoignage ou débat réécoutable.'),
      SANS_SIMULATION('Rien à simuler.'),
    ],
  },
  // ─── Langues ─────────────────────────────────────────────────────────────────
  {
    id: 'fait-de-langue',
    label: 'Fait de langue',
    approche: 'Un fait de langue (grammaire, conjugaison, lexique, orthographe) s’observe dans des phrases, se formule en règle et s’automatise par l’emploi en contexte.',
    familles: ['lettres', 'langues'],
    deroule: [
      e('decouvrir', 'Observer des phrases où le fait apparaît.', [], ['texte']),
      e('expliquer', 'Formuler la règle et ses exceptions.', [], ['texte'], P),
      e('exemple-resolu', 'Appliquer la règle sur des phrases, en justifiant.', [], ['texte'], P),
      e('verification', 'Questions courtes sur la règle.', ['connaissance']),
      e('pratique-guidee', 'Exercices d’emploi avec la règle rappelée.', ['application', 'analyse'], ['texte'], P),
      e('pratique-autonome', 'Emploi en contexte sans aide.', ['comprehension', 'application', 'analyse']),
      e('production', 'Rédiger quelques phrases ou un court texte qui emploie le fait.', ['expression', 'argumentation']),
      e('synthese', 'Retenir la règle.'),
      e('revision', 'Exercices espacés.', ['application', 'connaissance']),
    ],
    experiences: [
      r('audio', 'recommandee', 'En langue vivante, entendre la forme correcte aide à la retenir ; utile en français pour la prononciation.'),
      SANS_SIMULATION('Rien à simuler.'),
    ],
  },
  {
    id: 'communication-langue-vivante',
    label: 'Communication en langue vivante',
    approche: 'Une langue vivante s’apprend en la comprenant et en la produisant, à l’oral comme à l’écrit, autour de thèmes et de situations réelles.',
    familles: ['langues'],
    deroule: [
      e('decouvrir', 'Présenter le thème et le vocabulaire utile.', [], ['texte', 'audio']),
      e('ecouter', 'Écouter un document authentique ou un dialogue.', [], ['audio']),
      e('verification', 'Questions de compréhension orale et écrite.', ['connaissance', 'comprehension'], ['audio', 'texte']),
      e('expliquer', 'Présenter les outils de langue utiles à la tâche.', [], ['texte'], P),
      e('pratique-guidee', 'Exercices d’emploi en contexte.', ['application'], ['texte', 'audio'], P),
      e('production', 'Production écrite ou orale sur le thème.', ['application', 'expression'], ['texte', 'audio']),
      e('synthese', 'Retenir vocabulaire et expressions.'),
      e('revision', 'Vocabulaire espacé dans le temps.', ['connaissance']),
    ],
    experiences: [
      r('audio', 'essentielle', 'La compréhension et l’expression orales ne s’apprennent pas sans entendre la langue.'),
      r('document', 'recommandee', 'Documents authentiques (articles, affiches).'),
      SANS_SIMULATION('Rien à simuler.'),
    ],
  },
];

export const METHODES: Record<TypeSavoir, MethodeSavoir> = Object.fromEntries(LISTE.map((m) => [m.id, m])) as Record<TypeSavoir, MethodeSavoir>;

export const TYPES_SAVOIR = LISTE.map((m) => m.id);

/** Pertinence d'un support pour un type de savoir (« possible » si le type ne dit rien sur ce support). */
export function pertinence(type: TypeSavoir, experience: Experience): Pertinence {
  if (experience === 'texte') return 'possible';
  return METHODES[type].experiences.find((x) => x.experience === experience)?.pertinence ?? 'possible';
}
