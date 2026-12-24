import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Tableur, sous-chapitre « graphiques et mise en forme conditionnelle ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : les diagrammes vus en mathématiques (bâtons, courbes, camemberts).
 */

export const SEANCE_INFO_TABLEUR_GRAPHIQUES: Seance = {
  id: 'seance-info-tableur-graphiques',
  titre: 'Graphiques et mise en forme conditionnelle',
  subjectId: 'informatique',
  objectif: 'Choisir le graphique adapté au message (histogramme, courbe, secteurs, nuage de points), utiliser la mise en forme conditionnelle pour faire ressortir des valeurs, et filtrer sans supprimer.',
  objectifs: [
    'Associer un type de graphique à un message.',
    'Définir la mise en forme conditionnelle.',
    'Distinguer filtrer et supprimer.',
  ],
  chapterId: 'tableur',
  notions: ['tableur'],
  competencyId: 'info.tableur.formule',
  sousChapitre: 'informatique/tableur/graphiques-mise-forme-conditionnelle',
  review: 'pending',
  variantes: {
    'q-graphique': ['v-graphique'],
    'q-secteurs': ['v-secteurs'],
    'q-mfc': ['v-mfc'],
    'q-filtre': ['v-filtre'],
  },
  limite: 'Choix et lecture ; la mise en page détaillée d’un graphique n’est pas évaluée.',

  deroule: [
    { kind: 'explication', id: 'e-graphiques' },
    { kind: 'question', id: 'q-graphique' },
    { kind: 'question', id: 'q-secteurs' },
    { kind: 'explication', id: 'e-mfc' },
    { kind: 'question', id: 'q-mfc' },
    { kind: 'question', id: 'q-filtre' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-graphiques',
      titre: 'Un graphique pour un message',
      approches: [
        {
          titre: 'Choisir selon ce qu’on veut montrer',
          texte: 'Tu connais les diagrammes des mathématiques. Le tableur les trace à partir d’une plage de cellules :\n• HISTOGRAMME (colonnes) : COMPARER des valeurs entre catégories ;\n• COURBE : montrer une ÉVOLUTION dans le temps ;\n• SECTEURS (camembert) : montrer la PART de chaque catégorie dans un TOTAL ;\n• NUAGE DE POINTS : étudier le LIEN entre deux grandeurs.\n\nOn choisit le graphique d’après le message, pas d’après son allure.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Comparer → colonnes. Évoluer → courbe. Partager un total → camembert. Relier deux grandeurs → nuage.',
        },
      ],
      exemple: { enonce: 'Température relevée chaque jour du mois.', etapes: ['Évolution dans le temps.', 'Courbe.'] },
    },
    {
      id: 'e-mfc',
      titre: 'Faire ressortir et filtrer',
      approches: [
        {
          titre: 'Mise en forme conditionnelle et filtre',
          texte: 'Tu sais choisir un graphique. Dans le tableau lui-même :\n• la MISE EN FORME CONDITIONNELLE change AUTOMATIQUEMENT l’apparence d’une cellule (couleur, police) selon son contenu, par exemple en rouge les moyennes inférieures à 10. Si la valeur change, la couleur suit ;\n• le TRI et le FILTRE automatique affichent seulement les lignes qui vérifient un critère, SANS RIEN SUPPRIMER : on retire le filtre et tout réapparaît.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Colorier à la main : à refaire à chaque changement. Mise en forme conditionnelle : se met à jour seule.',
        },
      ],
      exemple: { enonce: 'Une moyenne passe de 9 à 11.', etapes: ['La règle « < 10 en rouge » ne s’applique plus.', 'La cellule redevient normale.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Histogramme : comparer ; courbe : évolution ; secteurs : parts d’un total ; nuage : lien entre deux grandeurs.\nMise en forme conditionnelle : apparence automatique selon le contenu.\nFiltre : masque sans supprimer.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Un camembert n’a de sens que si les parts forment un tout.',
        },
      ],
      exemple: { enonce: 'Répartition des dépenses d’un foyer.', etapes: ['Parts d’un total : secteurs.'] },
    },
    {
      id: 'x-graphique',
      titre: 'Le message décide',
      approches: [
        {
          titre: 'Évolution ou comparaison ?',
          texte: 'Une COURBE relie des points dans l’ordre : elle convient quand l’axe horizontal est le temps. Pour comparer des catégories sans ordre (des classes, des villes), on utilise des colonnes. Un camembert ne montre pas une évolution : il découpe un total à un moment donné.',
        },
        {
          titre: 'Repère',
          texte: 'Axe = dates ⇒ courbe ; axe = catégories ⇒ colonnes.',
        },
      ],
      exemple: { enonce: 'Effectifs de 4 classes.', etapes: ['Catégories : histogramme.'] },
    },
    {
      id: 'x-filtre',
      titre: 'Filtrer ne supprime rien',
      approches: [
        {
          titre: 'Les lignes sont seulement masquées',
          texte: 'Un filtre cache les lignes qui ne vérifient pas le critère ; elles restent dans le fichier. Supprimer, au contraire, efface définitivement. Pour consulter une partie des données sans les perdre, on filtre.',
        },
        {
          titre: 'Repère',
          texte: 'Retirer le filtre ⇒ toutes les lignes reviennent.',
        },
      ],
      exemple: { enonce: 'Afficher les élèves de 1ʳᵉ C seulement.', etapes: ['Filtre sur la colonne classe.'] },
    },
  ],

  hypotheses: [
    { id: 'graphique-inadapte', erreurId: 'informatique.tableur.graphique-inadapte', libelle: 'tu as peut-être choisi le graphique d’après son allure plutôt que d’après le message à montrer', sondes: ['s-graphique'], explication: 'x-graphique', transferts: ['t-graphique'] },
    { id: 'filtre-supprime', erreurId: 'informatique.tableur.filtre-supprime', libelle: 'tu penses peut-être qu’un filtre supprime les lignes masquées', sondes: ['s-filtre'], explication: 'x-filtre', transferts: ['t-filtre'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-graphique',
      accompagnement: { raisonnement: 'r-axe', guidage: ['g-temps'], nouveauxCas: ['v-secteurs', 'v-graphique'] },
      enonce: 'Associe chaque situation au graphique adapté.',
      format: {
        kind: 'classement',
        elements: ['Population d’une ville de 2000 à 2025', 'Effectifs des 4 classes de Terminale', 'Part de chaque poste dans un budget', 'Taille et masse de 30 élèves'],
        categories: [{ id: 'courbe', label: 'Courbe' }, { id: 'histo', label: 'Histogramme' }, { id: 'secteurs', label: 'Secteurs' }, { id: 'nuage', label: 'Nuage de points' }],
        attendu: ['courbe', 'histo', 'secteurs', 'nuage'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-graphique', contexte: 'quatre-situations' } },
      diagnostics: [{ si: { element: 0, categorie: 'histo' }, hypotheses: ['graphique-inadapte'] }, { si: { element: 1, categorie: 'courbe' }, hypotheses: ['graphique-inadapte'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'histo' }, texte: 'Les années forment une évolution dans le temps : courbe.' },
        { si: { element: 1, categorie: 'courbe' }, texte: 'Des classes sont des catégories sans ordre : histogramme.' },
        { si: { element: 2, categorie: 'histo' }, texte: 'Des parts d’un total : secteurs.' },
        { si: { element: 3, categorie: 'courbe' }, texte: 'Deux grandeurs mesurées sur les mêmes élèves : nuage de points.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Évolution : courbe ; catégories : colonnes ; parts : secteurs ; lien : nuage.',
    },
    {
      id: 'q-secteurs',
      accompagnement: { nouveauxCas: ['v-mfc', 'v-secteurs'] },
      enonce: 'Un graphique en secteurs (camembert) sert à montrer :',
      format: { kind: 'choix', choix: ['la part de chaque catégorie dans un total', 'une évolution dans le temps', 'le lien entre deux grandeurs', 'la valeur maximale'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-graphique', contexte: 'secteurs' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une évolution se montre avec une courbe.' },
        { si: { choix: 2 }, texte: 'Le lien entre deux grandeurs : nuage de points.' },
        { si: { choix: 3 }, texte: 'Le camembert compare des parts, pas un maximum isolé.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Parts d’un total.',
    },
    {
      id: 'q-mfc',
      accompagnement: { nouveauxCas: ['v-filtre', 'v-mfc'] },
      enonce: 'On veut que les moyennes inférieures à 10 s’affichent en rouge, même après modification des notes. On utilise :',
      format: { kind: 'choix', choix: ['la mise en forme conditionnelle', 'un coloriage manuel des cellules', 'un graphique en secteurs', 'la fonction SOMME'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'mise-forme-conditionnelle', contexte: 'moyennes' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un coloriage à la main ne suit pas les changements de notes.' },
        { si: { choix: 2 }, texte: 'Un graphique ne colore pas les cellules.' },
        { si: { choix: 3 }, texte: 'SOMME calcule, elle ne met pas en forme.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Mise en forme conditionnelle : automatique.',
    },
    {
      id: 'q-filtre',
      accompagnement: { nouveauxCas: ['v-graphique', 'v-filtre'] },
      enonce: 'On applique un filtre pour n’afficher que les élèves admis. Les autres lignes sont :',
      format: { kind: 'choix', choix: ['masquées, toujours présentes', 'supprimées définitivement', 'déplacées dans une autre feuille', 'remplacées par des zéros'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'filtrer', contexte: 'admis' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['filtre-supprime'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un filtre masque sans supprimer : on retire le filtre et tout revient.' },
        { si: { choix: 2 }, texte: 'Le filtre ne déplace rien.' },
        { si: { choix: 3 }, texte: 'Les valeurs ne sont pas modifiées.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Masquées, pas supprimées.',
    },

    // ─── Variantes ───
    {
      id: 'v-graphique',
      accompagnement: { nouveauxCas: ['v-secteurs', 'v-mfc'] },
      enonce: 'Le chiffre d’affaires d’une boutique mois par mois sur un an : quel graphique ?',
      format: { kind: 'choix', choix: ['Une courbe', 'Des secteurs', 'Un nuage de points', 'Aucun'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-graphique', contexte: 'chiffre-affaires' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['graphique-inadapte'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Évolution dans le temps : courbe.',
    },
    {
      id: 'v-secteurs',
      accompagnement: { nouveauxCas: ['v-mfc', 'v-filtre'] },
      enonce: 'Pour étudier le lien entre heures de révision et note obtenue, on trace :',
      format: { kind: 'choix', choix: ['un nuage de points', 'un camembert', 'un histogramme', 'une courbe dans le temps'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-graphique', contexte: 'nuage' } },
      retourJuste: 'Oui.',
      retourFaux: 'Lien entre deux grandeurs : nuage de points.',
    },
    {
      id: 'v-mfc',
      accompagnement: { nouveauxCas: ['v-filtre', 'v-graphique'] },
      enonce: 'Avec une règle « valeur < 10 en rouge », une cellule passe de 8 à 13. Que devient sa couleur ?',
      format: { kind: 'choix', choix: ['Elle n’est plus rouge', 'Elle reste rouge', 'Elle devient verte automatiquement', 'Elle disparaît'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'mise-forme-conditionnelle', contexte: 'mise-a-jour' } },
      retourJuste: 'Oui : la règle se réévalue.',
      retourFaux: '13 n’est pas < 10 : plus de rouge.',
    },
    {
      id: 'v-filtre',
      accompagnement: { nouveauxCas: ['v-graphique', 'v-secteurs'] },
      enonce: 'Après un filtre, on retire le filtre. Que voit-on ?',
      format: { kind: 'choix', choix: ['Toutes les lignes de départ', 'Seulement les lignes filtrées', 'Un tableau vide', 'Les lignes triées et réduites'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'filtrer', contexte: 'retirer' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['filtre-supprime'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Rien n’avait été supprimé.',
    },

    // ─── Transferts ───
    {
      id: 't-graphique',
      enonce: 'Le proviseur veut montrer l’évolution du taux de réussite au bac du lycée de 2018 à 2025. Un élève propose un camembert. Bon choix ?',
      format: { kind: 'choix', choix: ['Non : une courbe montre une évolution', 'Oui : le camembert montre tout', 'Oui : il y a des pourcentages', 'Non : il faut un nuage de points'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-graphique', contexte: 'bac' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['graphique-inadapte'] }, { si: { choix: 2 }, hypotheses: ['graphique-inadapte'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Évolution dans le temps : courbe.',
    },
    {
      id: 't-filtre',
      enonce: 'Une secrétaire filtre la liste pour n’imprimer que les élèves en retard de paiement, puis s’inquiète d’avoir « effacé » les autres. Que lui dire ?',
      format: { kind: 'choix', choix: ['Rien n’est effacé : il suffit de retirer le filtre', 'Ils sont perdus', 'Il faut tout ressaisir', 'Ils sont dans la corbeille'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'filtrer', contexte: 'secretaire' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['filtre-supprime'] }, { si: { choix: 2 }, hypotheses: ['filtre-supprime'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Un filtre masque seulement.',
    },

    // ─── Sondes ───
    {
      id: 's-graphique',
      enonce: 'Pour une évolution dans le temps, on choisit :',
      format: { kind: 'choix', choix: ['une courbe', 'des secteurs'], bonne: 0 },
      sonde: { hypothese: 'graphique-inadapte', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Une courbe.',
    },
    {
      id: 's-filtre',
      enonce: 'Un filtre :',
      format: { kind: 'choix', choix: ['masque des lignes', 'supprime des lignes'], bonne: 0 },
      sonde: { hypothese: 'filtre-supprime', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Masque.',
    },

    // ─── Appui ───
    {
      id: 'r-axe',
      appui: 'raisonnement',
      enonce: 'Si l’axe horizontal porte des années, le message principal est :',
      format: { kind: 'choix', choix: ['une évolution', 'une part d’un total', 'une comparaison de catégories sans ordre'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['graphique-inadapte'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Des années successives racontent un changement dans le temps.' },
        { si: { choix: 2 }, texte: 'Les années ont un ordre : ce sont des dates.' },
      ],
      retourJuste: 'Exact : courbe.',
      retourFaux: 'Une évolution : courbe.',
    },
    {
      id: 'g-temps',
      appui: 'guidage',
      enonce: '« Population de 2000 à 2025 » : y a-t-il une notion de temps ?',
      format: { kind: 'choix', choix: ['Oui : courbe', 'Non : secteurs'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['graphique-inadapte'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: '2000 à 2025, ce sont des dates.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Oui : courbe.',
    },
  ],
};
