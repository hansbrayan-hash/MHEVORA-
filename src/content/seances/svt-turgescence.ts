import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Échanges cellulaires, sous-chapitre « turgescence ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la plasmolyse en milieu hypertonique (séance précédente).
 */

export const SEANCE_SVT_TURGESCENCE: Seance = {
  id: 'seance-svt-turgescence',
  titre: 'La turgescence',
  subjectId: 'svt',
  objectif: 'Expliquer la turgescence d’une cellule végétale en milieu hypotonique (entrée d’eau, vacuole gonflée pressant la paroi), son rôle dans le port des plantes, et la comparer à l’hémolyse d’une cellule animale sans paroi.',
  objectifs: [
    'Prévoir la turgescence en milieu hypotonique.',
    'Expliquer le rôle de la paroi.',
    'Relier turgescence et port de la plante.',
    'Prévoir l’hémolyse d’un globule rouge.',
  ],
  chapterId: 'echanges-cellulaires',
  notions: ['echanges-membranaires'],
  competencyId: 'svt.cellule.atp',
  sousChapitre: 'svt/echanges-cellulaires/turgescence',
  review: 'pending',
  variantes: {
    'q-milieu': ['v-milieu'],
    'q-paroi': ['v-paroi'],
    'q-port': ['v-port'],
    'q-hemolyse': ['v-hemolyse'],
  },
  limite: 'Description qualitative des échanges d’eau.',

  deroule: [
    { kind: 'explication', id: 'e-turgescence' },
    { kind: 'question', id: 'q-milieu' },
    { kind: 'question', id: 'q-paroi' },
    { kind: 'explication', id: 'e-animale' },
    { kind: 'question', id: 'q-port' },
    { kind: 'question', id: 'q-hemolyse' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-turgescence',
      titre: 'Quand la cellule se gorge d’eau',
      approches: [
        {
          titre: 'Milieu hypotonique',
          texte: 'Tu sais qu’en milieu hypertonique la cellule végétale perd son eau (plasmolyse). À l’inverse, dans un milieu HYPOTONIQUE (eau pure, eau de pluie), l’eau ENTRE dans la cellule : la vacuole GONFLE et PRESSE la membrane contre la paroi. C’est la TURGESCENCE.\n\nLa PAROI rigide résiste à cette pression : la cellule devient ferme mais n’éclate pas.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Comme un ballon gonflé dans une boîte rigide : il presse les parois sans éclater.',
        },
      ],
      exemple: { enonce: 'Salade fanée plongée dans l’eau froide.', etapes: ['Milieu hypotonique : l’eau entre.', 'Les feuilles redeviennent fermes.'] },
    },
    {
      id: 'e-animale',
      titre: 'Plantes droites et cellules animales',
      approches: [
        {
          titre: 'Le rôle de la paroi',
          texte: 'Tu sais que la paroi retient la pression de la vacuole. Grâce à la turgescence de leurs cellules, les tiges et les feuilles non ligneuses restent DROITES ; quand elles manquent d’eau, la plante FANE.\n\nUne cellule ANIMALE n’a PAS de paroi. En milieu très hypotonique, l’eau entre sans rien pour l’arrêter : la cellule gonfle et peut ÉCLATER. Pour les globules rouges, c’est l’HÉMOLYSE.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Paroi : la cellule végétale gonfle sans éclater. Pas de paroi : le globule rouge peut éclater.',
        },
      ],
      exemple: { enonce: 'Globules rouges dans de l’eau distillée.', etapes: ['L’eau entre.', 'Pas de paroi : ils éclatent (hémolyse).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Milieu hypotonique → entrée d’eau → vacuole gonflée contre la paroi : turgescence.\nLa paroi empêche l’éclatement ; la turgescence maintient le port des plantes.\nCellule animale sans paroi : risque d’éclatement (hémolyse des globules rouges).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Milieu plus dilué que la cellule ? L’eau entre.',
        },
      ],
      exemple: { enonce: 'Plante arrosée après une sécheresse.', etapes: ['Turgescence retrouvée ; elle se redresse.'] },
    },
    {
      id: 'x-milieu',
      titre: 'Turgescence = milieu hypotonique',
      approches: [
        {
          titre: 'L’eau entre',
          texte: 'La turgescence est une ENTRÉE d’eau. L’eau entre seulement si le milieu extérieur est MOINS concentré que la vacuole : il est hypotonique. Un milieu hypertonique provoque l’inverse, la plasmolyse.',
        },
        {
          titre: 'Repère',
          texte: 'Dehors plus dilué ⇒ eau entre ⇒ turgescence.',
        },
      ],
      exemple: { enonce: 'Épiderme d’oignon dans l’eau distillée.', etapes: ['Turgescence.'] },
    },
    {
      id: 'x-paroi',
      titre: 'Pourquoi la cellule végétale n’éclate pas',
      approches: [
        {
          titre: 'La paroi résiste',
          texte: 'Une cellule végétale en milieu hypotonique gonfle, mais sa paroi rigide en cellulose s’oppose à la pression : l’entrée d’eau s’arrête avant l’éclatement. Seules les cellules sans paroi (cellules animales, globules rouges) risquent d’éclater.',
        },
        {
          titre: 'Repère',
          texte: 'Paroi = protection contre l’éclatement.',
        },
      ],
      exemple: { enonce: 'Cellule d’oignon dans l’eau pure.', etapes: ['Turgescente, intacte.'] },
    },
  ],

  hypotheses: [
    { id: 'milieu-turgescence', erreurId: 'svt.echanges.milieu-turgescence', libelle: 'tu as peut-être associé la turgescence à un milieu hypertonique au lieu d’hypotonique', sondes: ['s-milieu'], explication: 'x-milieu', transferts: ['t-milieu'] },
    { id: 'vegetale-eclate', erreurId: 'svt.echanges.role-paroi', libelle: 'tu penses peut-être qu’une cellule végétale éclate en milieu hypotonique, comme un globule rouge', sondes: ['s-paroi'], explication: 'x-paroi', transferts: ['t-paroi'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-milieu',
      accompagnement: { nouveauxCas: ['v-paroi', 'v-milieu'] },
      enonce: 'Dans quel milieu une cellule végétale devient-elle turgescente ?',
      format: { kind: 'choix', choix: ['Dans de l’eau distillée (hypotonique)', 'Dans de l’eau très salée (hypertonique)', 'Dans une solution isotonique', 'Dans l’huile'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'prevoir-turgescence', contexte: 'milieu' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['milieu-turgescence'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un milieu hypertonique fait sortir l’eau : plasmolyse.' },
        { si: { choix: 2 }, texte: 'Isotonique : pas de passage net d’eau.' },
        { si: { choix: 3 }, texte: 'L’osmose concerne des solutions aqueuses.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Milieu hypotonique : l’eau entre.',
    },
    {
      id: 'q-paroi',
      accompagnement: { raisonnement: 'r-pression', guidage: ['g-cellulose'], nouveauxCas: ['v-port', 'v-paroi'] },
      enonce: 'Pourquoi une cellule d’oignon turgescente n’éclate-t-elle pas ?',
      format: { kind: 'choix', choix: ['Sa paroi rigide résiste à la pression', 'L’eau ne peut pas entrer', 'Sa vacuole est vide', 'Elle rejette tout le sel'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'role-paroi', contexte: 'oignon' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['milieu-turgescence'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’eau entre bien : c’est la turgescence.' },
        { si: { choix: 2 }, texte: 'La vacuole est au contraire gonflée.' },
        { si: { choix: 3 }, texte: 'L’osmose concerne l’eau, pas une expulsion de sel.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'La paroi s’oppose à la pression.',
    },
    {
      id: 'q-port',
      accompagnement: { nouveauxCas: ['v-hemolyse', 'v-port'] },
      enonce: 'Un plant de tomate non arrosé depuis une semaine fane. Que s’est-il passé dans ses cellules ?',
      format: { kind: 'choix', choix: ['Elles ont perdu leur turgescence', 'Elles sont devenues plus turgescentes', 'Leur paroi a fondu', 'Elles ont éclaté'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'port-plante', contexte: 'tomate' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Sans eau, les vacuoles se vident : la turgescence diminue.' },
        { si: { choix: 2 }, texte: 'La paroi reste en place.' },
        { si: { choix: 3 }, texte: 'Le manque d’eau ne fait pas éclater les cellules.' },
      ],
      retourJuste: 'Oui : arrosée, elle se redressera.',
      retourFaux: 'Vacuoles moins pleines : turgescence perdue.',
    },
    {
      id: 'q-hemolyse',
      accompagnement: { nouveauxCas: ['v-milieu', 'v-hemolyse'] },
      enonce: 'Des globules rouges sont placés dans de l’eau distillée. Que se passe-t-il ?',
      format: { kind: 'choix', choix: ['Ils gonflent et éclatent (hémolyse)', 'Ils se plasmolysent', 'Ils deviennent turgescents sans risque', 'Rien'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'cellule-animale', contexte: 'globules' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['vegetale-eclate'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’eau distillée est hypotonique : l’eau entre.' },
        { si: { choix: 2 }, texte: 'Sans paroi, rien n’arrête l’entrée d’eau.' },
        { si: { choix: 3 }, texte: 'Les concentrations diffèrent : l’eau entre.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Pas de paroi : ils éclatent.',
    },

    // ─── Variantes ───
    {
      id: 'v-milieu',
      accompagnement: { nouveauxCas: ['v-paroi', 'v-port'] },
      enonce: 'Pendant la turgescence, la vacuole :',
      format: { kind: 'choix', choix: ['gonfle et presse la paroi', 'se rétracte', 'disparaît', 'sort de la cellule'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'prevoir-turgescence', contexte: 'vacuole' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['milieu-turgescence'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Elle gonfle.',
    },
    {
      id: 'v-paroi',
      accompagnement: { nouveauxCas: ['v-port', 'v-hemolyse'] },
      enonce: 'Quel type de cellule risque d’éclater en milieu très hypotonique ?',
      format: { kind: 'choix', choix: ['Une cellule animale', 'Une cellule de feuille', 'Une cellule d’oignon', 'Toutes les cellules végétales'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'role-paroi', contexte: 'animale' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['vegetale-eclate'] }, { si: { choix: 2 }, hypotheses: ['vegetale-eclate'] }],
      retourJuste: 'Oui : elle n’a pas de paroi.',
      retourFaux: 'Sans paroi : cellule animale.',
    },
    {
      id: 'v-port',
      accompagnement: { nouveauxCas: ['v-hemolyse', 'v-milieu'] },
      enonce: 'Pourquoi trempe-t-on une salade fanée dans de l’eau froide avant de la servir ?',
      format: { kind: 'choix', choix: ['Ses cellules reprennent de l’eau et redeviennent turgescentes', 'L’eau tue les microbes', 'Le froid fait pousser la salade', 'L’eau enlève les vitamines'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'port-plante', contexte: 'salade' } },
      retourJuste: 'Oui.',
      retourFaux: 'Entrée d’eau : turgescence.',
    },
    {
      id: 'v-hemolyse',
      accompagnement: { nouveauxCas: ['v-milieu', 'v-paroi'] },
      enonce: 'Pour conserver des globules rouges intacts, on les place dans une solution :',
      format: { kind: 'choix', choix: ['isotonique (9 g/L de sel)', 'd’eau distillée', 'très salée', 'sucrée à 300 g/L'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'cellule-animale', contexte: 'conservation' } },
      retourJuste: 'Oui.',
      retourFaux: 'Isotonique : pas d’échange net d’eau.',
    },

    // ─── Transferts ───
    {
      id: 't-milieu',
      enonce: 'Après une forte pluie, les fruits de tomate encore sur le pied se fendent. Quelle explication ?',
      format: { kind: 'choix', choix: ['Les cellules absorbent beaucoup d’eau (milieu hypotonique) et gonflent fortement', 'L’eau de pluie est hypertonique', 'Les cellules se plasmolysent', 'La pluie apporte du sel'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'prevoir-turgescence', contexte: 'tomate-pluie' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['milieu-turgescence'] }, { si: { choix: 2 }, hypotheses: ['milieu-turgescence'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Eau de pluie hypotonique : entrée d’eau.',
    },
    {
      id: 't-paroi',
      enonce: 'Un infirmier remarque qu’une perfusion d’eau pure serait dangereuse, alors qu’on arrose les plantes avec de l’eau pure. Pourquoi cette différence ?',
      format: { kind: 'choix', choix: ['Les cellules végétales ont une paroi qui empêche l’éclatement', 'Les plantes n’absorbent pas l’eau', 'L’eau pure est hypertonique pour le sang', 'Les globules rouges ont une paroi plus fine'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'role-paroi', contexte: 'perfusion' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['vegetale-eclate'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Paroi chez la plante ; aucune chez le globule rouge.',
    },

    // ─── Sondes ───
    {
      id: 's-milieu',
      enonce: 'La turgescence se produit en milieu :',
      format: { kind: 'choix', choix: ['hypotonique', 'hypertonique'], bonne: 0 },
      sonde: { hypothese: 'milieu-turgescence', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Hypotonique.',
    },
    {
      id: 's-paroi',
      enonce: 'En milieu hypotonique, une cellule végétale :',
      format: { kind: 'choix', choix: ['gonfle sans éclater', 'éclate'], bonne: 0 },
      sonde: { hypothese: 'vegetale-eclate', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Elle gonfle sans éclater.',
    },

    // ─── Appui ───
    {
      id: 'r-pression',
      appui: 'raisonnement',
      enonce: 'Quand la vacuole gonfle, contre quoi presse-t-elle ?',
      format: { kind: 'choix', choix: ['Contre la paroi', 'Contre rien'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vegetale-eclate'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'La paroi entoure la cellule végétale.' }],
      retourJuste: 'Exact : la paroi résiste.',
      retourFaux: 'Contre la paroi.',
    },
    {
      id: 'g-cellulose',
      appui: 'guidage',
      enonce: 'La paroi en cellulose est-elle rigide ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vegetale-eclate'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'C’est elle qui donne sa forme à la cellule végétale.' }],
      retourJuste: 'Exact : elle empêche l’éclatement.',
      retourFaux: 'Oui.',
    },
  ],
};
