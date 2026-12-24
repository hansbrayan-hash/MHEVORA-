import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Échanges cellulaires, sous-chapitre « diffusion et transport actif ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'osmose de l'eau (séances précédentes) et le parfum qui se répand dans une pièce.
 */

export const SEANCE_SVT_TRANSPORT: Seance = {
  id: 'seance-svt-transport',
  titre: 'Diffusion et transport actif',
  subjectId: 'svt',
  objectif: 'Distinguer diffusion simple, diffusion facilitée et transport actif selon le sens du déplacement (avec ou contre le gradient de concentration), le besoin d’une protéine et la consommation d’ATP ; décrire la pompe Na⁺/K⁺.',
  objectifs: [
    'Définir le gradient de concentration.',
    'Distinguer diffusion simple et facilitée.',
    'Reconnaître un transport actif.',
    'Décrire la pompe Na⁺/K⁺.',
  ],
  chapterId: 'echanges-cellulaires',
  notions: ['echanges-membranaires'],
  competencyId: 'svt.cellule.atp',
  sousChapitre: 'svt/echanges-cellulaires/diffusion-transport-actif',
  review: 'pending',
  variantes: {
    'q-gradient': ['v-gradient'],
    'q-classer': ['v-classer'],
    'q-actif': ['v-actif'],
    'q-pompe': ['v-pompe'],
  },
  limite: 'Mécanismes décrits qualitativement ; l’endocytose n’est pas traitée.',

  deroule: [
    { kind: 'explication', id: 'e-diffusion' },
    { kind: 'question', id: 'q-gradient' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'explication', id: 'e-actif' },
    { kind: 'question', id: 'q-actif' },
    { kind: 'question', id: 'q-pompe' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-diffusion',
      titre: 'Descendre la pente : la diffusion',
      approches: [
        {
          titre: 'Gradient et diffusion',
          texte: 'Tu sais qu’un parfum se répand du coin où il est concentré vers le reste de la pièce. Une différence de concentration entre deux milieux s’appelle un GRADIENT. Spontanément, une substance va du milieu le PLUS concentré vers le MOINS concentré : elle « descend » son gradient, SANS dépenser d’énergie.\n\n• DIFFUSION SIMPLE : de petites molécules (O₂, CO₂) traversent directement la membrane.\n• DIFFUSION FACILITÉE : d’autres (glucose, ions) passent grâce à des PROTÉINES (canaux, transporteurs), toujours dans le sens du gradient, sans énergie.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Diffusion = descendre la pente, gratuitement ; « facilitée » = avec une porte (protéine).',
        },
      ],
      exemple: { enonce: 'O₂ plus concentré dans le sang que dans la cellule.', etapes: ['Il entre dans la cellule.', 'Diffusion simple.'] },
    },
    {
      id: 'e-actif',
      titre: 'Remonter la pente : le transport actif',
      approches: [
        {
          titre: 'Contre le gradient, avec de l’ATP',
          texte: 'Tu sais que la diffusion suit le gradient. Le TRANSPORT ACTIF déplace une substance CONTRE son gradient (du moins concentré vers le plus concentré) grâce à des protéines appelées POMPES, en CONSOMMANT de l’ATP (l’énergie de la cellule).\n\nExemple : la POMPE SODIUM-POTASSIUM fait sortir 3 Na⁺ et entrer 2 K⁺ pour chaque ATP utilisé. Elle maintient beaucoup de K⁺ dedans et de Na⁺ dehors, indispensable au fonctionnement des neurones.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Remonter la pente coûte de l’énergie : il faut de l’ATP.',
        },
      ],
      exemple: { enonce: 'Une algue accumule de l’iode 1000 fois plus que l’eau de mer.', etapes: ['L’iode entre contre son gradient.', 'Transport actif.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Diffusion simple : dans le sens du gradient, sans protéine, sans énergie (O₂, CO₂).\nDiffusion facilitée : dans le sens du gradient, avec protéine, sans énergie (glucose, ions).\nTransport actif : contre le gradient, avec pompe et ATP (pompe Na⁺/K⁺ : 3 Na⁺ sortent, 2 K⁺ entrent).',
        },
        {
          titre: 'Se vérifier',
          texte: 'Regarde d’abord le sens : contre le gradient ⇒ forcément actif.',
        },
      ],
      exemple: { enonce: 'Glucose qui entre par un transporteur, selon son gradient.', etapes: ['Diffusion facilitée.'] },
    },
    {
      id: 'x-sens',
      titre: 'Contre le gradient = énergie',
      approches: [
        {
          titre: 'Le sens décide',
          texte: 'Une protéine ne suffit pas à rendre un transport « actif » : la diffusion facilitée utilise aussi des protéines. Ce qui caractérise le transport actif, c’est le SENS : CONTRE le gradient. Et remonter un gradient exige toujours de l’énergie, donc de l’ATP.',
        },
        {
          titre: 'Repère',
          texte: 'Avec le gradient : passif. Contre : actif (ATP).',
        },
      ],
      exemple: { enonce: 'K⁺ qui entre alors qu’il est déjà plus concentré dedans.', etapes: ['Contre le gradient : actif.'] },
    },
    {
      id: 'x-energie',
      titre: 'La diffusion est gratuite',
      approches: [
        {
          titre: 'Pas d’ATP pour descendre',
          texte: 'La diffusion, simple ou facilitée, se fait spontanément dans le sens du gradient : la cellule ne dépense pas d’ATP. Si l’on bloque la production d’ATP (poison), la diffusion continue, mais le transport actif s’arrête.',
        },
        {
          titre: 'Repère',
          texte: 'Sans ATP : la diffusion continue, la pompe s’arrête.',
        },
      ],
      exemple: { enonce: 'Cellule privée d’ATP.', etapes: ['O₂ entre encore ; la pompe Na⁺/K⁺ s’arrête.'] },
    },
  ],

  hypotheses: [
    { id: 'proteine-actif', erreurId: 'svt.echanges.critere-transport-actif', libelle: 'tu penses peut-être qu’un transport est actif dès qu’il utilise une protéine, sans regarder le sens du gradient', sondes: ['s-actif'], explication: 'x-sens', transferts: ['t-actif'] },
    { id: 'diffusion-atp', erreurId: 'svt.echanges.diffusion-energie', libelle: 'tu penses peut-être que la diffusion consomme de l’ATP', sondes: ['s-classer'], explication: 'x-energie', transferts: ['t-classer'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-gradient',
      accompagnement: { nouveauxCas: ['v-classer', 'v-gradient'] },
      enonce: 'Le CO₂ est plus concentré dans la cellule que dans le sang. Par diffusion, il va :',
      format: { kind: 'choix', choix: ['de la cellule vers le sang', 'du sang vers la cellule', 'nulle part', 'dans les deux sens à égalité'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'gradient', contexte: 'co2' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La diffusion va du plus concentré vers le moins concentré.' },
        { si: { choix: 2 }, texte: 'Il existe un gradient : il y a diffusion.' },
        { si: { choix: 3 }, texte: 'Le passage net suit le gradient.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Du plus concentré (cellule) vers le moins concentré (sang).',
    },
    {
      id: 'q-classer',
      accompagnement: { nouveauxCas: ['v-actif', 'v-classer'] },
      enonce: 'Classe chaque transport.',
      format: {
        kind: 'classement',
        elements: ['O₂ traverse la membrane selon son gradient', 'Glucose passe par un transporteur selon son gradient', 'Na⁺ expulsé contre son gradient avec de l’ATP', 'CO₂ sort de la cellule selon son gradient'],
        categories: [{ id: 'simple', label: 'Diffusion simple' }, { id: 'facilitee', label: 'Diffusion facilitée' }, { id: 'actif', label: 'Transport actif' }],
        attendu: ['simple', 'facilitee', 'actif', 'simple'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer-transports', contexte: 'quatre' } },
      diagnostics: [{ si: { element: 1, categorie: 'actif' }, hypotheses: ['proteine-actif'] }],
      pourquoiFaux: [
        { si: { element: 1, categorie: 'actif' }, texte: 'Le glucose suit son gradient : la protéine facilite, sans ATP.' },
        { si: { element: 2, categorie: 'facilitee' }, texte: 'Contre le gradient avec ATP : transport actif.' },
        { si: { element: 0, categorie: 'facilitee' }, texte: 'O₂, petite molécule, traverse sans protéine.' },
        { si: { element: 3, categorie: 'actif' }, texte: 'Selon le gradient, sans ATP : diffusion.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Sens du gradient et besoin d’une protéine décident.',
    },
    {
      id: 'q-actif',
      accompagnement: { raisonnement: 'r-sens', guidage: ['g-proteine'], nouveauxCas: ['v-pompe', 'v-actif'] },
      enonce: 'Quel critère prouve qu’un transport est actif ?',
      format: { kind: 'choix', choix: ['Il se fait contre le gradient de concentration', 'Il utilise une protéine', 'Il concerne une petite molécule', 'Il est rapide'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'transport-actif', contexte: 'critere' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['proteine-actif'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La diffusion facilitée utilise aussi des protéines, sans énergie.' },
        { si: { choix: 2 }, texte: 'Les petites molécules diffusent simplement.' },
        { si: { choix: 3 }, texte: 'La vitesse ne distingue pas les mécanismes.' },
      ],
      retourJuste: 'Oui : contre le gradient, il faut de l’ATP.',
      retourFaux: 'Contre le gradient.',
    },
    {
      id: 'q-pompe',
      accompagnement: { nouveauxCas: ['v-gradient', 'v-pompe'] },
      enonce: 'Pour chaque molécule d’ATP, la pompe sodium-potassium :',
      format: { kind: 'choix', choix: ['fait sortir 3 Na⁺ et entrer 2 K⁺', 'fait entrer 3 Na⁺ et sortir 2 K⁺', 'fait sortir 2 Na⁺ et entrer 3 K⁺', 'fait entrer de l’eau'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'pompe-na-k', contexte: 'bilan' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le Na⁺ est expulsé, le K⁺ accumulé dans la cellule.' },
        { si: { choix: 2 }, texte: '3 Na⁺ sortent, 2 K⁺ entrent.' },
        { si: { choix: 3 }, texte: 'Elle transporte des ions, pas de l’eau.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '3 Na⁺ dehors, 2 K⁺ dedans.',
    },

    // ─── Variantes ───
    {
      id: 'v-gradient',
      accompagnement: { nouveauxCas: ['v-classer', 'v-actif'] },
      enonce: 'Un gradient de concentration, c’est :',
      format: { kind: 'choix', choix: ['une différence de concentration entre deux milieux', 'une protéine membranaire', 'une molécule d’ATP', 'une membrane'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'gradient', contexte: 'definition' } },
      retourJuste: 'Oui.',
      retourFaux: 'Une différence de concentration.',
    },
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-actif', 'v-pompe'] },
      enonce: 'La diffusion facilitée :',
      format: { kind: 'choix', choix: ['utilise une protéine, dans le sens du gradient, sans ATP', 'utilise de l’ATP contre le gradient', 'se fait sans protéine', 'ne concerne que l’eau'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer-transports', contexte: 'facilitee' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['diffusion-atp'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Protéine, sens du gradient, sans ATP.',
    },
    {
      id: 'v-actif',
      accompagnement: { nouveauxCas: ['v-pompe', 'v-gradient'] },
      enonce: 'On bloque la production d’ATP d’une cellule. Quel transport s’arrête ?',
      format: { kind: 'choix', choix: ['Le transport actif', 'La diffusion simple', 'La diffusion facilitée', 'L’osmose'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'transport-actif', contexte: 'poison' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['diffusion-atp'] }, { si: { choix: 2 }, hypotheses: ['diffusion-atp'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Seul le transport actif consomme de l’ATP.',
    },
    {
      id: 'v-pompe',
      accompagnement: { nouveauxCas: ['v-gradient', 'v-classer'] },
      enonce: 'La pompe Na⁺/K⁺ maintient dans la cellule :',
      format: { kind: 'choix', choix: ['beaucoup de K⁺ et peu de Na⁺', 'beaucoup de Na⁺ et peu de K⁺', 'autant de Na⁺ que de K⁺', 'aucun ion'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'pompe-na-k', contexte: 'concentrations' } },
      retourJuste: 'Oui.',
      retourFaux: 'K⁺ accumulé dedans, Na⁺ chassé.',
    },

    // ─── Transferts ───
    {
      id: 't-actif',
      enonce: 'Les cellules de l’intestin absorbent du glucose même quand il est déjà plus concentré dans la cellule que dans l’intestin. Ce transport est :',
      format: { kind: 'choix', choix: ['actif, car il se fait contre le gradient', 'une diffusion facilitée, car il utilise un transporteur', 'une diffusion simple', 'de l’osmose'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'transport-actif', contexte: 'intestin' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['proteine-actif'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Contre le gradient : actif.',
    },
    {
      id: 't-classer',
      enonce: 'Dans les poumons, l’O₂ passe de l’air des alvéoles (riche en O₂) vers le sang (pauvre en O₂). Ce passage consomme-t-il de l’ATP ?',
      format: { kind: 'choix', choix: ['Non : c’est une diffusion selon le gradient', 'Oui : tout passage de membrane coûte de l’ATP', 'Oui : l’O₂ est une grosse molécule', 'Oui : il faut une pompe'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer-transports', contexte: 'poumons' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['diffusion-atp'] }, { si: { choix: 3 }, hypotheses: ['diffusion-atp'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Selon le gradient : diffusion, sans ATP.',
    },

    // ─── Sondes ───
    {
      id: 's-actif',
      enonce: 'Un transport par une protéine, dans le sens du gradient, est :',
      format: { kind: 'choix', choix: ['passif (diffusion facilitée)', 'actif'], bonne: 0 },
      sonde: { hypothese: 'proteine-actif', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Passif.',
    },
    {
      id: 's-classer',
      enonce: 'La diffusion consomme-t-elle de l’ATP ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'diffusion-atp', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Non.',
    },

    // ─── Appui ───
    {
      id: 'r-sens',
      appui: 'raisonnement',
      enonce: 'Remonter un gradient (du moins concentré vers le plus concentré) se fait-il spontanément ?',
      format: { kind: 'choix', choix: ['Non : il faut de l’énergie', 'Oui'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['proteine-actif'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Spontanément, une substance descend son gradient.' }],
      retourJuste: 'Exact : c’est le critère du transport actif.',
      retourFaux: 'Non : il faut de l’ATP.',
    },
    {
      id: 'g-proteine',
      appui: 'guidage',
      enonce: 'La diffusion facilitée utilise-t-elle une protéine ?',
      format: { kind: 'choix', choix: ['Oui, sans être active', 'Non'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['proteine-actif'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Elle passe par des canaux ou transporteurs.' }],
      retourJuste: 'Exact : la protéine ne suffit donc pas à dire « actif ».',
      retourFaux: 'Oui : la protéine n’est pas le critère.',
    },
  ],
};
