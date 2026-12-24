import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Algorithmique, sous-chapitre « enregistrements ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le tableau, cases de même type (séance précédente) et l'entité du MCD (chapitre Merise).
 */

export const SEANCE_INFO_ALGO_ENREGISTREMENTS: Seance = {
  id: 'seance-info-algo-enregistrements',
  titre: 'Enregistrements',
  subjectId: 'informatique',
  objectif: 'Définir un type enregistrement regroupant des champs de types différents, accéder à un champ avec le point (e.nom), et utiliser un tableau d’enregistrements (classe[i].moyenne).',
  objectifs: [
    'Distinguer tableau et enregistrement.',
    'Déclarer un type enregistrement.',
    'Accéder à un champ avec le point.',
    'Parcourir un tableau d’enregistrements.',
  ],
  chapterId: 'algorithmique',
  notions: ['tableaux'],
  competencyId: 'info.algo.ecrire',
  sousChapitre: 'informatique/algorithmique/enregistrements',
  review: 'pending',
  variantes: {
    'q-choisir': ['v-choisir'],
    'q-champ': ['v-champ'],
    'q-tableau': ['v-tableau'],
    'q-type': ['v-type'],
  },
  limite: 'Enregistrements simples (sans enregistrement imbriqué).',

  deroule: [
    { kind: 'explication', id: 'e-enregistrement' },
    { kind: 'question', id: 'q-choisir' },
    { kind: 'question', id: 'q-champ' },
    { kind: 'explication', id: 'e-tableau-enr' },
    { kind: 'question', id: 'q-tableau' },
    { kind: 'question', id: 'q-type' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-enregistrement',
      titre: 'Regrouper des informations différentes',
      approches: [
        {
          titre: 'Champs et point',
          texte: 'Tu sais qu’un tableau range des valeurs de MÊME type. Pour décrire un élève (un nom en texte, une moyenne en réel), il faut un ENREGISTREMENT : une structure qui regroupe des CHAMPS de types DIFFÉRENTS sous un même nom.\nType Eleve = Enregistrement\n  nom : Chaîne\n  moyenne : Réel\nFinEnregistrement\n\nAvec e : Eleve, on accède à un champ par un POINT : e.nom ← « Atangana » ; e.moyenne ← 12,5.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un enregistrement, c’est une fiche : plusieurs rubriques différentes pour une même personne.',
        },
      ],
      exemple: { enonce: 'Type Produit : code (Chaîne), prix (Entier).', etapes: ['p.prix ← 500 range 500 dans la rubrique prix de p.'] },
    },
    {
      id: 'e-tableau-enr',
      titre: 'Un tableau de fiches',
      approches: [
        {
          titre: 'classe[i].moyenne',
          texte: 'Tu sais accéder à un champ. Pour toute une classe : classe : Tableau[1..40] de Eleve. Chaque case est une fiche entière.\n• classe[3] : la fiche du 3ᵉ élève ;\n• classe[3].nom : son nom.\nOn écrit d’abord l’indice (quelle fiche ?), puis le champ (quelle rubrique ?).\n\nParcours : Pour i ← 1 à 40 Faire Si classe[i].moyenne ≥ 10 Alors Afficher classe[i].nom FinSi FinPour.',
        },
        {
          titre: 'Plus simplement',
          texte: 'classe[3].nom : « dans le 3ᵉ casier, la rubrique nom ».',
        },
      ],
      exemple: { enonce: 'Moyenne du 1ᵉʳ élève.', etapes: ['classe[1].moyenne.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Tableau : cases de même type, T[i]. Enregistrement : champs de types différents, e.champ.\nTableau d’enregistrements : classe[i].champ — l’indice d’abord, le champ ensuite.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Lis l’expression de gauche à droite : quelle fiche, puis quelle rubrique.',
        },
      ],
      exemple: { enonce: 'Prix du 5ᵉ produit d’un stock.', etapes: ['stock[5].prix.'] },
    },
    {
      id: 'x-notation',
      titre: 'L’indice puis le champ',
      approches: [
        {
          titre: 'Ordre de lecture',
          texte: 'classe est le tableau ; classe[i] est UNE fiche ; classe[i].moyenne est un champ de cette fiche. Écrire classe.moyenne[i] ou moyenne[i].classe mélange les niveaux : moyenne n’est pas un tableau et classe n’a pas de champ moyenne (ce sont ses cases qui en ont un).',
        },
        {
          titre: 'Repère',
          texte: 'tableau[indice].champ.',
        },
      ],
      exemple: { enonce: 'Nom du 2ᵉ client.', etapes: ['clients[2].nom.'] },
    },
    {
      id: 'x-choix',
      titre: 'Tableau ou enregistrement ?',
      approches: [
        {
          titre: 'Même type ou types différents',
          texte: 'Les 40 moyennes d’une classe sont toutes des réels : un tableau convient. Les informations d’UN élève (nom, date de naissance, moyenne) sont de types différents : il faut un enregistrement. Un tableau ne peut pas mélanger texte et nombres.',
        },
        {
          titre: 'Repère',
          texte: 'Plusieurs valeurs de même nature ⇒ tableau ; une fiche à rubriques ⇒ enregistrement.',
        },
      ],
      exemple: { enonce: 'Les 12 températures mensuelles.', etapes: ['Tableau de réels.'] },
    },
  ],

  hypotheses: [
    { id: 'notation', erreurId: 'informatique.algo.notation-enregistrement', libelle: 'tu as peut-être mal ordonné l’indice et le champ dans tableau[i].champ', sondes: ['s-tableau'], explication: 'x-notation', transferts: ['t-tableau'] },
    { id: 'tableau-melange', erreurId: 'informatique.algo.tableau-enregistrement', libelle: 'tu as peut-être choisi un tableau pour des informations de types différents', sondes: ['s-choisir'], explication: 'x-choix', transferts: ['t-choisir'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-choisir',
      accompagnement: { nouveauxCas: ['v-champ', 'v-choisir'] },
      enonce: 'Pour décrire UN livre (titre, auteur, année, prix), quelle structure ?',
      format: { kind: 'choix', choix: ['Un enregistrement', 'Un tableau d’entiers', 'Une boucle Pour', 'Une variable entière'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-structure', contexte: 'livre' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tableau-melange'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Titre et auteur sont du texte : un tableau ne mélange pas les types.' },
        { si: { choix: 2 }, texte: 'Une boucle répète ; elle ne stocke rien.' },
        { si: { choix: 3 }, texte: 'Une seule variable ne contient qu’une valeur.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Champs de types différents : enregistrement.',
    },
    {
      id: 'q-champ',
      accompagnement: { nouveauxCas: ['v-tableau', 'v-champ'] },
      enonce: 'e est de type Eleve (nom, moyenne). Comment ranger 14 dans sa moyenne ?',
      format: { kind: 'choix', choix: ['e.moyenne ← 14', 'moyenne.e ← 14', 'e ← 14', 'Eleve.moyenne ← 14'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'acces-champ', contexte: 'affecter' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['notation'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La variable d’abord, puis le champ : e.moyenne.' },
        { si: { choix: 2 }, texte: 'e est une fiche entière ; il faut préciser le champ.' },
        { si: { choix: 3 }, texte: 'Eleve est le type, pas la variable.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'variable.champ : e.moyenne.',
    },
    {
      id: 'q-tableau',
      accompagnement: { raisonnement: 'r-fiche', guidage: ['g-rubrique'], nouveauxCas: ['v-type', 'v-tableau'] },
      enonce: 'classe : Tableau[1..40] de Eleve. Comment désigner le nom du 7ᵉ élève ?',
      format: { kind: 'choix', choix: ['classe[7].nom', 'classe.nom[7]', 'nom[7].classe', 'classe[nom].7'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'tableau-enregistrements', contexte: 'nom' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['notation'] }, { si: { choix: 2 }, hypotheses: ['notation'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'classe n’a pas de champ nom : ce sont ses cases qui en ont un.' },
        { si: { choix: 2 }, texte: 'nom n’est pas un tableau.' },
        { si: { choix: 3 }, texte: 'L’indice est un numéro, le champ vient après le point.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Fiche n° 7, puis rubrique nom : classe[7].nom.',
    },
    {
      id: 'q-type',
      accompagnement: { nouveauxCas: ['v-choisir', 'v-type'] },
      enonce: 'Range dans l’ordre la déclaration d’un type Produit.',
      format: { kind: 'ordre', etapes: ['Type Produit = Enregistrement', 'code : Chaîne', 'prix : Entier', 'FinEnregistrement'] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'declarer-type', contexte: 'produit' } },
      retourJuste: 'Oui.',
      retourFaux: 'En-tête, champs, FinEnregistrement.',
    },

    // ─── Variantes ───
    {
      id: 'v-choisir',
      accompagnement: { nouveauxCas: ['v-champ', 'v-tableau'] },
      enonce: 'Pour ranger les 30 notes (réels) d’un devoir, quelle structure suffit ?',
      format: { kind: 'choix', choix: ['Un tableau de réels', 'Un enregistrement à 30 champs', 'Une chaîne', 'Un Si'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-structure', contexte: 'notes' } },
      retourJuste: 'Oui : même type.',
      retourFaux: 'Valeurs de même type : tableau.',
    },
    {
      id: 'v-champ',
      accompagnement: { nouveauxCas: ['v-tableau', 'v-type'] },
      enonce: 'p.prix ← 300 puis p.prix ← p.prix + 200. Que vaut p.prix ?',
      format: { kind: 'nombre', attendu: '500' },
      evaluation: { niveau: 'application', situation: { capacite: 'acces-champ', contexte: 'calcul' } },
      retourJuste: 'Oui.',
      retourFaux: '300 + 200 = 500.',
    },
    {
      id: 'v-tableau',
      accompagnement: { nouveauxCas: ['v-type', 'v-choisir'] },
      enonce: 'stock : Tableau[1..3] de Produit, avec stock[1].prix = 200, stock[2].prix = 450, stock[3].prix = 100. Somme des prix ?',
      format: { kind: 'nombre', attendu: '750' },
      evaluation: { niveau: 'application', situation: { capacite: 'tableau-enregistrements', contexte: 'stock' } },
      retourJuste: 'Oui.',
      retourFaux: '200 + 450 + 100 = 750.',
    },
    {
      id: 'v-type',
      accompagnement: { nouveauxCas: ['v-choisir', 'v-champ'] },
      enonce: 'Dans « Type Eleve = Enregistrement … », Eleve est :',
      format: { kind: 'choix', choix: ['un nouveau type', 'une variable', 'un champ', 'une boucle'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'declarer-type', contexte: 'nom-type' } },
      retourJuste: 'Oui : on déclare ensuite des variables de ce type.',
      retourFaux: 'Un type.',
    },

    // ─── Transferts ───
    {
      id: 't-tableau',
      enonce: 'Une banque a clients : Tableau[1..500] de Client (num, nom, solde). Comment écrire le solde du 120ᵉ client ?',
      format: { kind: 'choix', choix: ['clients[120].solde', 'clients.solde[120]', 'solde[120]', 'Client[120].solde'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'tableau-enregistrements', contexte: 'banque' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['notation'] }, { si: { choix: 2 }, hypotheses: ['notation'] }],
      retourJuste: 'Oui.',
      retourFaux: 'clients[120].solde.',
    },
    {
      id: 't-choisir',
      enonce: 'Pour un patient : nom (texte), âge (entier), groupe sanguin (texte), poids (réel). Un élève propose Tableau[1..4] de Réel. Bon choix ?',
      format: { kind: 'choix', choix: ['Non : les types sont différents, il faut un enregistrement', 'Oui : 4 informations, 4 cases', 'Oui : tout peut être un réel', 'Non : il faut 4 tableaux'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-structure', contexte: 'patient' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tableau-melange'] }, { si: { choix: 2 }, hypotheses: ['tableau-melange'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Types différents : enregistrement.',
    },

    // ─── Sondes ───
    {
      id: 's-tableau',
      enonce: 'La bonne écriture est :',
      format: { kind: 'choix', choix: ['tableau[i].champ', 'tableau.champ[i]'], bonne: 0 },
      sonde: { hypothese: 'notation', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'tableau[i].champ.',
    },
    {
      id: 's-choisir',
      enonce: 'Un tableau peut-il contenir à la fois du texte et des réels ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'tableau-melange', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Non : un seul type.',
    },

    // ─── Appui ───
    {
      id: 'r-fiche',
      appui: 'raisonnement',
      enonce: 'classe[7] désigne :',
      format: { kind: 'choix', choix: ['la fiche complète du 7ᵉ élève', 'le nom du 7ᵉ élève', 'le 7ᵉ champ'], bonne: 0 },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['notation'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il faut encore préciser la rubrique avec le point.' },
        { si: { choix: 2 }, texte: 'L’indice choisit une case du tableau, pas un champ.' },
      ],
      retourJuste: 'Exact : on ajoute ensuite .nom.',
      retourFaux: 'La fiche entière.',
    },
    {
      id: 'g-rubrique',
      appui: 'guidage',
      enonce: 'Pour obtenir le nom à partir de la fiche classe[7], on écrit :',
      format: { kind: 'choix', choix: ['classe[7].nom', 'nom(classe[7])'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['notation'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'On accède à un champ avec un point.' }],
      retourJuste: 'Exact.',
      retourFaux: 'classe[7].nom.',
    },
  ],
};
