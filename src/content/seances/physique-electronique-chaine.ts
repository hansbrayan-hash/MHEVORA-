import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Électronique, sous-chapitre « chaîne électronique simple ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : capteur, transistor, amplificateur opérationnel (séances précédentes).
 */

export const SEANCE_PHYSIQUE_ELECTRONIQUE_CHAINE: Seance = {
  id: 'seance-physique-electronique-chaine',
  titre: 'Une chaîne électronique complète',
  subjectId: 'physique',
  objectif: 'Identifier les blocs d’une chaîne électronique (capteur, traitement, actionneur, alimentation) et expliquer le fonctionnement d’un système simple de bout en bout.',
  objectifs: [
    'Connaître les blocs d’une chaîne : capteur, traitement, actionneur, alimentation.',
    'Placer chaque composant dans le bon bloc.',
    'Remettre les étapes d’un système dans l’ordre.',
    'Prévoir l’effet d’une modification de l’entrée sur la sortie.',
  ],
  chapterId: 'electronique',
  notions: ['capteurs', 'ampli-op'],
  competencyId: 'physique.electronique.montage',
  sousChapitre: 'physique/electronique/chaine-electronique-simple',
  review: 'pending',
  variantes: {
    'q-blocs': ['v-blocs'],
    'q-ordre': ['v-ordre'],
    'q-seuil': ['v-seuil'],
    'q-actionneur': ['v-actionneur'],
  },
  limite: 'Systèmes simples à un capteur et un actionneur ; la conception complète se fait en projet.',

  deroule: [
    { kind: 'explication', id: 'e-chaine' },
    { kind: 'question', id: 'q-blocs' },
    { kind: 'question', id: 'q-actionneur' },
    { kind: 'question', id: 'q-ordre' },
    { kind: 'explication', id: 'e-thermostat' },
    { kind: 'question', id: 'q-seuil' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-chaine',
      titre: 'Sentir, décider, agir',
      approches: [
        {
          titre: 'Les blocs d’une chaîne',
          texte: 'Tu connais maintenant le capteur, le transistor et l’AO. Une chaîne électronique les assemble :\n1. le CAPTEUR transforme une grandeur physique en tension (thermistance, photorésistance, micro) ;\n2. le TRAITEMENT met en forme l’information (amplificateur, comparateur, transistor) ;\n3. l’ACTIONNEUR agit sur le monde (lampe, DEL, moteur, haut-parleur, sonnerie) ;\n4. l’ALIMENTATION fournit l’énergie à tous les blocs.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Comme toi : les yeux voient (capteur), le cerveau décide (traitement), la main agit (actionneur), la nourriture donne l’énergie (alimentation).',
        },
      ],
      exemple: { enonce: 'Une sonnette de porte avec détecteur de présence.', etapes: ['Capteur : détecteur infrarouge.', 'Traitement : comparateur.', 'Actionneur : sonnerie.'] },
    },
    {
      id: 'e-thermostat',
      titre: 'Exemple : un thermostat',
      approches: [
        {
          titre: 'Capteur + comparateur + transistor + chauffage',
          texte: 'Tu as vu le comparateur : sortie +Vsat ou −Vsat selon que V⁺ > V⁻ ou non.\n\nThermostat : une CTN en pont diviseur donne une tension qui dépend de la température. Le comparateur la compare à une tension de référence (le seuil, réglé par un potentiomètre). Si la pièce est trop froide, la sortie bascule et sature un transistor, qui allume le chauffage. Quand la température dépasse le seuil, la sortie bascule dans l’autre sens : le chauffage s’arrête.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Trop froid → le comparateur dit « oui » → le transistor conduit → le chauffage s’allume. Assez chaud → « non » → chauffage éteint.',
        },
      ],
      exemple: { enonce: 'Seuil réglé à 20 °C ; la pièce est à 17 °C.', etapes: ['En dessous du seuil.', 'Le comparateur bascule, le transistor conduit.', 'Le chauffage s’allume.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La chaîne',
          texte: 'Capteur (entrée) → traitement (amplificateur, comparateur, transistor) → actionneur (sortie). L’alimentation fournit l’énergie.\nLe comparateur compare à un seuil réglable ; le transistor commande un actionneur gourmand en courant.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Le capteur reçoit une grandeur physique ; l’actionneur produit un effet physique (lumière, son, mouvement, chaleur).',
        },
      ],
      exemple: { enonce: 'Une DEL qui s’allume dans le noir.', etapes: ['Capteur : LDR.', 'Traitement : transistor.', 'Actionneur : DEL.'] },
    },
    {
      id: 'x-blocs',
      titre: 'Capteur ou actionneur ?',
      approches: [
        {
          titre: 'Entrée ou sortie',
          texte: 'Le capteur est à l’ENTRÉE : il reçoit une grandeur physique (chaleur, lumière, son) et donne une tension. L’actionneur est à la SORTIE : il reçoit une commande électrique et produit un effet (lumière, son, mouvement). Un micro est un capteur ; un haut-parleur est un actionneur.',
        },
        {
          titre: 'Question à se poser',
          texte: 'Il « écoute » le monde ? Capteur. Il « agit » sur le monde ? Actionneur.',
        },
      ],
      exemple: { enonce: 'Une DEL.', etapes: ['Elle produit de la lumière : actionneur.'] },
    },
    {
      id: 'x-ordre',
      titre: 'Dans quel ordre circule l’information',
      approches: [
        {
          titre: 'Du capteur vers l’actionneur',
          texte: 'L’information part toujours du capteur, passe par le traitement, puis commande l’actionneur. Le transistor ou le comparateur se trouvent ENTRE les deux.',
        },
        {
          titre: 'Image',
          texte: 'On voit d’abord, on décide ensuite, on agit enfin.',
        },
      ],
      exemple: { enonce: 'Alarme incendie.', etapes: ['CTN → comparateur → transistor → sirène.'] },
    },
  ],

  hypotheses: [
    { id: 'capteur-actionneur', erreurId: 'physique.electronique.capteur-actionneur-confondus', libelle: 'tu as peut-être confondu capteur (entrée) et actionneur (sortie)', sondes: ['s-blocs'], explication: 'x-blocs', transferts: ['t-blocs'] },
    { id: 'ordre-chaine', erreurId: 'physique.electronique.ordre-chaine', libelle: 'tu as peut-être placé le traitement avant le capteur ou après l’actionneur', sondes: ['s-ordre'], explication: 'x-ordre', transferts: ['t-ordre'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-blocs',
      accompagnement: { nouveauxCas: ['v-actionneur', 'v-blocs'] },
      enonce: 'Range chaque composant dans son bloc.',
      format: {
        kind: 'classement',
        elements: ['Thermistance', 'Moteur', 'Comparateur à AO', 'Haut-parleur', 'Photorésistance'],
        categories: [{ id: 'capteur', label: 'Capteur' }, { id: 'traitement', label: 'Traitement' }, { id: 'actionneur', label: 'Actionneur' }],
        attendu: ['capteur', 'actionneur', 'traitement', 'actionneur', 'capteur'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'blocs-chaine', contexte: 'cinq-composants' } },
      diagnostics: [{ si: { element: 3, categorie: 'capteur' }, hypotheses: ['capteur-actionneur'] }, { si: { element: 0, categorie: 'actionneur' }, hypotheses: ['capteur-actionneur'] }],
      pourquoiFaux: [
        { si: { element: 3, categorie: 'capteur' }, texte: 'Le haut-parleur PRODUIT un son : il agit, c’est un actionneur. Le micro, lui, est un capteur.' },
        { si: { element: 0, categorie: 'actionneur' }, texte: 'La thermistance mesure la température : c’est un capteur.' },
        { si: { element: 2, categorie: 'capteur' }, texte: 'Le comparateur ne mesure rien du monde extérieur : il traite une tension.' },
      ],
      retourJuste: 'Oui : capteurs à l’entrée, actionneurs à la sortie, traitement au milieu.',
      retourFaux: 'Capteurs : thermistance, photorésistance. Traitement : comparateur. Actionneurs : moteur, haut-parleur.',
    },
    {
      id: 'q-actionneur',
      accompagnement: { nouveauxCas: ['v-ordre', 'v-actionneur'] },
      enonce: 'Dans un éclairage automatique de jardin, quel est l’actionneur ?',
      format: { kind: 'choix', choix: ['La lampe', 'La photorésistance', 'Le transistor', 'La pile'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'identifier-actionneur', contexte: 'jardin' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['capteur-actionneur'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La photorésistance mesure la lumière : c’est le capteur.' },
        { si: { choix: 2 }, texte: 'Le transistor traite l’information (il commute) ; il n’agit pas sur le monde.' },
        { si: { choix: 3 }, texte: 'La pile est l’alimentation.' },
      ],
      retourJuste: 'Oui : la lampe agit (elle éclaire).',
      retourFaux: 'L’actionneur produit l’effet voulu : ici la lampe.',
    },
    {
      id: 'q-ordre',
      accompagnement: { raisonnement: 'r-ordre', guidage: ['g-premier'], nouveauxCas: ['v-seuil', 'v-ordre'] },
      enonce: 'Remets dans l’ordre le fonctionnement d’une alarme incendie.',
      format: { kind: 'ordre', etapes: ['La température monte', 'La résistance de la CTN diminue', 'Le comparateur bascule', 'Le transistor se sature', 'La sirène sonne'] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ordre-chaine', contexte: 'alarme' } },
      retourJuste: 'Oui : grandeur physique → capteur → traitement → actionneur.',
      retourFaux: 'Température ↑ → CTN ↓ → comparateur bascule → transistor saturé → sirène.',
    },
    {
      id: 'q-seuil',
      accompagnement: { nouveauxCas: ['v-blocs', 'v-seuil'] },
      enonce: 'Un thermostat est réglé à 20 °C. La pièce est à 17 °C. Que fait la chaîne ?',
      format: { kind: 'choix', choix: ['Le comparateur bascule, le transistor conduit, le chauffage s’allume', 'Le chauffage reste éteint', 'Le chauffage s’allume puis s’éteint aussitôt', 'La CTN chauffe la pièce'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'fonctionnement-thermostat', contexte: '17C' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '17 °C est en dessous du seuil de 20 °C : il faut chauffer.' },
        { si: { choix: 2 }, texte: 'Il reste allumé tant que la température n’a pas atteint le seuil.' },
        { si: { choix: 3 }, texte: 'La CTN mesure la température ; elle ne chauffe pas. C’est le chauffage (actionneur) qui chauffe.' },
      ],
      retourJuste: 'Oui : en dessous du seuil, le chauffage s’allume.',
      retourFaux: 'Sous le seuil : comparateur qui bascule, transistor saturé, chauffage allumé.',
    },

    // ─── Variantes ───
    {
      id: 'v-blocs',
      accompagnement: { nouveauxCas: ['v-actionneur', 't-blocs'] },
      enonce: 'Range chaque composant dans son bloc.',
      format: {
        kind: 'classement',
        elements: ['Microphone', 'DEL', 'Transistor', 'Sonnerie'],
        categories: [{ id: 'capteur', label: 'Capteur' }, { id: 'traitement', label: 'Traitement' }, { id: 'actionneur', label: 'Actionneur' }],
        attendu: ['capteur', 'actionneur', 'traitement', 'actionneur'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'blocs-chaine', contexte: 'quatre-composants' } },
      diagnostics: [{ si: { element: 0, categorie: 'actionneur' }, hypotheses: ['capteur-actionneur'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Micro : capteur. Transistor : traitement. DEL et sonnerie : actionneurs.',
    },
    {
      id: 'v-actionneur',
      accompagnement: { nouveauxCas: ['v-ordre', 'v-seuil'] },
      enonce: 'Dans un ventilateur qui se met en marche quand il fait chaud, quel est le capteur ?',
      format: { kind: 'choix', choix: ['La thermistance', 'Le moteur', 'L’hélice', 'Le transistor'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'identifier-actionneur', contexte: 'ventilateur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['capteur-actionneur'] }],
      retourJuste: 'Oui : elle mesure la température.',
      retourFaux: 'La thermistance mesure la température : c’est le capteur. Le moteur est l’actionneur.',
    },
    {
      id: 'v-ordre',
      accompagnement: { nouveauxCas: ['v-seuil', 't-ordre'] },
      enonce: 'Remets dans l’ordre le fonctionnement d’un éclairage automatique.',
      format: { kind: 'ordre', etapes: ['La nuit tombe', 'La résistance de la photorésistance augmente', 'La tension de base du transistor augmente', 'Le transistor se sature', 'La lampe s’allume'] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ordre-chaine', contexte: 'eclairage' } },
      retourJuste: 'Oui.',
      retourFaux: 'Nuit → LDR ↑ → tension de base ↑ → transistor saturé → lampe allumée.',
    },
    {
      id: 'v-seuil',
      accompagnement: { nouveauxCas: ['v-blocs', 'v-actionneur'] },
      enonce: 'Le même thermostat (seuil 20 °C) mesure maintenant 23 °C. Le chauffage :',
      format: { kind: 'choix', choix: ['est éteint', 'est allumé', 'clignote', 'chauffe plus fort'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'fonctionnement-thermostat', contexte: '23C' } },
      retourJuste: 'Oui : au-dessus du seuil.',
      retourFaux: 'Au-dessus du seuil : le comparateur bascule dans l’autre sens, le chauffage s’éteint.',
    },

    // ─── Transferts ───
    {
      id: 't-blocs',
      enonce: 'Dans un téléphone, lequel de ces éléments est un capteur ?',
      format: { kind: 'choix', choix: ['Le microphone', 'Le haut-parleur', 'Le vibreur', 'L’écran qui s’allume'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'blocs-chaine', contexte: 'telephone' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['capteur-actionneur'] }],
      retourJuste: 'Oui : il capte le son.',
      retourFaux: 'Le microphone transforme le son en tension : capteur. Les autres agissent : actionneurs.',
    },
    {
      id: 't-ordre',
      enonce: 'Dans une chaîne électronique, où se place le transistor qui commande un moteur ?',
      format: { kind: 'choix', choix: ['Entre le capteur et le moteur', 'Avant le capteur', 'Après le moteur', 'À la place du capteur'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ordre-chaine', contexte: 'position-transistor' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ordre-chaine'] }, { si: { choix: 2 }, hypotheses: ['ordre-chaine'] }],
      retourJuste: 'Oui : il fait partie du traitement, au milieu.',
      retourFaux: 'Le transistor (traitement) se place entre le capteur (entrée) et l’actionneur (sortie).',
    },

    // ─── Sondes ───
    {
      id: 's-blocs',
      enonce: 'Un haut-parleur est :',
      format: { kind: 'choix', choix: ['un actionneur', 'un capteur'], bonne: 0 },
      sonde: { hypothese: 'capteur-actionneur', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un actionneur : il produit un son.',
    },
    {
      id: 's-ordre',
      enonce: 'L’information circule :',
      format: { kind: 'choix', choix: ['du capteur vers l’actionneur', 'de l’actionneur vers le capteur'], bonne: 0 },
      sonde: { hypothese: 'ordre-chaine', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Du capteur vers l’actionneur, en passant par le traitement.',
    },

    // ─── Appui ───
    {
      id: 'r-ordre',
      appui: 'raisonnement',
      enonce: 'Dans quel ordre l’information traverse-t-elle les blocs ?',
      format: { kind: 'choix', choix: ['Capteur → traitement → actionneur', 'Actionneur → traitement → capteur', 'Traitement → capteur → actionneur', 'Capteur → actionneur → traitement'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ordre-chaine'] }, { si: { choix: 3 }, hypotheses: ['ordre-chaine'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’actionneur est à la fin : il agit une fois la décision prise.' },
        { si: { choix: 2 }, texte: 'On ne peut rien traiter avant d’avoir mesuré : le capteur vient en premier.' },
        { si: { choix: 3 }, texte: 'Le traitement doit décider AVANT que l’actionneur agisse.' },
      ],
      retourJuste: 'Exact. Pourquoi : on mesure, on décide, on agit.',
      retourFaux: 'Capteur (mesurer) → traitement (décider) → actionneur (agir).',
    },
    {
      id: 'g-premier',
      appui: 'guidage',
      enonce: 'Dans l’alarme incendie, quel est le tout premier événement ?',
      format: { kind: 'choix', choix: ['La température monte', 'La sirène sonne', 'Le transistor se sature', 'Le comparateur bascule'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La sirène est l’actionneur : elle sonne à la fin.' },
        { si: { choix: 2 }, texte: 'Le transistor réagit à une commande : il ne peut pas être le premier.' },
        { si: { choix: 3 }, texte: 'Le comparateur réagit à la tension du capteur, qui vient avant.' },
      ],
      retourJuste: 'Exact : tout commence par la grandeur physique, puis le capteur réagit.',
      retourFaux: 'Tout commence par la température qui monte ; le capteur réagit ensuite.',
    },
  ],
};
