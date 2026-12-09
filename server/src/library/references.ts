import { now, type DB } from '../db.ts';

/**
 * Références du programme (programmes officiels, progressions, listes et manuels au programme).
 * Chaque référence garde sa source et un niveau de fiabilité explicite :
 *  - officiel_verifie            : fichier téléchargé depuis un domaine gouvernemental vérifié, en-tête officiel contrôlé ;
 *  - officiel_copie_non_verifiee : copie d'un document présenté comme officiel, hébergée par un tiers, non contrôlée ;
 *  - annonce_presse              : existence rapportée par la presse, document non consulté ;
 *  - non_officiel                : document d'enseignant, d'établissement ou de site tiers ;
 *  - introuvable                 : recherché, non trouvé (jamais inventé).
 */
export type Reliability = 'officiel_verifie' | 'officiel_copie_non_verifiee' | 'annonce_presse' | 'non_officiel' | 'introuvable';
export type ReferenceKind = 'programme' | 'progression' | 'manuel' | 'liste_manuels';

export interface CurriculumReference {
  key: string;
  kind: ReferenceKind;
  classLevel: string;
  series: string | null;
  subject: string | null;
  schoolYear: string | null;
  title: string;
  authors?: string | null;
  publisher?: string | null;
  isbn?: string | null;
  priceFcfa?: number | null;
  officialReference?: string | null;
  issuer?: string | null;
  sourceUrl: string | null;
  reliability: Reliability;
  notes: string | null;
}

export const RELIABILITY_LABEL: Record<Reliability, string> = {
  officiel_verifie: 'Officiel vérifié',
  officiel_copie_non_verifiee: 'Copie non vérifiée d’un document officiel',
  annonce_presse: 'Annoncé par la presse (document non consulté)',
  non_officiel: 'Non officiel',
  introuvable: 'Introuvable à ce jour',
};

const MINESEC_IGE = 'MINESEC — Inspection générale des enseignements';

