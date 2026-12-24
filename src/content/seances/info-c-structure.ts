import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Programmation C, sous-chapitre « structure d'un programme C ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la structure d'un algorithme (déclarations, Début … Fin) du chapitre Algorithmique.
 */

export const SEANCE_INFO_C_STRUCTURE: Seance = {
  id: 'seance-info-c-structure',
  titre: 'Structure d’un programme C',
  subjectId: 'informatique',
  objectif: 'Reconnaître les parties d’un programme C : #include <stdio.h>, la fonction main, les accolades d’un bloc, le point-virgule à la fin de chaque instruction et return 0.',
  objectifs: [
    'Donner le rôle de #include <stdio.h>.',
    'Savoir que l’exécution commence par main.',
    'Repérer point-virgule et accolades.',
    'Ordonner les lignes d’un programme minimal.',
  ],
  chapterId: 'programmation-c',
  notions: ['langage-c'],
  competencyId: 'info.c.traduire',
  sousChapitre: 'informatique/programmation-c/structure-programme-c',
  review: 'pending',
  variantes: {
    'q-include': ['v-include'],
    'q-main': ['v-main'],
    'q-ordre': ['v-ordre'],
    'q-pointvirgule': ['v-pointvirgule'],
  },
  limite: 'Programme à une seule fonction (main).',

  deroule: [
    { kind: 'explication', id: 'e-structure' },
    { kind: 'question', id: 'q-include' },
    { kind: 'question', id: 'q-main' },
    { kind: 'explication', id: 'e-syntaxe' },
    { kind: 'question', id: 'q-ordre' },
    { kind: 'question', id: 'q-pointvirgule' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-structure',
      titre: 'Du pseudo-code au C',
      approches: [
        {
          titre: 'Les parties d’un programme',
          texte: 'Tu sais écrire un algorithme avec Début … Fin. En C, le programme minimal est :\n#include <stdio.h>\nint main(void) {\n    printf("Bonjour\\n");\n    return 0;\n}\n\n• #include <stdio.h> inclut la bibliothèque des entrées-sorties (printf, scanf) ;\n• main est la fonction PRINCIPALE : l’exécution COMMENCE toujours par elle ;\n• return 0 indique que le programme s’est terminé normalement.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Début … Fin devient int main(void) { … return 0; }.',
        },
      ],
      exemple: { enonce: 'Sans #include <stdio.h>, peut-on utiliser printf ?', etapes: ['printf est défini dans stdio.h.', 'Le compilateur signale un problème.'] },
    },
    {
      id: 'e-syntaxe',
      titre: 'Points-virgules et accolades',
      approches: [
        {
          titre: 'La ponctuation du C',
          texte: 'Tu connais les parties du programme. Deux règles de ponctuation :\n• chaque INSTRUCTION se termine par un POINT-VIRGULE ; (printf(…); return 0;) ;\n• un BLOC d’instructions est délimité par des ACCOLADES { } (le corps de main, plus tard celui d’un if ou d’une boucle).\n\nLes lignes #include et int main(void) { ne sont pas des instructions : pas de point-virgule à leur fin.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Point-virgule = fin de phrase. Accolades = début et fin d’un paragraphe.',
        },
      ],
      exemple: { enonce: 'printf("Salut\\n") sans ;', etapes: ['Erreur de syntaxe signalée à la compilation.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: '#include <stdio.h> : bibliothèque d’entrées-sorties.\nint main(void) { … } : l’exécution commence ici.\n; à la fin de chaque instruction ; { } autour d’un bloc.\nreturn 0; : fin normale.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Compte les accolades : autant d’ouvrantes que de fermantes.',
        },
      ],
      exemple: { enonce: 'Programme qui n’affiche rien.', etapes: ['int main(void) { return 0; } est valide.'] },
    },
    {
      id: 'x-pointvirgule',
      titre: 'Où mettre le point-virgule',
      approches: [
        {
          titre: 'Après chaque instruction, pas ailleurs',
          texte: 'Le point-virgule termine une INSTRUCTION (un appel de printf, une affectation, return). Il ne se met pas après #include (c’est une directive pour le préprocesseur), ni juste après int main(void) (c’est l’en-tête d’une fonction, suivi de son bloc).',
        },
        {
          titre: 'Repère',
          texte: 'Instruction ⇒ ; — directive ou en-tête ⇒ pas de ;.',
        },
      ],
      exemple: { enonce: 'return 0', etapes: ['Instruction : return 0;'] },
    },
    {
      id: 'x-main',
      titre: 'Tout commence par main',
      approches: [
        {
          titre: 'Le point d’entrée',
          texte: 'Peu importe l’ordre des lignes dans le fichier : l’exécution démarre à la première instruction de main. Un programme C sans main ne peut pas s’exécuter. Ce n’est pas forcément la première ligne du fichier (celle-ci est souvent #include).',
        },
        {
          titre: 'Repère',
          texte: 'main = Début de l’algorithme.',
        },
      ],
      exemple: { enonce: 'Où commence l’exécution ?', etapes: ['À la première instruction dans les accolades de main.'] },
    },
  ],

  hypotheses: [
    { id: 'pointvirgule', erreurId: 'informatique.c.point-virgule', libelle: 'tu as peut-être placé ou oublié un point-virgule au mauvais endroit', sondes: ['s-pointvirgule'], explication: 'x-pointvirgule', transferts: ['t-pointvirgule'] },
    { id: 'debut', erreurId: 'informatique.c.point-entree', libelle: 'tu penses peut-être que l’exécution commence à la première ligne du fichier plutôt que dans main', sondes: ['s-main'], explication: 'x-main', transferts: ['t-main'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-include',
      accompagnement: { nouveauxCas: ['v-main', 'v-include'] },
      enonce: 'À quoi sert la ligne #include <stdio.h> ?',
      format: { kind: 'choix', choix: ['À inclure la bibliothèque des entrées-sorties (printf, scanf)', 'À déclarer une variable', 'À démarrer le programme', 'À afficher « stdio »'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-include', contexte: 'stdio' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une variable se déclare avec un type : int x;' },
        { si: { choix: 2 }, texte: 'Le programme démarre dans main.' },
        { si: { choix: 3 }, texte: 'Elle n’affiche rien.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'stdio = standard input/output.',
    },
    {
      id: 'q-main',
      accompagnement: { nouveauxCas: ['v-ordre', 'v-main'] },
      enonce: 'Par où commence l’exécution d’un programme C ?',
      format: { kind: 'choix', choix: ['Par la fonction main', 'Par la première ligne du fichier', 'Par #include', 'Par return 0'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-main', contexte: 'debut' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['debut'] }, { si: { choix: 2 }, hypotheses: ['debut'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La première ligne est souvent #include, qui n’est pas exécutée comme une instruction.' },
        { si: { choix: 2 }, texte: '#include prépare la compilation.' },
        { si: { choix: 3 }, texte: 'return 0 termine main.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Par main.',
    },
    {
      id: 'q-ordre',
      accompagnement: { nouveauxCas: ['v-pointvirgule', 'v-ordre'] },
      enonce: 'Range les lignes d’un programme C minimal.',
      format: { kind: 'ordre', etapes: ['#include <stdio.h>', 'int main(void) {', 'printf("Bonjour\\n");', 'return 0;', '}'] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ordonner-programme', contexte: 'bonjour' } },
      retourJuste: 'Oui.',
      retourFaux: 'include, en-tête de main, instructions, return, accolade fermante.',
    },
    {
      id: 'q-pointvirgule',
      accompagnement: { raisonnement: 'r-instruction', guidage: ['g-include'], nouveauxCas: ['v-include', 'v-pointvirgule'] },
      enonce: 'Laquelle de ces lignes doit se terminer par un point-virgule ?',
      format: { kind: 'choix', choix: ['return 0', '#include <stdio.h>', 'int main(void) {', '}'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'ponctuation', contexte: 'quatre-lignes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pointvirgule'] }, { si: { choix: 2 }, hypotheses: ['pointvirgule'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '#include est une directive, pas une instruction.' },
        { si: { choix: 2 }, texte: 'C’est l’en-tête de main, suivi de son bloc.' },
        { si: { choix: 3 }, texte: 'Une accolade ferme un bloc.' },
      ],
      retourJuste: 'Oui : return 0; est une instruction.',
      retourFaux: 'Seule l’instruction return 0 prend un ;.',
    },

    // ─── Variantes ───
    {
      id: 'v-include',
      accompagnement: { nouveauxCas: ['v-main', 'v-ordre'] },
      enonce: 'Que signifie return 0; à la fin de main ?',
      format: { kind: 'choix', choix: ['Le programme s’est terminé normalement', 'Le résultat affiché est 0', 'On recommence le programme', 'Une erreur s’est produite'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-include', contexte: 'return' } },
      retourJuste: 'Oui.',
      retourFaux: 'Fin normale.',
    },
    {
      id: 'v-main',
      accompagnement: { nouveauxCas: ['v-ordre', 'v-pointvirgule'] },
      enonce: 'Un fichier C ne contient pas de fonction main. Peut-on l’exécuter comme programme ?',
      format: { kind: 'choix', choix: ['Non', 'Oui', 'Oui, à partir de la première ligne', 'Seulement sous Linux'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-main', contexte: 'sans-main' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['debut'] }],
      retourJuste: 'Oui : main est indispensable.',
      retourFaux: 'Non : pas de point d’entrée.',
    },
    {
      id: 'v-ordre',
      accompagnement: { nouveauxCas: ['v-pointvirgule', 'v-include'] },
      enonce: 'Les instructions de main sont placées :',
      format: { kind: 'choix', choix: ['entre les accolades { }', 'avant #include', 'après la dernière accolade', 'entre parenthèses'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ordonner-programme', contexte: 'bloc' } },
      retourJuste: 'Oui.',
      retourFaux: 'Dans le bloc { }.',
    },
    {
      id: 'v-pointvirgule',
      accompagnement: { nouveauxCas: ['v-include', 'v-main'] },
      enonce: 'Combien de points-virgules dans : int main(void) { printf("A\\n"); printf("B\\n"); return 0; } ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'ponctuation', contexte: 'compter' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['pointvirgule'] }],
      retourJuste: 'Oui : trois instructions.',
      retourFaux: 'Deux printf et un return : 3.',
    },

    // ─── Transferts ───
    {
      id: 't-pointvirgule',
      enonce: 'Le compilateur signale une erreur sur : #include <stdio.h>; int main(void); { return 0; }. Quelles corrections ?',
      format: { kind: 'choix', choix: ['Retirer le ; après #include et après int main(void)', 'Ajouter un ; après }', 'Retirer le ; après return 0', 'Rien à corriger'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'ponctuation', contexte: 'corriger' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['pointvirgule'] }, { si: { choix: 3 }, hypotheses: ['pointvirgule'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Pas de ; après une directive ni après l’en-tête de main.',
    },
    {
      id: 't-main',
      enonce: 'Un élève place un commentaire et #include en haut, puis main en bas du fichier. Où commence l’exécution ?',
      format: { kind: 'choix', choix: ['À la première instruction de main', 'Au commentaire', 'À #include', 'À la ligne du milieu'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-main', contexte: 'fichier' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['debut'] }, { si: { choix: 2 }, hypotheses: ['debut'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Toujours dans main.',
    },

    // ─── Sondes ───
    {
      id: 's-pointvirgule',
      enonce: '#include <stdio.h> se termine par un point-virgule ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'pointvirgule', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Non.',
    },
    {
      id: 's-main',
      enonce: 'L’exécution commence :',
      format: { kind: 'choix', choix: ['dans main', 'à la première ligne du fichier'], bonne: 0 },
      sonde: { hypothese: 'debut', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Dans main.',
    },

    // ─── Appui ───
    {
      id: 'r-instruction',
      appui: 'raisonnement',
      enonce: 'return 0 est-il une instruction exécutée par le programme ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pointvirgule'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'return termine main : c’est une instruction.' }],
      retourJuste: 'Exact : elle prend donc un ;.',
      retourFaux: 'Oui.',
    },
    {
      id: 'g-include',
      appui: 'guidage',
      enonce: '#include est-il une instruction exécutée, ou une directive avant la compilation ?',
      format: { kind: 'choix', choix: ['Une directive : pas de ;', 'Une instruction : un ;'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pointvirgule'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: '#include est traité avant la compilation, par le préprocesseur.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Une directive.',
    },
  ],
};
