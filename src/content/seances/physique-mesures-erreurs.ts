import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Mesures et incertitudes, sous-chapitre « erreurs systématiques/aléatoires ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Principes : docs/PRINCIPES-PEDAGOGIQUES.md (on part d'une expérience vécue : mesurer deux fois la même chose).
 */

export const SEANCE_PHYSIQUE_MESURES_ERREURS: Seance = {
  id: 'seance-physique-mesures-erreurs',
  titre: 'Erreurs aléatoires et erreurs systématiques',
  subjectId: 'physique',
  objectif: 'Reconnaître une erreur aléatoire et une erreur systématique, savoir laquelle se réduit en répétant la mesure, et corriger un décalage connu.',
  objectifs: [
    'Reconnaître une erreur aléatoire et une erreur systématique.',
    'Savoir que répéter la mesure réduit l’erreur aléatoire, pas l’erreur systématique.',
    'Calculer la moyenne d’une série de mesures.',
    'Corriger une mesure quand le décalage de l’appareil est connu.',
  ],
  chapterId: 'mesures',
  notions: ['incertitudes'],
  competencyId: 'physique.mesures.resultat',
  sousChapitre: 'physique/mesures/erreurs-systematiques-aleatoires',
  review: 'pending',
  variantes: {
    'q-classer': ['v-classer'],
    'q-reduire': ['v-reduire'],
    'q-moyenne': ['v-moyenne'],
    'q-corriger': ['v-corriger'],
    'q-cible': ['v-cible'],
  },
  limite: 'La séance travaille la reconnaissance des erreurs et la correction d’un décalage ; l’étude statistique complète vient avec les incertitudes de type A.',

  deroule: [
    { kind: 'explication', id: 'e-deux-erreurs' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'question', id: 'q-reduire' },
    { kind: 'question', id: 'q-moyenne' },
    { kind: 'explication', id: 'e-corriger' },
    { kind: 'question', id: 'q-corriger' },
    { kind: 'question', id: 'q-cible' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-deux-erreurs',
      titre: 'Deux sortes d’erreurs',
      approches: [
        {
          titre: 'Ce que tu as déjà vécu',
          texte: 'Si tu chronomètres trois fois la chute d’une balle, tu ne trouves pas trois fois le même temps. Aucune mesure n’est parfaite : l’écart entre la mesure et la valeur vraie s’appelle l’erreur de mesure.\n\nErreur ALÉATOIRE : elle change d’une mesure à l’autre, au hasard, tantôt en plus, tantôt en moins (réflexe de l’opérateur, lecture qui hésite). En répétant la mesure et en faisant la moyenne, les écarts se compensent : l’erreur aléatoire diminue.\n\nErreur SYSTÉMATIQUE : elle décale TOUTES les mesures dans le même sens (balance qui affiche 2 g à vide, appareil mal étalonné). Répéter ne sert à rien : la moyenne garde le même décalage. Il faut corriger l’appareil ou la méthode.',
        },
        {
          titre: 'Plus simplement : la cible',
          texte: 'Imagine des tirs sur une cible.\n\nTirs éparpillés autour du centre : erreur aléatoire.\n\nTirs bien groupés, mais tous à côté du centre : erreur systématique.',
        },
      ],
      exemple: { enonce: 'Une balance affiche 2 g quand le plateau est vide. Quelle erreur commet-on ?', etapes: ['Toutes les pesées seront trop grandes de 2 g, toujours dans le même sens.', 'C’est une erreur systématique.', 'Peser dix fois ne l’enlève pas : il faut régler le zéro (faire la tare).'] },
    },
    {
      id: 'e-corriger',
      titre: 'Corriger un décalage connu',
      approches: [
        {
          titre: 'Retirer le décalage',
          texte: 'Tu viens de voir qu’une erreur systématique décale toujours dans le même sens. Si on connaît ce décalage, on peut le corriger.\n\nUne balance affiche 2 g à vide : elle ajoute 2 g à chaque pesée. Si elle affiche 152 g, la masse vraie est 152 − 2 = 150 g.\n\nRègle : valeur corrigée = valeur lue − décalage (le décalage est ce que l’appareil affiche quand il devrait afficher 0).',
        },
        {
          titre: 'Plus simplement',
          texte: 'L’appareil « triche » toujours de la même quantité. Tu enlèves cette triche.\n\nSi l’appareil affiche trop (décalage positif), le résultat corrigé est plus petit que la lecture.',
        },
      ],
      exemple: { enonce: 'Un voltmètre affiche 0,2 V quand ses fils se touchent (il devrait afficher 0). Il affiche 4,7 V aux bornes d’une pile.', etapes: ['Décalage : + 0,2 V (il affiche trop).', 'Tension corrigée : 4,7 − 0,2 = 4,5 V.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Le tableau mental',
          texte: 'Aléatoire : au hasard, en plus ou en moins. Remède : répéter et faire la moyenne.\n\nSystématique : toujours dans le même sens. Remède : corriger l’appareil ou la méthode (tare, étalonnage, comparaison à une valeur de référence).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Demande-toi : « si je refais la mesure, l’erreur peut-elle changer de sens ? » Oui : aléatoire. Non : systématique.',
        },
      ],
      exemple: { enonce: 'Un élève lit toujours la graduation en se penchant du même côté.', etapes: ['L’erreur de lecture est toujours dans le même sens.', 'C’est une erreur systématique (erreur de parallaxe) : il faut lire en face de la graduation.'] },
    },
    {
      id: 'x-repeter',
      titre: 'Répéter ne corrige pas tout',
      approches: [
        {
          titre: 'La moyenne garde le décalage',
          texte: 'Si une balance ajoute 3 g à chaque pesée, chaque mesure a 3 g de trop. La moyenne de dix mesures a donc encore 3 g de trop.\n\nRépéter compense seulement les écarts qui changent de sens : les erreurs aléatoires.',
        },
        {
          titre: 'Exemple chiffré',
          texte: 'Masse vraie 100 g, balance qui ajoute 3 g : mesures 103,1 ; 102,9 ; 103,0. Moyenne 103,0 g : toujours 3 g de trop.',
        },
      ],
      exemple: { enonce: 'Comment enlever les 3 g en trop ?', etapes: ['Régler le zéro de la balance (tare).', 'Ou retirer 3 g à chaque résultat.'] },
    },
    {
      id: 'x-sens',
      titre: 'Dans quel sens corriger',
      approches: [
        {
          titre: 'Ce que l’appareil affiche à vide',
          texte: 'Si l’appareil affiche 5 g à vide, il ajoute 5 g à tout. Pour retrouver la vraie valeur, on RETIRE 5 g : 245 − 5 = 240 g.\n\nAjouter le décalage doublerait l’erreur.',
        },
        {
          titre: 'Contrôle de bon sens',
          texte: 'L’appareil affiche trop : la vraie valeur est donc plus petite que la lecture.',
        },
      ],
      exemple: { enonce: 'Balance : 1 g à vide, lecture 81 g.', etapes: ['Elle affiche 1 g de trop.', 'Masse vraie : 81 − 1 = 80 g.'] },
    },
  ],

  hypotheses: [
    { id: 'repeter-tout', erreurId: 'physique.mesures.repetition-corrige-systematique', libelle: 'tu penses peut-être que répéter la mesure et faire la moyenne enlève aussi l’erreur systématique', sondes: ['s-moyenne-decalee'], explication: 'x-repeter', transferts: ['t-repeter'] },
    { id: 'sens-correction', erreurId: 'physique.mesures.correction-decalage-inversee', libelle: 'tu as peut-être ajouté le décalage au lieu de le retirer', sondes: ['s-sens'], explication: 'x-sens', transferts: ['t-corriger'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-classer',
      accompagnement: { nouveauxCas: ['v-reduire', 'v-classer'] },
      enonce: 'Range chaque situation : erreur aléatoire ou erreur systématique ?',
      format: {
        kind: 'classement',
        elements: ['Un chronomètre déclenché à la main, avec un réflexe plus ou moins rapide', 'Une balance qui affiche 2 g à vide', 'Une aiguille qui tremble et qu’on lit un peu au hasard', 'Un thermomètre mal étalonné qui indique toujours 1 °C de trop'],
        categories: [{ id: 'aleatoire', label: 'Aléatoire' }, { id: 'systematique', label: 'Systématique' }],
        attendu: ['aleatoire', 'systematique', 'aleatoire', 'systematique'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-erreur', contexte: 'laboratoire' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'systematique' }, texte: 'Le réflexe change d’un essai à l’autre, tantôt trop tôt, tantôt trop tard : c’est au hasard, donc aléatoire.' },
        { si: { element: 1, categorie: 'aleatoire' }, texte: 'Les 2 g s’ajoutent à CHAQUE pesée, toujours dans le même sens : c’est systématique.' },
        { si: { element: 3, categorie: 'aleatoire' }, texte: '« Toujours 1 °C de trop » : même sens à chaque fois, donc systématique.' },
      ],
      retourJuste: 'Oui : au hasard → aléatoire ; toujours dans le même sens → systématique.',
      retourFaux: 'Réflexe et aiguille qui tremble : au hasard, aléatoire. Balance à 2 g et thermomètre décalé : toujours le même sens, systématique.',
    },
    {
      id: 'q-reduire',
      accompagnement: { nouveauxCas: ['v-moyenne', 'v-reduire'] },
      enonce: 'Une balance affiche 3 g à vide. On pèse 10 fois un objet et on fait la moyenne. Que devient l’erreur de 3 g ?',
      format: { kind: 'choix', choix: ['Elle reste : la moyenne a encore 3 g de trop', 'Elle disparaît grâce à la moyenne', 'Elle est divisée par 10', 'Elle devient une erreur aléatoire'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'repeter-ou-corriger', contexte: 'balance' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['repeter-tout'] }, { si: { choix: 2 }, hypotheses: ['repeter-tout'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Chaque pesée a 3 g de trop, donc leur moyenne aussi. La moyenne ne compense que des écarts de sens différents.' },
        { si: { choix: 2 }, texte: 'On divise la SOMME par 10, mais la somme a 10 × 3 g de trop : la moyenne garde 3 g de trop.' },
        { si: { choix: 3 }, texte: 'Le décalage ne change pas de nature : il est toujours dans le même sens, il reste systématique.' },
      ],
      retourJuste: 'Oui : répéter ne corrige pas un décalage. Il faut faire la tare.',
      retourFaux: 'Chaque mesure a 3 g de trop, la moyenne aussi. Répéter réduit seulement l’erreur aléatoire.',
    },
    {
      id: 'q-moyenne',
      accompagnement: { nouveauxCas: ['v-corriger', 'v-moyenne'] },
      enonce: 'On mesure 4 fois une longueur : 12,1 cm ; 12,3 cm ; 11,9 cm ; 12,1 cm. Quelle est la moyenne, en cm ?',
      format: { kind: 'nombre', attendu: '12.1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-moyenne', contexte: 'longueur' } },
      indice: 'Additionne les 4 mesures, puis divise par 4.',
      pourquoiFaux: [{ si: { valeur: '48.4' }, texte: '48,4 est la SOMME des quatre mesures. La moyenne, c’est cette somme divisée par le nombre de mesures.' }],
      retourJuste: 'Oui : 48,4 ÷ 4 = 12,1 cm. Les écarts en plus et en moins se sont compensés.',
      retourFaux: 'Somme : 12,1 + 12,3 + 11,9 + 12,1 = 48,4. Moyenne : 48,4 ÷ 4 = 12,1 cm.',
    },
    {
      id: 'q-corriger',
      accompagnement: { raisonnement: 'r-corriger', guidage: ['g-decalage'], nouveauxCas: ['v-cible', 'v-corriger'] },
      enonce: 'Une balance affiche 5 g quand le plateau est vide. Avec un objet, elle affiche 245 g. Quelle est la masse vraie de l’objet, en g ?',
      format: { kind: 'nombre', attendu: '240' },
      evaluation: { niveau: 'application', situation: { capacite: 'corriger-decalage', contexte: 'balance' } },
      indice: 'La balance ajoute 5 g à tout ce qu’elle pèse.',
      diagnostics: [{ si: { valeur: '250' }, hypotheses: ['sens-correction'] }],
      pourquoiFaux: [{ si: { valeur: '250' }, texte: 'Tu as ajouté les 5 g. Or la balance affiche déjà 5 g de trop : il faut les enlever.' }],
      retourJuste: 'Oui : 245 − 5 = 240 g.',
      retourFaux: 'La balance ajoute 5 g : masse vraie = 245 − 5 = 240 g.',
    },
    {
      id: 'q-cible',
      accompagnement: { nouveauxCas: ['v-moyenne', 'v-cible'] },
      enonce: 'Cinq élèves mesurent la même période et trouvent tous environ 2,10 s, alors que la valeur de référence est 2,00 s. Quel type d’erreur faut-il soupçonner ?',
      format: { kind: 'choix', choix: ['Une erreur systématique', 'Une erreur aléatoire', 'Aucune erreur : les mesures sont proches', 'Une erreur de calcul de la moyenne'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-erreur', contexte: 'resultats-groupes' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une erreur aléatoire éparpillerait les résultats autour de 2,00 s. Ici ils sont groupés, mais tous décalés.' },
        { si: { choix: 2 }, texte: 'Des mesures proches entre elles peuvent être toutes fausses : elles sont groupées loin de la référence.' },
        { si: { choix: 3 }, texte: 'Chaque élève a trouvé environ 2,10 s : le problème est dans la mesure, pas dans la moyenne.' },
      ],
      retourJuste: 'Oui : groupées mais décalées, comme des tirs serrés à côté du centre.',
      retourFaux: 'Résultats groupés, tous décalés du même côté : c’est le signe d’une erreur systématique (méthode ou appareil).',
    },

    // ─── Variantes ───
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-reduire', 'v-cible'] },
      enonce: 'Range chaque situation : erreur aléatoire ou erreur systématique ?',
      format: {
        kind: 'classement',
        elements: ['Une règle dont le début est usé : le zéro est décalé', 'Une lecture de volume faite toujours en regardant d’en haut', 'Un courant d’air qui fait varier la mesure d’une balance très sensible'],
        categories: [{ id: 'aleatoire', label: 'Aléatoire' }, { id: 'systematique', label: 'Systématique' }],
        attendu: ['systematique', 'systematique', 'aleatoire'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-erreur', contexte: 'lecture' } },
      retourJuste: 'Oui : zéro décalé et lecture toujours d’en haut → systématique ; courant d’air → aléatoire.',
      retourFaux: 'Zéro usé et lecture toujours du même côté décalent dans le même sens : systématique. Le courant d’air agit au hasard : aléatoire.',
    },
    {
      id: 'v-reduire',
      accompagnement: { nouveauxCas: ['v-moyenne', 't-repeter'] },
      enonce: 'Quelle erreur diminue quand on répète la mesure et qu’on fait la moyenne ?',
      format: { kind: 'choix', choix: ['L’erreur aléatoire', 'L’erreur systématique', 'Les deux', 'Aucune des deux'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'repeter-ou-corriger', contexte: 'regle-generale' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['repeter-tout'] }, { si: { choix: 2 }, hypotheses: ['repeter-tout'] }],
      retourJuste: 'Oui : seuls les écarts au hasard se compensent dans la moyenne.',
      retourFaux: 'La moyenne compense les écarts en plus et en moins : l’erreur aléatoire. Le décalage systématique reste.',
    },
    {
      id: 'v-moyenne',
      accompagnement: { nouveauxCas: ['v-corriger', 'v-reduire'] },
      enonce: 'On chronomètre 5 fois une chute : 0,62 s ; 0,58 s ; 0,60 s ; 0,61 s ; 0,59 s. Quelle est la moyenne, en s ?',
      format: { kind: 'nombre', attendu: '0.6' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-moyenne', contexte: 'chute' } },
      retourJuste: 'Oui : 3,00 ÷ 5 = 0,60 s.',
      retourFaux: 'Somme : 3,00 s. Moyenne : 3,00 ÷ 5 = 0,60 s.',
    },
    {
      id: 'v-corriger',
      accompagnement: { nouveauxCas: ['v-cible', 't-corriger'] },
      enonce: 'Un voltmètre affiche 0,3 V quand ses fils se touchent. Aux bornes d’une pile, il affiche 9,3 V. Quelle est la tension vraie, en V ?',
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'corriger-decalage', contexte: 'voltmetre' } },
      diagnostics: [{ si: { valeur: '9.6' }, hypotheses: ['sens-correction'] }],
      retourJuste: 'Oui : 9,3 − 0,3 = 9,0 V.',
      retourFaux: 'Il affiche 0,3 V de trop : 9,3 − 0,3 = 9,0 V.',
    },
    {
      id: 'v-cible',
      accompagnement: { nouveauxCas: ['v-moyenne', 'v-classer'] },
      enonce: 'Des mesures très dispersées (1,8 s ; 2,3 s ; 1,9 s ; 2,2 s) ont une moyenne proche de la référence 2,0 s. Quelle erreur domine ?',
      format: { kind: 'choix', choix: ['L’erreur aléatoire', 'L’erreur systématique', 'Aucune erreur', 'Une erreur de lecture de la référence'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-erreur', contexte: 'resultats-disperses' } },
      retourJuste: 'Oui : dispersées autour de la bonne valeur, comme des tirs éparpillés autour du centre.',
      retourFaux: 'Dispersion autour de la référence, sans décalage : l’erreur aléatoire domine.',
    },

    // ─── Transferts ───
    {
      id: 't-repeter',
      enonce: 'Un chronomètre retarde : il démarre toujours 0,2 s trop tard. Faire 20 mesures et en prendre la moyenne permet-il d’éliminer ce retard ?',
      format: { kind: 'choix', choix: ['Non : la moyenne garde le retard de 0,2 s', 'Oui : la moyenne l’efface', 'Oui, si on fait au moins 20 mesures', 'Non, car la moyenne double le retard'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'repeter-ou-corriger', contexte: 'chronometre' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['repeter-tout'] }, { si: { choix: 2 }, hypotheses: ['repeter-tout'] }],
      retourJuste: 'Oui : un retard toujours dans le même sens reste dans la moyenne.',
      retourFaux: 'Le retard est systématique : chaque mesure l’a, la moyenne aussi. Il faut corriger le chronomètre.',
    },
    {
      id: 't-corriger',
      enonce: 'Un thermomètre indique 2 °C dans de la glace fondante (qui est à 0 °C). Il indique 37 °C dans un bain. Quelle est la température vraie du bain, en °C ?',
      format: { kind: 'nombre', attendu: '35' },
      evaluation: { niveau: 'application', situation: { capacite: 'corriger-decalage', contexte: 'thermometre' } },
      diagnostics: [{ si: { valeur: '39' }, hypotheses: ['sens-correction'] }],
      retourJuste: 'Oui : il indique 2 °C de trop, 37 − 2 = 35 °C.',
      retourFaux: 'À 0 °C il indique 2 °C : il ajoute 2 °C. Température vraie : 37 − 2 = 35 °C.',
    },

    // ─── Sondes ───
    {
      id: 's-moyenne-decalee',
      enonce: 'Chaque mesure a 3 g de trop. La moyenne de ces mesures a :',
      format: { kind: 'choix', choix: ['encore 3 g de trop', '0 g de trop'], bonne: 0 },
      sonde: { hypothese: 'repeter-tout', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : un décalage commun se retrouve dans la moyenne.',
      retourFaux: 'Si toutes les mesures ont 3 g de trop, leur moyenne a aussi 3 g de trop.',
    },
    {
      id: 's-sens',
      enonce: 'Une balance affiche 5 g à vide. La masse vraie est donc :',
      format: { kind: 'choix', choix: ['plus petite que la lecture', 'plus grande que la lecture'], bonne: 0 },
      sonde: { hypothese: 'sens-correction', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : elle affiche trop, la vraie valeur est plus petite.',
      retourFaux: 'Elle affiche 5 g de trop : la vraie masse est plus petite que ce qu’on lit.',
    },

    // ─── Appui : raisonnement puis guidage ───
    {
      id: 'r-corriger',
      appui: 'raisonnement',
      enonce: 'La balance affiche 5 g alors que le plateau est vide. Qu’est-ce que cela veut dire ?',
      format: { kind: 'choix', choix: ['Elle ajoute 5 g à chaque pesée', 'Elle enlève 5 g à chaque pesée', 'Elle se trompe au hasard', 'Elle est juste'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['sens-correction'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Vide, elle devrait afficher 0 g ; elle affiche 5 g : elle en met 5 de PLUS.' },
        { si: { choix: 2 }, texte: 'Le décalage est le même à chaque fois (5 g) : ce n’est pas au hasard.' },
        { si: { choix: 3 }, texte: 'Une balance juste affiche 0 g à vide.' },
      ],
      retourJuste: 'Exact. Pourquoi : à vide, une balance juste affiche 0 ; celle-ci affiche 5 g. Elle ajoute donc 5 g à tout.',
      retourFaux: 'À vide, elle devrait afficher 0 g. Elle affiche 5 g : elle ajoute 5 g à chaque pesée.',
    },
    {
      id: 'g-decalage',
      appui: 'guidage',
      enonce: 'La balance ajoute 5 g. Elle affiche 245 g. Pour retrouver la masse vraie, que fait-on ?',
      format: { kind: 'choix', choix: ['245 − 5', '245 + 5', '245 × 5', '245 ÷ 5'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ajouter 5 g doublerait l’erreur : la balance en a déjà mis 5 de trop.' },
        { si: { choix: 2 }, texte: 'Le décalage s’ajoute, il ne multiplie pas.' },
        { si: { choix: 3 }, texte: 'Le décalage s’ajoute, il ne divise pas.' },
      ],
      retourJuste: 'Exact : on retire ce qu’elle a ajouté. 245 − 5 = 240 g.',
      retourFaux: 'Elle a ajouté 5 g : on les retire. 245 − 5 = 240 g.',
    },
  ],
};