/** Résultat de la recherche du 9 décembre 2026 (phase 1). Rien n'est marqué officiel sans fichier contrôlé. */
export const PHASE1_REFERENCES: CurriculumReference[] = [
  {
    key: 'prog-tle-esg-histoire',
    kind: 'programme',
    classLevel: 'Tle',
    series: null,
    subject: 'histoire',
    schoolYear: null,
    title: 'Programme d’études des classes terminales de l’ESG — Histoire',
    issuer: MINESEC_IGE,
    officialReference: 'Inspection de pédagogie chargée des sciences humaines, août 2020 (programme APC en vigueur)',
    sourceUrl: 'https://files.minesec.gov.cm/direct/view.php?s=jm&%2FPROGRAMME_HISTOIRE_Tle-ESG.pdf=',
    reliability: 'officiel_verifie',
    notes: 'PDF de 18 pages, créé le 27/08/2020, servi par le serveur de fichiers du MINESEC. Obligatoire pour toutes les séries de l’ESG.',
  },
  {
    key: 'prog-tle-esg-geographie',
    kind: 'programme',
    classLevel: 'Tle',
    series: null,
    subject: 'geographie',
    schoolYear: null,
    title: 'Programme d’études des classes de Terminale de l’ESG — Géographie (août 2020)',
    issuer: MINESEC_IGE,
    officialReference: 'Inspection de pédagogie chargée des sciences humaines, août 2020',
    sourceUrl: 'https://files.minesec.gov.cm/direct/view.php?s=jo&%2FPROGRAMME_GEO_Tle-ESG.pdf=',
    reliability: 'officiel_verifie',
    notes: 'PDF de 18 pages, créé le 27/08/2020, servi par le serveur de fichiers du MINESEC.',
  },
  {
    key: 'prog-tle-ti-informatique',
    kind: 'programme',
    classLevel: 'Tle',
    series: 'TI',
    subject: 'informatique',
    schoolYear: null,
    title: 'Programme d’informatique — classes de Terminale TI (juillet 2020)',
    issuer: MINESEC_IGE,
    officialReference: 'Inspection de pédagogie chargée de l’informatique, juillet 2020',
    sourceUrl: 'https://files.minesec.gov.cm/direct/view.php?s=jk&%2Fprogramme_T_TI_06_08_2020.pdf=',
    reliability: 'officiel_verifie',
    notes: 'Officiel, mais pour la série TI : NE S’APPLIQUE PAS à la Terminale C. Conservé comme référence voisine.',
  },
  ...(['mathematiques', 'physique', 'chimie', 'informatique', 'philosophie', 'ecm', 'anglais'] as const).map(
    (subject): CurriculumReference => ({
      key: `prog-tle-c-${subject}`,
      kind: 'programme',
      classLevel: 'Tle',
      series: subject === 'mathematiques' || subject === 'physique' || subject === 'chimie' || subject === 'informatique' ? 'C' : null,
      subject,
      schoolYear: null,
      title: `Programme officiel de Terminale ${subject === 'philosophie' || subject === 'ecm' || subject === 'anglais' ? '(ESG)' : 'C'} — ${subject}`,
      issuer: MINESEC_IGE,
      sourceUrl: null,
      reliability: 'introuvable',
      notes: {
        mathematiques: 'Aucune copie officielle trouvée en ligne. Un mémoire DIPES II (ENS) cite l’arrêté N°53/D/43/MINEDUC/SG/IGP/ESG de 1998 pour l’ancien programme ; le programme APC actuel reste à obtenir auprès de l’Inspection de pédagogie.',
        physique: 'Seule une copie Scribd intitulée « Programme Physique Tle C définitif », marquée DRAFT, a été repérée : non officielle, non téléchargeable (Scribd interdit le téléchargement automatisé).',
        chimie: 'Aucune copie officielle trouvée en ligne.',
        informatique: 'Le programme officiel trouvé concerne la série TI, pas la série C.',
        philosophie: 'Seule une copie Scribd « PROGRAMME de philosophie Tle C-D-E-TI » a été repérée : non officielle, non vérifiée.',
        ecm: 'Une copie du programme de Terminale de l’enseignement secondaire TECHNIQUE existe sur un site tiers ; le programme de l’ESG n’a pas été trouvé.',
        anglais: 'Le serveur du MINESEC publie le programme d’anglais de Seconde ; celui de Terminale n’a pas été trouvé.',
      }[subject],
    }),
  ),
  ...(
    [
      ['mathematiques', 'C', 'Mathématiques Terminale S', 'Tegninko V., Sienlinou D. et al.', 'NMI', 5500, 'Le « S » désigne les séries scientifiques (C, D, E). L’éditeur NMI publie aussi la collection « L’Excellence en Mathématiques » (Tegninko co-auteur).'],
      ['physique', 'C', 'Physique, Chimie, Technologie Terminale', 'Nsa, Peha, Heumou, Kesso', 'Wisdom', 4500, 'Manuel commun Physique-Chimie-Technologie. La librairie e-Clik vend l’édition 3e du même auteur et éditeur ; édition Terminale non trouvée en vente en ligne.'],
      ['informatique', null, 'Informatique Terminale', 'Jean Paul Paul, Wida Orpa', 'Eclosion', 4000, 'Aucune page éditeur ni vendeur trouvée pour l’édition Terminale.'],
      ['philosophie', null, 'Philosophie Terminale', 'Foumane Josué D. et al.', 'Mondoux', 4500, 'Aucune page éditeur ni sommaire trouvés en ligne.'],
      ['histoire', null, 'Histoire Terminale', 'N’Gouo, Ekani, Mbarga', 'Hatier-ERA', 4500, null],
      ['geographie', null, 'Géographie Terminale', 'Etame, Nnanga, Kouotchou', 'EDICEF-ERA', 4800, null],
      ['ecm', null, 'Éducation à la citoyenneté et à la morale (Terminale)', 'Kouna Bah Jean Didier et al.', 'Mondoux', 3500, 'Des épreuves citent « Émergeons en Éducation à la citoyenneté Tles », J. D. Kouna Bah et al., Yaoundé, Mondoux, 2021 : probablement le même ouvrage, à confirmer.'],
      ['anglais', null, 'Interactions in English (Terminale)', 'Dorothy Forbin et al.', 'Cambridge', 4500, 'Aucune page éditeur trouvée en ligne.'],
    ] as const
  ).map(
    ([subject, series, title, authors, publisher, price, note]): CurriculumReference => ({
      key: `manuel-2025-2026-tle-${subject}`,
      kind: 'manuel',
      classLevel: 'Tle',
      series,
      subject,
      schoolYear: '2025-2026',
      title,
      authors,
      publisher,
      priceFcfa: price,
      officialReference: 'Liste officielle des manuels scolaires 2025/2026, ESG 1er et 2nd cycles (MINESEC)',
      issuer: 'MINESEC',
      sourceUrl: 'https://kamerpower.com/fr/liste-officielle-des-manuels-scolaires-2015-2016-cameroun-minesec-minedub',
      reliability: 'officiel_copie_non_verifiee',
      notes: [
        'Liste 2025-2026 recopiée par Kamerpower (site tiers). REMPLACÉE pour 2026-2027 : voir les références « manuel-2026-2027 ».',
        'Manuel commercial protégé par le droit d’auteur : aucune copie gratuite et légale trouvée, rien n’a été téléchargé.',
        note,
      ]
        .filter(Boolean)
        .join(' '),
    }),
  ),
  {
    key: 'progressions-tle-c',
    kind: 'progression',
    classLevel: 'Tle',
    series: 'C',
    subject: null,
    schoolYear: '2026-2027',
    title: 'Progressions et répartitions officielles par séquence — Terminale C',
    sourceUrl: null,
    reliability: 'introuvable',
    notes: 'Aucune progression harmonisée officielle trouvée. L’arrêté du calendrier 2026-2027 fixe 6 séquences sur 36 semaines (rapporté par Kamerpower, non consulté).',
  },
  {
    key: 'liste-manuels-esg-2026-2027',
    kind: 'liste_manuels',
    classLevel: 'Tle',
    series: 'C',
    subject: null,
    schoolYear: '2026-2027',
    title: 'Liste officielle des manuels scolaires de l’ESG (1er et 2nd cycles), année 2026-2027',
    officialReference: 'Décision N°02/26/MINESEC/CAB du 9 juin 2026',
    issuer: 'MINESEC — Cabinet du ministre (signée par la ministre Pauline Nalova Lyonga)',
    sourceUrl: 'https://drive.usercontent.google.com/download?id=1dbp4TcRha7rAJw-dnue7s_hcyC2k-z3F&export=download',
    reliability: 'officiel_copie_non_verifiee',
    notes:
      'Scan de 7 pages relayé par Cameroon Desks (Google Drive), téléchargé avec l’accord de l’administrateur le 09/12/2026. Il porte la référence, la date, la signature et le sceau de la ministre, et concorde avec la presse (Lebledparle, 11/06/2026). Hébergé par un tiers et le site du MINESEC étant en panne : à confirmer auprès du MINESEC avant de le marquer officiel. Document scanné sans texte : titres relevés à la lecture (page 6 et 7).',
  },
  ...(
    [
      ['mathematiques', 'C', 'Emergeons en Mathématiques', 'Pokam, Talla Nde et Ndjip N.', 'Mondoux', 6000, 'Terminales C et E.'],
      ['physique', 'C', 'L’Excellence en Physique', 'Ango Y., Tagni J. et autres', 'NMI', 6500, 'Terminales C, D, E et TI.'],
      ['chimie', 'C', 'Chimie Terminales C, D et E', 'Ango Y., Abega F. et autres', 'NMI', 5500, 'Terminales C, D, E et TI.'],
      ['informatique', 'C', 'A la conquête de l’Informatique, 7', 'Wambo, Momnougui et T.', 'R. Lustral', 3900, 'Terminales C, D, E et TI.'],
      ['philosophie', 'C', 'Emergeons en Philosophie. Tles C et D', 'Nguekack, Eboni et Ambomo', 'Mondoux', 5000, 'Manuel des Terminales C et D.'],
      ['philosophie', null, 'De la médiocrité à l’excellence (essai)', 'Ebénézer Njoh Mouelle', 'CLE', 3000, 'Essai philosophique au programme des Terminales.'],
      ['philosophie', null, 'Essai sur la problématique philosophique en … (titre tronqué sur la liste)', 'Marcien Towa', 'CLE', 1800, 'Essai philosophique au programme des Terminales ; titre complet à confirmer.'],
      ['histoire', null, 'Histoire Tle', 'Kouna Bah, Ayuk Ayuk et al.', 'Mondoux', 5000, null],
      ['ecm', null, 'Education à la citoyenneté et à la morale', 'Kouna Bah Jean D. et autres', 'Mondoux', 3900, null],
      ['anglais', null, 'Interaction in English', 'Dorothy Forbin and others', 'Cambridge', 5000, null],
      ['francais', null, 'Langue et méthode au 2nd cycle', 'Lessomo Edene et autres', 'Afric’Educ', 5000, 'Hors des 8 matières de la collection.'],
    ] as const
  ).map(
    ([subject, series, title, authors, publisher, price, note], i): CurriculumReference => ({
      key: `manuel-2026-2027-tle-${subject}-${i}`,
      kind: 'manuel',
      classLevel: 'Tle',
      series,
      subject,
      schoolYear: '2026-2027',
      title,
      authors,
      publisher,
      priceFcfa: price,
      officialReference: 'Décision N°02/26/MINESEC/CAB du 9 juin 2026',
      issuer: 'MINESEC',
      sourceUrl: 'https://drive.usercontent.google.com/download?id=1dbp4TcRha7rAJw-dnue7s_hcyC2k-z3F&export=download',
      reliability: 'officiel_copie_non_verifiee',
      notes: [note, 'Manuel commercial protégé par le droit d’auteur : référencé seulement, jamais téléchargé sans autorisation de l’éditeur.'].filter(Boolean).join(' '),
    }),
  ),
  {
    key: 'manuel-2026-2027-tle-geographie',
    kind: 'manuel',
    classLevel: 'Tle',
    series: null,
    subject: 'geographie',
    schoolYear: '2026-2027',
    title: 'Géographie Terminale : manuel en cours de production par le MINESEC',
    officialReference: 'Décision N°02/26/MINESEC/CAB du 9 juin 2026',
    issuer: 'MINESEC',
    sourceUrl: 'https://drive.usercontent.google.com/download?id=1dbp4TcRha7rAJw-dnue7s_hcyC2k-z3F&export=download',
    reliability: 'officiel_copie_non_verifiee',
    notes: 'Aucun manuel de géographie inscrit pour 2026-2027 : la liste indique « manuel en cours de production par le MINESEC ».',
  },
];

