import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonInfoLangageC: Lesson = {
  id: 'info-langage-c',
  subjectId: 'informatique',
  chapterId: 'programmation-c',
  notionIds: ['langage-c'],
  chapter: 'Programmation en langage C',
  notion: 'Structure d’un programme C, types de données, entrées-sorties (printf, scanf), structures de contrôle, tableaux, compilation',
  title: 'Programmer en langage C',
  minutes: 50,
  review: 'pending',
  objectives: [
    'connaître la structure d’un programme C',
    'déclarer des variables avec le bon type',
    'utiliser printf et scanf',
    'traduire en C les structures de contrôle et les tableaux',
    'compiler et exécuter un programme',
  ],
  blocks: [
    { type: 'section', title: 'Structure d’un programme' },
    { type: 'code', language: 'C', code: '#include <stdio.h>\n\nint main(void) {\n    printf("Bonjour MHEVORA\\n");\n    return 0;\n}' },
    { type: 'list', items: ['#include <stdio.h> : inclut la bibliothèque des entrées-sorties.', 'main : la fonction principale, par laquelle le programme commence.', 'Chaque instruction se termine par un point-virgule ; un bloc est délimité par des accolades.', 'return 0 indique que le programme s’est terminé normalement.'] },

    { type: 'section', title: 'Variables et entrées-sorties' },
    { type: 'list', items: ['int : entier (format %d).', 'float et double : réel (formats %f et %lf).', 'char : caractère (format %c).', 'Une chaîne de caractères est un tableau de char (format %s).'] },
    { type: 'code', language: 'C', code: 'int age;\nfloat moyenne;\nprintf("Entrez votre age : ");\nscanf("%d", &age);\nprintf("Entrez votre moyenne : ");\nscanf("%f", &moyenne);\nprintf("Vous avez %d ans et %.2f de moyenne\\n", age, moyenne);', caption: '%.2f affiche deux chiffres après la virgule.' },
    { type: 'note', kind: 'attention', text: 'Dans scanf, n’oublie pas le & devant le nom de la variable (sauf pour une chaîne). En C, la virgule décimale s’écrit avec un point : 12.5.' },
    { type: 'list', items: ['Opérateurs arithmétiques : +, −, *, /, % (reste de la division entière).', 'Comparaisons : ==, !=, <, >, <=, >=.', 'Logique : && (et), || (ou), ! (non).', 'Attention : 7 / 2 vaut 3 entre entiers ; 7.0 / 2 vaut 3.5.'] },

    { type: 'section', title: 'Structures de contrôle' },
    { type: 'code', language: 'C', code: 'if (note >= 10) {\n    printf("Admis\\n");\n} else {\n    printf("Ajourne\\n");\n}\n\nfor (i = 1; i <= 10; i++) {\n    printf("%d\\n", i * i);\n}\n\nwhile (n > 0) {\n    n = n / 10;\n}\n\ndo {\n    scanf("%d", &n);\n} while (n < 0);' },
    { type: 'note', kind: 'attention', text: 'Ne confonds pas = (affectation) et == (comparaison) : if (x = 0) est une erreur classique.' },

    { type: 'section', title: 'Tableaux et compilation' },
    { type: 'text', text: 'Un tableau se déclare avec sa taille : int t[5]; Les indices vont de 0 à taille − 1.' },
    {
      type: 'example', title: 'Moyenne de cinq notes', statement: 'Écris un programme qui lit 5 notes dans un tableau puis affiche leur moyenne.',
      steps: ['On déclare float t[5], s = 0; et int i;', 'Une boucle for (i = 0; i < 5; i++) lit chaque note avec scanf("%f", &t[i]); et l’ajoute à s.', 'On affiche s / 5 avec printf("%.2f\\n", s / 5);'],
      result: 'Le programme complet est donné ci-dessous.',
    },
    { type: 'code', language: 'C', code: '#include <stdio.h>\n\nint main(void) {\n    float t[5], s = 0;\n    int i;\n    for (i = 0; i < 5; i++) {\n        printf("Note %d : ", i + 1);\n        scanf("%f", &t[i]);\n        s = s + t[i];\n    }\n    printf("Moyenne : %.2f\\n", s / 5);\n    return 0;\n}' },
    { type: 'definition', term: 'Compilation', text: 'Le compilateur traduit le fichier source (moyenne.c) en un programme exécutable. Il signale les erreurs de syntaxe (point-virgule oublié, variable non déclarée) qu’il faut corriger avant l’exécution.' },
    { type: 'code', language: 'Terminal', code: 'gcc moyenne.c -o moyenne\n./moyenne' },

    {
      type: 'summary', items: [
        '#include <stdio.h>, int main(void) { … return 0; }.',
        'Types : int (%d), float (%f), double (%lf), char (%c).',
        'scanf("%d", &x) avec & ; printf pour afficher.',
        'if / else, for, while, do … while ; = affecte, == compare.',
        'Indices d’un tableau de 0 à taille − 1 ; compiler avant d’exécuter.',
      ],
    },
  ],
};
