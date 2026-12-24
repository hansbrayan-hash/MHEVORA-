import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Cinétique, sous-chapitre « temps de demi-réaction ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : l'avancement x et l'avancement final x_f (tableau d'avancement).
 */

export const SEANCE_CHIMIE_CINETIQUE_DEMI: Seance = {
  id: 'seance-chimie-cinetique-demi',
  titre: 'Le temps de demi-réaction',
  subjectId: 'chimie',
  objectif: 'Définir le temps de demi-réaction t½ (x(t½) = x_f/2), le lire sur une courbe x = f(t) ou [P] = f(t), et savoir que t½ n’est pas la moitié de la durée de la réaction.',
  objectifs: [
    'Définir t½ à partir de l’avancement final.',
    'Lire t½ sur une courbe.',
    'Comparer des réactions par leur t½.',
    'Ne pas confondre t½ et moitié de la durée totale.',
  ],
  chapterId: 'cinetique',
  notions: ['vitesse-reaction'],
  competencyId: 'chimie.cinetique.vitesse',
  sousChapitre: 'chimie/cinetique/temps-demi-reaction',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-lecture': ['v-lecture'],
    'q-duree': ['v-duree'],
    'q-comparer': ['v-comparer'],
  },
  limite: 'Lecture graphique ; aucune loi de vitesse n’est utilisée.',

  deroule: [
    { kind: 'explication', id: 'e-definition' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-lecture' },
    { kind: 'explication', id: 'e-usage' },
    { kind: 'question', id: 'q-duree' },
    { kind: 'question', id: 'q-comparer' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-definition',
      titre: 'La moitié de l’avancement final',
      approches: [
        {
          titre: 'x(t½) = x_f / 2',
          texte: 'Tu connais l’avancement x et sa valeur finale x_f (quand la réaction est terminée). Le TEMPS DE DEMI-RÉACTION t½ est la durée au bout de laquelle l’avancement atteint la MOITIÉ de sa valeur finale :\nx(t½) = x_f / 2.\n\nMéthode de lecture :\n1. repère x_f (palier final de la courbe) ;\n2. calcule x_f / 2 ;\n3. trace l’horizontale à x_f / 2 jusqu’à la courbe et lis l’abscisse : c’est t½.',
        },
        {
          titre: 'Plus simplement',
          texte: 'x_f = 2,0 × 10⁻² mol ; la courbe atteint 1,0 × 10⁻² mol à t = 8 min → t½ = 8 min.',
        },
      ],
      exemple: { enonce: 'x_f = 4,0 mmol ; x = 2,0 mmol à t = 12 s.', etapes: ['x_f/2 = 2,0 mmol.', 't½ = 12 s.'] },
    },
    {
      id: 'e-usage',
      titre: 'À quoi sert t½ ?',
      approches: [
        {
          titre: 'Comparer et choisir une durée',
          texte: 'Tu sais lire t½. Il donne l’ÉCHELLE DE TEMPS de la réaction : plus t½ est petit, plus la réaction est rapide.\n\nAttention : t½ n’est PAS la moitié de la durée totale. Comme la vitesse diminue, la deuxième moitié de l’avancement prend bien plus de temps : à 2 t½, la réaction n’est pas finie. On considère souvent qu’elle est pratiquement terminée après quelques t½ (environ 5 à 10).',
        },
        {
          titre: 'Plus simplement',
          texte: 't½ petit : réaction rapide. À 2 t½, il reste encore du chemin.',
        },
      ],
      exemple: { enonce: 'Réaction A : t½ = 3 min ; réaction B : t½ = 20 min.', etapes: ['A est plus rapide.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 't½ : x(t½) = x_f/2. Lecture : horizontale à x_f/2.\nPlus t½ est petit, plus la réaction est rapide.\nt½ ≠ moitié de la durée totale ; à 2 t½ la réaction n’est pas terminée.',
        },
        {
          titre: 'Se vérifier',
          texte: 'On prend la moitié de x_f, pas la moitié de la quantité initiale de réactif (sauf si x_f la vaut).',
        },
      ],
      exemple: { enonce: 'x_f = 6 mmol.', etapes: ['Lire t quand x = 3 mmol.'] },
    },
    {
      id: 'x-definition',
      titre: 'La moitié de x_f, sur l’axe des ordonnées',
      approches: [
        {
          titre: 'Partir de l’avancement',
          texte: 't½ se définit par l’AVANCEMENT : on cherche quand x vaut x_f/2. On ne prend pas la moitié de l’axe des temps, ni la moitié de la durée de l’expérience. On calcule x_f/2, on le place en ordonnée, puis on lit l’abscisse sur la courbe.',
        },
        {
          titre: 'Repère',
          texte: 'Ordonnée d’abord (x_f/2), abscisse ensuite (t½).',
        },
      ],
      exemple: { enonce: 'Expérience de 60 min, x_f = 2 mmol, x = 1 mmol à 9 min.', etapes: ['t½ = 9 min (pas 30 min).'] },
    },
    {
      id: 'x-duree',
      titre: 'La 2ᵉ moitié est plus lente',
      approches: [
        {
          titre: 'La vitesse diminue',
          texte: 'Pendant t½, l’avancement passe de 0 à x_f/2. Mais la vitesse diminue au cours du temps : la deuxième moitié de l’avancement demande BEAUCOUP plus de temps que la première. À 2 t½, la réaction n’est donc pas terminée.',
        },
        {
          titre: 'Repère',
          texte: 'Durée totale ≫ 2 t½.',
        },
      ],
      exemple: { enonce: 't½ = 8 min.', etapes: ['À 16 min, x < x_f.'] },
    },
  ],

  hypotheses: [
    { id: 'moitie-temps', erreurId: 'chimie.cinetique.demi-temps-axe', libelle: 'tu as peut-être pris la moitié de l’axe des temps au lieu de chercher quand x = x_f/2', sondes: ['s-definition'], explication: 'x-definition', transferts: ['t-lecture'] },
    { id: 'deux-demi', erreurId: 'chimie.cinetique.fin-a-deux-t12', libelle: 'tu penses peut-être que la réaction est terminée à 2 t½', sondes: ['s-duree'], explication: 'x-duree', transferts: ['t-duree'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-lecture', 'v-definition'] },
      enonce: 'Le temps de demi-réaction t½ est la durée au bout de laquelle :',
      format: { kind: 'choix', choix: ['l’avancement atteint la moitié de sa valeur finale', 'la réaction est à moitié de sa durée totale', 'la vitesse est divisée par deux', 'tous les réactifs ont disparu'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-t12', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['moitie-temps'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 't½ se définit par l’avancement : x(t½) = x_f/2.' },
        { si: { choix: 2 }, texte: 'La définition porte sur l’avancement, pas sur la vitesse.' },
        { si: { choix: 3 }, texte: 'C’est la fin de la réaction, pas t½.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'x(t½) = x_f/2.',
    },
    {
      id: 'q-lecture',
      accompagnement: { raisonnement: 'r-moitie', guidage: ['g-moitie'], nouveauxCas: ['v-duree', 'v-lecture'] },
      enonce: 'L’avancement final vaut x_f = 2,0 × 10⁻² mol. La courbe x = f(t) passe par 0,5 × 10⁻² mol à 3 min, 1,0 × 10⁻² mol à 8 min et 1,5 × 10⁻² mol à 18 min. t½ (en min) ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-t12', contexte: 'avancement' } },
      diagnostics: [{ si: { valeur: '18' }, hypotheses: ['moitie-temps'] }, { si: { valeur: '3' }, hypotheses: ['moitie-temps'] }],
      pourquoiFaux: [{ si: { valeur: '18' }, texte: 'À 18 min, x = 1,5 × 10⁻², les trois quarts de x_f. On cherche x_f/2 = 1,0 × 10⁻² : 8 min.' }, { si: { valeur: '3' }, texte: 'À 3 min, x vaut le quart de x_f.' }],
      retourJuste: 'Oui : 8 min.',
      retourFaux: 'x_f/2 = 1,0 × 10⁻² mol, atteint à 8 min.',
    },
    {
      id: 'q-duree',
      accompagnement: { nouveauxCas: ['v-comparer', 'v-duree'] },
      enonce: 'Une réaction a t½ = 8 min. À t = 16 min, la réaction est :',
      format: { kind: 'choix', choix: ['pas encore terminée', 'terminée', 'revenue à l’état initial', 'à moitié de son avancement final'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'duree-reaction', contexte: '2-t12' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux-demi'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La vitesse diminue : la deuxième moitié prend bien plus de 8 min.' },
        { si: { choix: 2 }, texte: 'L’avancement ne diminue pas.' },
        { si: { choix: 3 }, texte: 'La moitié est atteinte à 8 min ; à 16 min on est au-delà.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'À 2 t½, la réaction n’est pas terminée.',
    },
    {
      id: 'q-comparer',
      accompagnement: { nouveauxCas: ['v-definition', 'v-comparer'] },
      enonce: 'La même réaction est faite à 20 °C (t½ = 12 min) et à 40 °C (t½ = 3 min). Dans quel cas est-elle la plus rapide ?',
      format: { kind: 'choix', choix: ['À 40 °C', 'À 20 °C', 'Pareil', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'comparer-t12', contexte: 'temperature' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un t½ plus grand signifie une réaction plus lente.' },
        { si: { choix: 2 }, texte: 'Les t½ sont différents.' },
        { si: { choix: 3 }, texte: 'Comparer les t½ suffit.' },
      ],
      retourJuste: 'Oui : t½ plus petit.',
      retourFaux: 't½ = 3 min < 12 min : plus rapide à 40 °C.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-lecture', 'v-duree'] },
      enonce: 'À t = t½, l’avancement vaut :',
      format: { kind: 'choix', choix: ['x_f / 2', 'x_f', '0', '2 x_f'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-t12', contexte: 'valeur' } },
      retourJuste: 'Oui.',
      retourFaux: 'x(t½) = x_f/2.',
    },
    {
      id: 'v-lecture',
      accompagnement: { nouveauxCas: ['v-duree', 't-lecture'] },
      enonce: 'x_f = 6,0 mmol. La courbe passe par 3,0 mmol à t = 25 s. t½ (en s) ?',
      format: { kind: 'nombre', attendu: '25' },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-t12', contexte: 'secondes' } },
      retourJuste: 'Oui.',
      retourFaux: 'x_f/2 = 3,0 mmol à 25 s.',
    },
    {
      id: 'v-duree',
      accompagnement: { nouveauxCas: ['v-comparer', 'v-definition'] },
      enonce: 'Une réaction a duré 60 min au total. Son t½ vaut-il forcément 30 min ?',
      format: { kind: 'choix', choix: ['Non : t½ est en général bien plus petit', 'Oui, toujours', 'Oui, si la réaction est totale', 'Non : t½ est plus grand que 30 min'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'duree-reaction', contexte: 'duree-totale' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['moitie-temps'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La première moitié est rapide : t½ < 30 min.',
    },
    {
      id: 'v-comparer',
      accompagnement: { nouveauxCas: ['v-definition', 'v-lecture'] },
      enonce: 'Réaction A : t½ = 45 s ; réaction B : t½ = 10 min. Laquelle est la plus lente ?',
      format: { kind: 'choix', choix: ['B', 'A', 'Elles sont aussi rapides', 'On ne peut pas comparer'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'comparer-t12', contexte: 'unites' } },
      retourJuste: 'Oui : 10 min > 45 s.',
      retourFaux: '10 min = 600 s > 45 s : B est plus lente.',
    },

    // ─── Transferts ───
    {
      id: 't-lecture',
      enonce: 'Suivi de la décomposition de l’eau oxygénée sur 40 min : [O₂ formé] final = 0,040 mol/L ; on lit 0,020 mol/L à 6 min et 0,030 mol/L à 14 min. t½ (en min) ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-t12', contexte: 'eau-oxygenee' } },
      diagnostics: [{ si: { valeur: '20' }, hypotheses: ['moitie-temps'] }, { si: { valeur: '14' }, hypotheses: ['moitie-temps'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Moitié de la valeur finale : 0,020 à 6 min.',
    },
    {
      id: 't-duree',
      enonce: 'Un technicien sait que t½ = 5 min. Il arrête la réaction au bout de 10 min en pensant qu’elle est finie. A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : à 2 t½ la réaction n’est pas terminée', 'Oui : 2 t½ suffisent', 'Oui : la réaction est finie à t½', 'Non : il fallait arrêter à t½'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'duree-reaction', contexte: 'technicien' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux-demi'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Il faut attendre plusieurs t½.',
    },

    // ─── Sondes ───
    {
      id: 's-definition',
      enonce: 'Pour lire t½, on part de :',
      format: { kind: 'choix', choix: ['x_f/2 sur l’axe des avancements', 'la moitié de l’axe des temps'], bonne: 0 },
      sonde: { hypothese: 'moitie-temps', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'x_f/2.',
    },
    {
      id: 's-duree',
      enonce: 'À t = 2 t½, la réaction est :',
      format: { kind: 'choix', choix: ['pas encore terminée', 'terminée'], bonne: 0 },
      sonde: { hypothese: 'deux-demi', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Pas terminée.',
    },

    // ─── Appui ───
    {
      id: 'r-moitie',
      appui: 'raisonnement',
      enonce: 'x_f = 2,0 × 10⁻² mol. Quelle valeur d’avancement cherche-t-on sur la courbe, en 10⁻² mol ?',
      format: { kind: 'nombre', attendu: '1' },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['moitie-temps'] }],
      pourquoiFaux: [{ si: { valeur: '2' }, texte: '2,0 est x_f ; on cherche sa moitié : 1,0.' }],
      retourJuste: 'Exact : x_f/2 = 1,0 × 10⁻² mol.',
      retourFaux: 'x_f/2 = 1,0 × 10⁻² mol.',
    },
    {
      id: 'g-moitie',
      appui: 'guidage',
      enonce: 'À quelle date x vaut-il 1,0 × 10⁻² mol (en min) ?',
      format: { kind: 'nombre', attendu: '8' },
      diagnostics: [{ si: { valeur: '18' }, hypotheses: ['moitie-temps'] }],
      pourquoiFaux: [{ si: { valeur: '18' }, texte: 'À 18 min, x = 1,5 × 10⁻².' }],
      retourJuste: 'Exact : t½ = 8 min.',
      retourFaux: '8 min.',
    },
  ],
};
