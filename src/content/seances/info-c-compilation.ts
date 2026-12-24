import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Programmation C, sous-chapitre « compilation ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la structure d'un programme C et ses règles de ponctuation (séances précédentes),
 * et le processeur qui n'exécute que du langage machine (chapitre Architecture).
 */

export const SEANCE_INFO_C_COMPILATION: Seance = {
  id: 'seance-info-c-compilation',
  titre: 'Compiler et exécuter un programme C',
  subjectId: 'informatique',
  objectif: 'Expliquer le rôle du compilateur (traduire le fichier source .c en programme exécutable), ordonner les étapes écrire → compiler → corriger → exécuter, et distinguer une erreur de compilation (syntaxe) d’une erreur à l’exécution (logique).',
  objectifs: [
    'Donner le rôle du compilateur.',
    'Ordonner les étapes de production d’un programme.',
    'Lire la commande gcc.',
    'Distinguer erreur de syntaxe et erreur de logique.',
  ],
  chapterId: 'programmation-c',
  notions: ['langage-c'],
  competencyId: 'info.c.traduire',
  sousChapitre: 'informatique/programmation-c/compilation',
  review: 'pending',
  variantes: {
    'q-role': ['v-role'],
    'q-etapes': ['v-etapes'],
    'q-gcc': ['v-gcc'],
    'q-erreur': ['v-erreur'],
  },
  limite: 'Compilation d’un fichier unique avec gcc ; l’édition de liens n’est pas détaillée.',

  deroule: [
    { kind: 'explication', id: 'e-compiler' },
    { kind: 'question', id: 'q-role' },
    { kind: 'question', id: 'q-etapes' },
    { kind: 'explication', id: 'e-erreurs' },
    { kind: 'question', id: 'q-gcc' },
    { kind: 'question', id: 'q-erreur' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-compiler',
      titre: 'Du texte au programme',
      approches: [
        {
          titre: 'Le compilateur',
          texte: 'Tu sais que le processeur n’exécute que du langage machine (des 0 et des 1). Le fichier que tu écris, moyenne.c, est un FICHIER SOURCE, du texte lisible. Le COMPILATEUR le TRADUIT en un programme EXÉCUTABLE :\ngcc moyenne.c -o moyenne\npuis on l’exécute : ./moyenne\n\n-o moyenne donne le nom de l’exécutable. Étapes : écrire → compiler → corriger les erreurs signalées → recompiler → exécuter.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le compilateur est un traducteur : du C (pour les humains) vers le langage machine (pour le processeur).',
        },
      ],
      exemple: { enonce: 'On modifie moyenne.c. Faut-il recompiler ?', etapes: ['L’exécutable est l’ancienne traduction.', 'Oui, recompiler.'] },
    },
    {
      id: 'e-erreurs',
      titre: 'Deux sortes d’erreurs',
      approches: [
        {
          titre: 'Syntaxe ou logique',
          texte: 'Tu sais compiler. Le compilateur signale les erreurs de SYNTAXE : point-virgule oublié, variable non déclarée, accolade manquante. Tant qu’elles existent, aucun exécutable n’est produit.\n\nMais un programme qui compile peut encore être FAUX : une erreur de LOGIQUE (diviser par 4 au lieu de 5, i <= n au lieu de i < n) ne se voit qu’à l’EXÉCUTION, en testant avec des valeurs dont on connaît le résultat.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Compilation réussie = phrases bien écrites. Pas forcément = bonne réponse.',
        },
      ],
      exemple: { enonce: 'Moyenne de 10 et 14 affichée : 6.', etapes: ['Le programme compile.', 'Erreur de logique (somme mal faite ou mauvaise division).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Fichier source (.c) → compilateur → exécutable.\ngcc fichier.c -o nom ; puis ./nom.\nÉcrire → compiler → corriger → exécuter → tester.\nErreur de syntaxe : signalée à la compilation. Erreur de logique : visible seulement en testant.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Teste ton programme avec un cas dont tu connais déjà la réponse.',
        },
      ],
      exemple: { enonce: 'Variable utilisée sans être déclarée.', etapes: ['Erreur de compilation.'] },
    },
    {
      id: 'x-erreur',
      titre: 'Compiler ne prouve pas que c’est juste',
      approches: [
        {
          titre: 'Le compilateur ne connaît pas ton intention',
          texte: 'Le compilateur vérifie que le code respecte les règles du C, pas qu’il fait ce que tu voulais. s / 4 au lieu de s / 5 est parfaitement correct en C : il compile, mais la moyenne est fausse. Seuls des tests à l’exécution révèlent ce type d’erreur.',
        },
        {
          titre: 'Repère',
          texte: 'Règle du langage violée ⇒ compilation. Mauvais résultat ⇒ logique.',
        },
      ],
      exemple: { enonce: 'Boucle qui affiche 11 valeurs au lieu de 10.', etapes: ['Compile ; erreur de logique.'] },
    },
    {
      id: 'x-role',
      titre: 'Traduire, pas exécuter',
      approches: [
        {
          titre: 'Deux étapes distinctes',
          texte: 'Le compilateur ne lance pas le programme : il produit un fichier exécutable. C’est ensuite le système qui l’exécute (./moyenne). Il ne corrige pas non plus les erreurs : il les signale, et c’est le programmeur qui corrige.',
        },
        {
          titre: 'Repère',
          texte: 'gcc traduit ; ./programme exécute.',
        },
      ],
      exemple: { enonce: 'gcc signale « expected ; ».', etapes: ['Le programmeur ajoute le ; puis recompile.'] },
    },
  ],

  hypotheses: [
    { id: 'compile-juste', erreurId: 'informatique.c.compile-juste', libelle: 'tu penses peut-être qu’un programme qui compile donne forcément le bon résultat', sondes: ['s-erreur'], explication: 'x-erreur', transferts: ['t-erreur'] },
    { id: 'compilateur-execute', erreurId: 'informatique.c.role-compilateur', libelle: 'tu penses peut-être que le compilateur exécute ou corrige le programme', sondes: ['s-role'], explication: 'x-role', transferts: ['t-role'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-role',
      accompagnement: { nouveauxCas: ['v-etapes', 'v-role'] },
      enonce: 'Quel est le rôle du compilateur ?',
      format: { kind: 'choix', choix: ['Traduire le fichier source en programme exécutable', 'Exécuter le programme ligne par ligne', 'Corriger automatiquement les erreurs', 'Écrire le programme à la place du programmeur'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-compilateur', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['compilateur-execute'] }, { si: { choix: 2 }, hypotheses: ['compilateur-execute'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’exécution vient après, quand on lance l’exécutable.' },
        { si: { choix: 2 }, texte: 'Il signale les erreurs ; c’est le programmeur qui corrige.' },
        { si: { choix: 3 }, texte: 'Il traduit ce qui est écrit.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Il traduit le source en exécutable.',
    },
    {
      id: 'q-etapes',
      accompagnement: { nouveauxCas: ['v-gcc', 'v-etapes'] },
      enonce: 'Range les étapes de production d’un programme C.',
      format: { kind: 'ordre', etapes: ['Écrire le fichier source moyenne.c', 'Compiler avec gcc', 'Corriger les erreurs signalées et recompiler', 'Exécuter ./moyenne et tester'] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'etapes-production', contexte: 'moyenne' } },
      retourJuste: 'Oui.',
      retourFaux: 'Écrire, compiler, corriger, exécuter.',
    },
    {
      id: 'q-gcc',
      accompagnement: { nouveauxCas: ['v-erreur', 'v-gcc'] },
      enonce: 'Dans gcc notes.c -o bulletin, que désigne bulletin ?',
      format: { kind: 'choix', choix: ['Le nom du programme exécutable produit', 'Le fichier source', 'Une option d’affichage', 'Le nom du compilateur'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'commande-gcc', contexte: 'option-o' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le source est notes.c.' },
        { si: { choix: 2 }, texte: '-o signifie « output » : le fichier produit.' },
        { si: { choix: 3 }, texte: 'Le compilateur est gcc.' },
      ],
      retourJuste: 'Oui : on l’exécute avec ./bulletin.',
      retourFaux: '-o bulletin : nom de l’exécutable.',
    },
    {
      id: 'q-erreur',
      accompagnement: { raisonnement: 'r-regles', guidage: ['g-test'], nouveauxCas: ['v-role', 'v-erreur'] },
      enonce: 'Un programme compile sans erreur mais affiche 13 comme moyenne de 10 et 12. De quel type d’erreur s’agit-il ?',
      format: { kind: 'choix', choix: ['Une erreur de logique', 'Une erreur de syntaxe', 'Aucune erreur : il compile', 'Une panne du compilateur'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'type-erreur', contexte: 'moyenne' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['compile-juste'] }, { si: { choix: 2 }, hypotheses: ['compile-juste'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une erreur de syntaxe empêcherait la compilation.' },
        { si: { choix: 2 }, texte: 'Compiler ne garantit pas un résultat juste : la moyenne est 11.' },
        { si: { choix: 3 }, texte: 'Le compilateur a fait son travail ; le calcul écrit est faux.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Il compile mais calcule faux : logique.',
    },

    // ─── Variantes ───
    {
      id: 'v-role',
      accompagnement: { nouveauxCas: ['v-etapes', 'v-gcc'] },
      enonce: 'Le processeur peut-il exécuter directement le fichier texte moyenne.c ?',
      format: { kind: 'choix', choix: ['Non : il faut d’abord le compiler', 'Oui', 'Oui, s’il est court', 'Seulement avec Internet'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-compilateur', contexte: 'processeur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['compilateur-execute'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Il n’exécute que du langage machine.',
    },
    {
      id: 'v-etapes',
      accompagnement: { nouveauxCas: ['v-gcc', 'v-erreur'] },
      enonce: 'On vient de corriger une faute dans le fichier source. Avant d’exécuter, il faut :',
      format: { kind: 'choix', choix: ['recompiler', 'exécuter directement l’ancien programme', 'supprimer le fichier source', 'redémarrer l’ordinateur'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'etapes-production', contexte: 'recompiler' } },
      retourJuste: 'Oui.',
      retourFaux: 'Recompiler pour produire un nouvel exécutable.',
    },
    {
      id: 'v-gcc',
      accompagnement: { nouveauxCas: ['v-erreur', 'v-role'] },
      enonce: 'Quelle commande compile somme.c en un exécutable nommé somme ?',
      format: { kind: 'choix', choix: ['gcc somme.c -o somme', 'gcc somme -o somme.c', './somme.c', 'printf somme.c'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'commande-gcc', contexte: 'somme' } },
      retourJuste: 'Oui.',
      retourFaux: 'gcc source.c -o executable.',
    },
    {
      id: 'v-erreur',
      accompagnement: { nouveauxCas: ['v-role', 'v-etapes'] },
      enonce: 'Le compilateur signale « expected ‘;’ before ‘return’ ». Type d’erreur ?',
      format: { kind: 'choix', choix: ['Erreur de syntaxe', 'Erreur de logique', 'Erreur à l’exécution', 'Aucune'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'type-erreur', contexte: 'pointvirgule' } },
      retourJuste: 'Oui : point-virgule oublié.',
      retourFaux: 'Signalée par le compilateur : syntaxe.',
    },

    // ─── Transferts ───
    {
      id: 't-erreur',
      enonce: 'Un élève affirme : « Mon programme de calcul de la TVA compile sans erreur, donc il est juste. » Que lui répondre ?',
      format: { kind: 'choix', choix: ['Il faut encore le tester avec des valeurs connues', 'Il a raison', 'Il faut le recompiler deux fois', 'Il faut changer de compilateur'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'type-erreur', contexte: 'tva' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['compile-juste'] }, { si: { choix: 2 }, hypotheses: ['compile-juste'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Compiler ≠ juste : tester.',
    },
    {
      id: 't-role',
      enonce: 'Après gcc caisse.c -o caisse, rien ne s’affiche à l’écran. Que faut-il faire pour voir le programme fonctionner ?',
      format: { kind: 'choix', choix: ['Lancer ./caisse', 'Attendre que gcc l’exécute', 'Recompiler', 'Ouvrir caisse.c'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-compilateur', contexte: 'caisse' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['compilateur-execute'] }],
      retourJuste: 'Oui : gcc traduit, ./caisse exécute.',
      retourFaux: 'gcc ne lance pas le programme : ./caisse.',
    },

    // ─── Sondes ───
    {
      id: 's-erreur',
      enonce: 'Un programme qui compile peut-il donner un résultat faux ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      sonde: { hypothese: 'compile-juste', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Oui.',
    },
    {
      id: 's-role',
      enonce: 'Le compilateur :',
      format: { kind: 'choix', choix: ['traduit le programme', 'exécute le programme'], bonne: 0 },
      sonde: { hypothese: 'compilateur-execute', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il traduit.',
    },

    // ─── Appui ───
    {
      id: 'r-regles',
      appui: 'raisonnement',
      enonce: 'Le compilateur vérifie :',
      format: { kind: 'choix', choix: ['que le code respecte les règles du C', 'que le résultat est celui que tu voulais'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['compile-juste'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Il ne connaît pas ton intention, seulement la grammaire du C.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Les règles du C.',
    },
    {
      id: 'g-test',
      appui: 'guidage',
      enonce: 'La vraie moyenne de 10 et 12 est :',
      format: { kind: 'nombre', attendu: '11' },
      diagnostics: [{ si: { valeur: '13' }, hypotheses: ['compile-juste'] }],
      pourquoiFaux: [{ si: { valeur: '13' }, texte: '(10 + 12) ÷ 2 = 11.' }],
      retourJuste: 'Exact : afficher 13 révèle une erreur de logique.',
      retourFaux: '11 : le programme se trompe.',
    },
  ],
};
