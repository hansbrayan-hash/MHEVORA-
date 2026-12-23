import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Mesures et incertitudes, sous-chapitre « incertitudes élargies ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Rappel : l'incertitude-type u (séance précédente) ; transition : on l'« élargit » pour être presque sûr.
 */

export const SEANCE_PHYSIQUE_MESURES_INCERTITUDES_ELARGIES: Seance = {
  id: 'seance-physique-mesures-incertitudes-elargies',
  titre: 'Incertitude élargie et écriture d’un résultat',
  subjectId: 'physique',
  objectif: 'Passer de l’incertitude-type à l’incertitude élargie, écrire un résultat sous la forme (valeur ± U) unité et le comparer à une valeur de référence.',
  objectifs: [
    'Calculer une incertitude élargie U = k × u.',
    'Écrire un résultat sous la forme x = (valeur ± U) unité.',
    'Dire si une valeur de référence est compatible avec une mesure.',
    'Calculer une incertitude relative.',
  ],
  chapterId: 'mesures',
  notions: ['incertitudes'],
  competencyId: 'physique.mesures.resultat',
  sousChapitre: 'physique/mesures/incertitudes-elargies',
  review: 'pending',
  variantes: {
    'q-elargie': ['v-elargie'],
    'q-intervalle': ['v-intervalle'],
    'q-compatible': ['v-compatible'],
    'q-relative': ['v-relative'],
  },
  limite: 'Le facteur d’élargissement est pris égal à 2 (niveau de confiance d’environ 95 %), comme dans le cours.',

  deroule: [
    { kind: 'explication', id: 'e-elargie' },
    { kind: 'question', id: 'q-elargie' },
    { kind: 'question', id: 'q-intervalle' },
    { kind: 'explication', id: 'e-comparer' },
    { kind: 'question', id: 'q-compatible' },
    { kind: 'question', id: 'q-relative' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-elargie',
      titre: 'Élargir pour être presque sûr',
      approches: [
        {
          titre: 'De u à U',
          texte: 'Tu sais calculer l’incertitude-type u (type A ou type B). Mais avec un intervalle de largeur u autour de la mesure, on n’est sûr qu’à environ 68 % que la valeur vraie s’y trouve.\n\nPour être sûr à environ 95 %, on élargit : on multiplie u par un facteur k, en général k = 2.\nU = k × u   (incertitude élargie)\n\nOn écrit alors le résultat : x = (valeur ± U) unité. Cela veut dire : la valeur vraie est très probablement entre (valeur − U) et (valeur + U).',
        },
        {
          titre: 'Plus simplement',
          texte: 'U = 2 × u. Puis : valeur ± U.\n\nExemple : T = 1,50 s et u = 0,01 s donnent U = 0,02 s, donc T = (1,50 ± 0,02) s : entre 1,48 s et 1,52 s.',
        },
      ],
      exemple: { enonce: 'Une longueur vaut L = 25,4 cm avec u = 0,15 cm. Écris le résultat (k = 2).', etapes: ['U = 2 × 0,15 = 0,3 cm.', 'L = (25,4 ± 0,3) cm.', 'La valeur vraie est très probablement entre 25,1 cm et 25,7 cm.'] },
    },
    {
      id: 'e-comparer',
      titre: 'Comparer à une valeur de référence',
      approches: [
        {
          titre: 'Est-elle dans l’intervalle ?',
          texte: 'Tu as maintenant un intervalle [valeur − U ; valeur + U]. Pour juger une mesure, on regarde si la valeur de référence (celle des tables) est DEDANS.\n\nDedans : la mesure est compatible avec la référence.\nDehors : la mesure n’est pas compatible ; il faut chercher une erreur, souvent systématique.\n\nL’incertitude relative U / valeur, en %, dit la précision : 1 % est plus précis que 5 %.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Calcule les deux bornes. La référence tombe entre les deux ? Compatible. Sinon, non.',
        },
      ],
      exemple: { enonce: 'g = (9,78 ± 0,05) m/s². La référence est 9,81 m/s². Compatible ?', etapes: ['Bornes : 9,78 − 0,05 = 9,73 et 9,78 + 0,05 = 9,83.', '9,81 est entre 9,73 et 9,83.', 'La mesure est compatible avec la référence.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La chaîne complète',
          texte: 'Mesures → u (type A ou B) → U = 2u → x = (valeur ± U) unité.\n\nRéférence dans [valeur − U ; valeur + U] : compatible. Sinon : chercher une erreur systématique.\n\nIncertitude relative : U / valeur.',
        },
        {
          titre: 'Se vérifier',
          texte: 'U est toujours plus grand que u ; l’unité de U est celle de la mesure.',
        },
      ],
      exemple: { enonce: 'u = 0,4 V, valeur 12,0 V.', etapes: ['U = 0,8 V.', 'U = (12,0 ± 0,8) V : entre 11,2 V et 12,8 V.'] },
    },
    {
      id: 'x-facteur',
      titre: 'Ne pas oublier le facteur k',
      approches: [
        {
          titre: 'U n’est pas u',
          texte: 'u est l’incertitude-type ; l’incertitude élargie est U = k × u, avec k = 2. Si tu écris U = u, ton intervalle est deux fois trop étroit : tu es sûr seulement à 68 % environ.',
        },
        {
          titre: 'Repère',
          texte: 'Petite lettre u : incertitude-type. Grande lettre U : élargie, deux fois plus grande.',
        },
      ],
      exemple: { enonce: 'u = 0,05 s.', etapes: ['U = 2 × 0,05 = 0,10 s.'] },
    },
    {
      id: 'x-bornes',
      titre: 'Les deux bornes de l’intervalle',
      approches: [
        {
          titre: 'Retirer ET ajouter U',
          texte: 'x = (9,70 ± 0,05) : la borne basse est 9,70 − 0,05 = 9,65, la borne haute 9,70 + 0,05 = 9,75. La référence 9,81 est au-dessus de 9,75 : elle est DEHORS.\n\nÊtre « proche » ne suffit pas : il faut être entre les deux bornes.',
        },
        {
          titre: 'Dessin mental',
          texte: 'Trace un segment de 9,65 à 9,75 et place 9,81 : il tombe à droite du segment.',
        },
      ],
      exemple: { enonce: '(2,00 ± 0,04) s, référence 2,05 s.', etapes: ['Bornes : 1,96 et 2,04.', '2,05 > 2,04 : non compatible.'] },
    },
  ],

  hypotheses: [
    { id: 'oubli-k', erreurId: 'physique.mesures.elargie-sans-facteur', libelle: 'tu as peut-être pris l’incertitude-type u comme incertitude élargie, sans la multiplier par k = 2', sondes: ['s-facteur'], explication: 'x-facteur', transferts: ['t-elargie'] },
    { id: 'proche-compatible', erreurId: 'physique.mesures.compatibilite-sans-bornes', libelle: 'tu as peut-être jugé la référence « assez proche » sans vérifier qu’elle est entre les deux bornes', sondes: ['s-bornes'], explication: 'x-bornes', transferts: ['t-compatible'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-elargie',
      accompagnement: { nouveauxCas: ['v-intervalle', 'v-elargie'] },
      enonce: 'L’incertitude-type sur une période vaut u = 0,03 s. Calcule l’incertitude élargie U (k = 2), en s.',
      format: { kind: 'nombre', attendu: '0.06' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-elargie', contexte: 'periode' } },
      diagnostics: [{ si: { valeur: '0.03' }, hypotheses: ['oubli-k'] }],
      pourquoiFaux: [
        { si: { valeur: '0.03' }, texte: 'Tu as gardé u. L’incertitude élargie est U = k × u : il faut multiplier par 2.' },
        { si: { valeur: '0.015' }, texte: 'Tu as divisé par 2. On ÉLARGIT : U est plus grand que u, on multiplie.' },
      ],
      retourJuste: 'Oui : U = 2 × 0,03 = 0,06 s.',
      retourFaux: 'U = k × u = 2 × 0,03 = 0,06 s.',
    },
    {
      id: 'q-intervalle',
      accompagnement: { nouveauxCas: ['v-compatible', 'v-intervalle'] },
      enonce: 'On écrit m = (52,4 ± 0,6) g. Entre quelles valeurs se trouve très probablement la masse vraie ?',
      format: { kind: 'choix', choix: ['Entre 51,8 g et 53,0 g', 'Entre 52,1 g et 52,7 g', 'Entre 52,4 g et 53,0 g', 'Exactement 52,4 g'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-intervalle', contexte: 'masse' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as pris la moitié de 0,6. Le « ± 0,6 » veut dire : on retire 0,6 ET on ajoute 0,6.' },
        { si: { choix: 2 }, texte: 'Il faut aussi retirer 0,6 : la valeur vraie peut être en dessous de 52,4 g.' },
        { si: { choix: 3 }, texte: 'Une mesure n’est jamais exacte : ± 0,6 g donne un intervalle.' },
      ],
      retourJuste: 'Oui : 52,4 − 0,6 = 51,8 et 52,4 + 0,6 = 53,0.',
      retourFaux: 'On retire et on ajoute U : 52,4 − 0,6 = 51,8 g et 52,4 + 0,6 = 53,0 g.',
    },
    {
      id: 'q-compatible',
      accompagnement: { raisonnement: 'r-compatible', guidage: ['g-borne-haute'], nouveauxCas: ['v-relative', 'v-compatible'] },
      enonce: 'Un groupe trouve g = (9,70 ± 0,05) m/s². La valeur de référence est 9,81 m/s². Le résultat est-il compatible ?',
      format: { kind: 'choix', choix: ['Non : 9,81 est en dehors de [9,65 ; 9,75]', 'Oui : 9,70 et 9,81 sont proches', 'Oui : 9,81 est dans [9,65 ; 9,75]', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-compatibilite', contexte: 'pesanteur' } },
      indice: 'Calcule les deux bornes : 9,70 − 0,05 et 9,70 + 0,05.',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['proche-compatible'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '« Proche » n’est pas un critère : il faut que 9,81 soit entre les deux bornes. Or la borne haute est 9,75.' },
        { si: { choix: 2 }, texte: 'Regarde bien : 9,81 est plus grand que 9,75. Il n’est pas dans l’intervalle.' },
        { si: { choix: 3 }, texte: 'On peut savoir : on compare la référence aux deux bornes de l’intervalle.' },
      ],
      retourJuste: 'Oui : 9,81 > 9,75. Il faut chercher une erreur systématique.',
      retourFaux: 'Bornes : 9,65 et 9,75. La référence 9,81 est au-dessus : pas compatible. On cherche alors une erreur systématique.',
    },
    {
      id: 'q-relative',
      accompagnement: { nouveauxCas: ['v-elargie', 'v-relative'] },
      enonce: 'T = (2,00 ± 0,04) s. Quelle est l’incertitude relative, en % ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'incertitude-relative', contexte: 'periode' } },
      indice: 'Incertitude relative = U / valeur, puis × 100 pour l’avoir en %.',
      pourquoiFaux: [{ si: { valeur: '0.02' }, texte: '0,02 est la bonne fraction, mais la question demande un pourcentage : × 100.' }],
      retourJuste: 'Oui : 0,04 / 2,00 = 0,02, soit 2 %.',
      retourFaux: 'U / T = 0,04 / 2,00 = 0,02, soit 2 %.',
    },

    // ─── Variantes ───
    {
      id: 'v-elargie',
      accompagnement: { nouveauxCas: ['v-intervalle', 't-elargie'] },
      enonce: 'Pour une tension, u = 0,15 V. Calcule l’incertitude élargie U (k = 2), en V.',
      format: { kind: 'nombre', attendu: '0.3' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-elargie', contexte: 'tension' } },
      diagnostics: [{ si: { valeur: '0.15' }, hypotheses: ['oubli-k'] }],
      retourJuste: 'Oui : U = 2 × 0,15 = 0,30 V.',
      retourFaux: 'U = 2 × 0,15 = 0,30 V.',
    },
    {
      id: 'v-intervalle',
      accompagnement: { nouveauxCas: ['v-compatible', 'v-elargie'] },
      enonce: 'On écrit L = (12,5 ± 0,2) cm. Quelle est la borne basse de l’intervalle, en cm ?',
      format: { kind: 'nombre', attendu: '12.3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-intervalle', contexte: 'longueur' } },
      retourJuste: 'Oui : 12,5 − 0,2 = 12,3 cm.',
      retourFaux: 'Borne basse : 12,5 − 0,2 = 12,3 cm (et borne haute 12,7 cm).',
    },
    {
      id: 'v-compatible',
      accompagnement: { nouveauxCas: ['v-relative', 't-compatible'] },
      enonce: 'On mesure c = (340 ± 8) m/s pour la vitesse du son. La référence est 343 m/s. Le résultat est-il compatible ?',
      format: { kind: 'choix', choix: ['Oui : 343 est dans [332 ; 348]', 'Non : 343 est différent de 340', 'Non : 343 est en dehors de [332 ; 348]', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-compatibilite', contexte: 'son' } },
      retourJuste: 'Oui : 332 ≤ 343 ≤ 348.',
      retourFaux: 'Bornes : 340 − 8 = 332 et 340 + 8 = 348. 343 est dedans : compatible.',
    },
    {
      id: 'v-relative',
      accompagnement: { nouveauxCas: ['v-elargie', 'v-intervalle'] },
      enonce: 'm = (50,0 ± 0,5) g. Quelle est l’incertitude relative, en % ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'incertitude-relative', contexte: 'masse' } },
      retourJuste: 'Oui : 0,5 / 50,0 = 0,01, soit 1 %.',
      retourFaux: '0,5 / 50,0 = 0,01, soit 1 %.',
    },

    // ─── Transferts ───
    {
      id: 't-elargie',
      enonce: 'Après 10 mesures d’une longueur, on trouve u = 0,4 mm. Quelle incertitude élargie U (k = 2) faut-il écrire, en mm ?',
      format: { kind: 'nombre', attendu: '0.8' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-elargie', contexte: 'longueur' } },
      diagnostics: [{ si: { valeur: '0.4' }, hypotheses: ['oubli-k'] }],
      retourJuste: 'Oui : U = 2 × 0,4 = 0,8 mm.',
      retourFaux: 'U = k × u = 2 × 0,4 = 0,8 mm.',
    },
    {
      id: 't-compatible',
      enonce: 'Une pile est annoncée à 4,50 V. On mesure U = (4,30 ± 0,10) V. La mesure est-elle compatible avec la valeur annoncée ?',
      format: { kind: 'choix', choix: ['Non : 4,50 est en dehors de [4,20 ; 4,40]', 'Oui : 4,30 et 4,50 sont proches', 'Oui : 4,50 est dans [4,20 ; 4,40]', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-compatibilite', contexte: 'pile' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['proche-compatible'] }],
      retourJuste: 'Oui : 4,50 > 4,40.',
      retourFaux: 'Bornes : 4,20 et 4,40. La valeur annoncée 4,50 est au-dessus : non compatible.',
    },

    // ─── Sondes ───
    {
      id: 's-facteur',
      enonce: 'Avec k = 2, l’incertitude élargie U est :',
      format: { kind: 'choix', choix: ['deux fois plus grande que u', 'égale à u'], bonne: 0 },
      sonde: { hypothese: 'oubli-k', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : U = 2u.',
      retourFaux: 'U = k × u = 2u.',
    },
    {
      id: 's-bornes',
      enonce: 'Pour dire qu’une référence est compatible avec (valeur ± U), il faut que la référence soit :',
      format: { kind: 'choix', choix: ['entre valeur − U et valeur + U', 'à peu près égale à la valeur'], bonne: 0 },
      sonde: { hypothese: 'proche-compatible', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : dans l’intervalle.',
      retourFaux: 'Le critère, ce sont les bornes : la référence doit être entre valeur − U et valeur + U.',
    },

    // ─── Appui ───
    {
      id: 'r-compatible',
      appui: 'raisonnement',
      enonce: 'Pour savoir si 9,81 est compatible avec (9,70 ± 0,05), par quoi commence-t-on ?',
      format: { kind: 'choix', choix: ['Calculer les deux bornes de l’intervalle', 'Calculer 9,81 − 9,70', 'Multiplier 0,05 par 2', 'Arrondir 9,81 à 9,8'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['proche-compatible'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’écart seul ne suffit pas : il faut le comparer à U. Le plus clair est de calculer les bornes.' },
        { si: { choix: 2 }, texte: '0,05 est déjà l’incertitude élargie U ; on ne la multiplie pas encore.' },
        { si: { choix: 3 }, texte: 'Arrondir ferait perdre la comparaison précise.' },
      ],
      retourJuste: 'Exact. Pourquoi : compatible veut dire « dans l’intervalle ». Il faut donc d’abord connaître l’intervalle.',
      retourFaux: 'Compatible = dans l’intervalle [9,70 − 0,05 ; 9,70 + 0,05]. On calcule d’abord ces bornes.',
    },
    {
      id: 'g-borne-haute',
      appui: 'guidage',
      enonce: 'Calcule la borne haute : 9,70 + 0,05 = ?',
      format: { kind: 'nombre', attendu: '9.75' },
      pourquoiFaux: [{ si: { valeur: '9.65' }, texte: '9,65 est la borne basse (on a retiré 0,05). La borne haute s’obtient en ajoutant.' }],
      retourJuste: 'Exact : 9,75. Or 9,81 est plus grand que 9,75 : la référence est au-dessus de l’intervalle.',
      retourFaux: '9,70 + 0,05 = 9,75. La référence 9,81 est plus grande : elle est hors de l’intervalle.',
    },
  ],
};