export function upsertReference(db: DB, r: CurriculumReference) {
  const domain = r.sourceUrl ? new URL(r.sourceUrl).hostname : null;
  db.prepare(
    `INSERT INTO curriculum_references (key, kind, class_level, series, subject, school_year, title, authors, publisher, isbn, price_fcfa, official_reference, issuer, source_url, source_domain, reliability, notes, found_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(key) DO UPDATE SET kind=excluded.kind, series=excluded.series, subject=excluded.subject, school_year=excluded.school_year, title=excluded.title, authors=excluded.authors,
       publisher=excluded.publisher, isbn=excluded.isbn, price_fcfa=excluded.price_fcfa, official_reference=excluded.official_reference, issuer=excluded.issuer, source_url=excluded.source_url,
       source_domain=excluded.source_domain, reliability=excluded.reliability, notes=excluded.notes
     WHERE curriculum_references.status = 'a_verifier'`,
  ).run(r.key, r.kind, r.classLevel, r.series, r.subject, r.schoolYear, r.title, r.authors ?? null, r.publisher ?? null, r.isbn ?? null, r.priceFcfa ?? null, r.officialReference ?? null, r.issuer ?? null, r.sourceUrl, domain, r.reliability, r.notes, now());
}

/** Enregistre les références de la phase 1 sans écraser celles déjà examinées par un administrateur. */
export function seedPhase1References(db: DB) {
  for (const r of PHASE1_REFERENCES) upsertReference(db, r);
}

export function linkReferenceDocument(db: DB, key: string, documentId: number) {
  db.prepare('UPDATE curriculum_references SET document_id = ? WHERE key = ?').run(documentId, key);
}

export function listReferences(db: DB) {
  return db.prepare('SELECT * FROM curriculum_references ORDER BY kind, reliability, subject').all() as Record<string, unknown>[];
}
