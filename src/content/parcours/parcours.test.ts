import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TERMINALE_C } from '@/constants/subjects';
import { FAMILY_DIMENSIONS, SUBJECT_FAMILY, type Dimension } from '@/content/objectives';
import { listSubChapters, REFERENTIELS } from '@/content/referentiel';
import {
  BLOCS_PAR_ETAPE,
  estValide,
  ETAPES,
  METHODES,
  PROFILS_MATIERES,
  TYPAGE,
  TYPES_ETAPE,
  TYPES_SAVOIR,
  typeSavoirDe,
  uniteDe,
  uniteParDefaut,
  verificationDuContenu,
  verificationMinimale,
  type EtapeModele,
  type TypeSavoir,
} from './index';

/**
 * Moteur pédagogique, phase A : modèle de parcours.
 * Ces tests vérifient la cohérence du modèle. Ils ne valident pas son contenu pédagogique :
 * c'est une analyse MHÉVORA, à relire par un enseignant.
 */

/** Identifiants stables (ils pourront être enregistrés dans l'historique) : on peut en ajouter, jamais en retirer. */
const TYPES_SAVOIR_GELES = [
  'concept-mathematique', 'technique-calcul', 'raisonnement-preuve', 'objet-geometrique', 'loi-modele-physique',
  'demarche-experimentale', 'structure-moleculaire', 'transformation-chimique', 'processus-biologique', 'exploitation-donnees',
  'algorithme-programmation', 'modelisation-donnees', 'systeme-technique', 'outil-logiciel', 'enjeu-societal',
  'concept-philosophique', 'methode-redaction', 'oeuvre-litteraire', 'phenomene-geographique', 'notion-civique',
  'fait-de-langue', 'communication-langue-vivante',
];
const TYPES_ETAPE_GELES = [
  'decouvrir', 'expliquer', 'exemple-resolu', 'experimenter', 'ecouter', 'pratique-guidee', 'pratique-autonome',
  'production', 'verification', 'synthese', 'revision',
];

const niveauxDe = (famille: keyof typeof FAMILY_DIMENSIONS): Dimension[] => FAMILY_DIMENSIONS[famille].map((d) => d.id);

/** Une étape fournit-elle une preuve ? Pour le LAB, cela dépend du mode : la démonstration n'en fournit pas. */
function fournitPreuve(m: Pick<EtapeModele, 'type' | 'modeLab'>): boolean {
  const p = ETAPES[m.type].preuve;
  if (p === 'selon-mode') return m.modeLab !== undefined && m.modeLab !== 'demo';
  return p !== 'aucune';
}

test('parcours : identifiants stables (types de savoir et types d’étape)', () => {
  for (const id of TYPES_SAVOIR_GELES) assert.ok(TYPES_SAVOIR.includes(id as TypeSavoir), `type de savoir retiré : ${id}`);
  for (const id of TYPES_ETAPE_GELES) assert.ok((TYPES_ETAPE as string[]).includes(id), `type d’étape retiré : ${id}`);
  assert.equal(new Set(TYPES_SAVOIR).size, TYPES_SAVOIR.length, 'type de savoir en double');
  for (const t of TYPES_SAVOIR) assert.equal(METHODES[t].id, t);
});

test('parcours : chaque déroulé atteste tous les niveaux de chaque famille concernée', () => {
  for (const t of TYPES_SAVOIR) {
    const m = METHODES[t];
    assert.ok(m.familles.length > 0 && m.approche.length > 20, `${t} : approche ou familles manquantes`);
    const niveauxPermis = new Set(m.familles.flatMap(niveauxDe));
    for (const famille of m.familles) {
      const niveaux = niveauxDe(famille);
      for (const d of niveaux) {
        assert.ok(
          m.deroule.some((s) => fournitPreuve(s) && s.dimensions.includes(d)),
          `${t} (${famille}) : aucun exercice n’atteste le niveau « ${d} »`,
        );
      }
    }
    for (const s of m.deroule) {
      // Une étape sans preuve n'atteste aucun niveau : lire n'est pas maîtriser.
      if (!fournitPreuve(s)) assert.deepEqual(s.dimensions, [], `${t} : l’étape « ${s.type} » n’apporte aucune preuve mais vise des niveaux`);
      else assert.ok(s.dimensions.length > 0, `${t} : l’étape « ${s.type} » fournit une preuve sans niveau visé`);
      for (const d of s.dimensions) assert.ok(niveauxPermis.has(d), `${t} : niveau « ${d} » étranger aux familles du type`);
      assert.ok(s.consigne.length > 10, `${t} : consigne vide`);
    }
    // Pas de simple suite « cours puis quiz » : au moins une pratique ou une production, et un retour espacé.
    assert.ok(m.deroule.some((s) => ['pratique-guidee', 'pratique-autonome', 'production', 'experimenter'].includes(s.type)), `${t} : aucune pratique`);
    assert.ok(m.deroule.some((s) => s.type === 'revision'), `${t} : aucune révision espacée`);
  }
});

test('parcours : supports pertinents (jamais de simulation ni d’audio décoratifs)', () => {
  for (const t of TYPES_SAVOIR) {
    const m = METHODES[t];
    const regles = new Map(m.experiences.map((r) => [r.experience, r]));
    assert.equal(regles.size, m.experiences.length, `${t} : règle de support en double`);
    for (const r of m.experiences) assert.ok(r.raison.length > 10, `${t} : support « ${r.experience} » sans raison`);
    const utilises = new Set(m.deroule.flatMap((s) => s.experiences));
    for (const x of utilises) assert.notEqual(regles.get(x)?.pertinence, 'deconseillee', `${t} : support déconseillé utilisé (${x})`);
    for (const r of m.experiences) if (r.pertinence === 'essentielle') assert.ok(utilises.has(r.experience), `${t} : support essentiel jamais utilisé (${r.experience})`);
    for (const s of m.deroule) {
      if (s.type === 'experimenter') assert.ok(s.modeLab, `${t} : expérimentation sans mode du LAB`);
      if (s.experiences.includes('simulation')) assert.ok(s.modeLab, `${t} : simulation sans mode du LAB`);
      if (s.type === 'ecouter') assert.ok(s.experiences.includes('audio'), `${t} : écoute sans audio`);
    }
  }
  // Cas de contrôle.
  assert.equal(METHODES['communication-langue-vivante'].experiences.find((r) => r.experience === 'audio')?.pertinence, 'essentielle');
  assert.equal(METHODES['concept-philosophique'].experiences.find((r) => r.experience === 'simulation')?.pertinence, 'deconseillee');
  assert.equal(METHODES['raisonnement-preuve'].experiences.find((r) => r.experience === 'simulation')?.pertinence, 'deconseillee');
  assert.equal(METHODES['demarche-experimentale'].experiences.find((r) => r.experience === 'simulation')?.pertinence, 'essentielle');
});

test('parcours : chaque déroulé sait traiter des parties distinctes (exigences d’apprentissage)', () => {
  for (const t of TYPES_SAVOIR) {
    const pp = METHODES[t].deroule.filter((s) => s.parPartie);
    assert.ok(pp.some((s) => s.type === 'expliquer'), `${t} : aucune explication par partie`);
    assert.ok(pp.some(fournitPreuve), `${t} : aucun entraînement par partie`);
  }
  // Tous les types d'étape servent au moins une fois ; chaque type de bloc de cours est classé (imposé par TypeScript).
  for (const id of TYPES_ETAPE) assert.ok(TYPES_SAVOIR.some((t) => METHODES[t].deroule.some((s) => s.type === id)), `étape jamais utilisée : ${id}`);
  for (const etapes of Object.values(BLOCS_PAR_ETAPE)) for (const s of etapes) assert.ok(TYPES_ETAPE.includes(s));
});

test('parcours : les 11 matières ont un profil cohérent avec leur famille', () => {
  assert.deepEqual(Object.keys(PROFILS_MATIERES).sort(), [...TERMINALE_C].sort());
  for (const s of TERMINALE_C) {
    const p = PROFILS_MATIERES[s]!;
    assert.ok(p.approche.length > 20 && p.productionsFinales.length > 0, `${s} : profil incomplet`);
    assert.equal(new Set(p.typesSavoir).size, p.typesSavoir.length, `${s} : type en double`);
    for (const t of p.typesSavoir) assert.ok(METHODES[t].familles.includes(SUBJECT_FAMILY[s]), `${s} : le type « ${t} » ne convient pas à la famille ${SUBJECT_FAMILY[s]}`);
  }
  for (const t of TYPES_SAVOIR) assert.ok(TERMINALE_C.some((s) => PROFILS_MATIERES[s]!.typesSavoir.includes(t)), `type sans matière : ${t}`);
});

test('parcours : chacun des 242 sous-chapitres a un type de savoir, sans clé inventée', () => {
  const tous = listSubChapters();
  assert.equal(tous.length, 242, 'le référentiel a changé : le typage doit être revu');
  for (const sc of tous) assert.ok(typeSavoirDe(sc), `sous-chapitre sans type : ${sc.key}`);

  for (const [cle, typage] of Object.entries(TYPAGE)) {
    const [subjectId, chapterId] = cle.split('/');
    const sous = tous.filter((sc) => sc.subjectId === subjectId && sc.chapterId === chapterId);
    assert.ok(sous.length > 0, `chapitre typé inconnu ou sans sous-chapitre : ${cle}`);
    assert.ok(typage.justification.length > 15, `${cle} : justification trop courte`);
    for (const [slug, ex] of Object.entries(typage.exceptions ?? {})) {
      assert.ok(sous.some((sc) => sc.slug === slug), `${cle} : exception sur un sous-chapitre inconnu (${slug})`);
      assert.notEqual(ex.type, typage.type, `${cle}/${slug} : exception inutile (même type que le chapitre)`);
      assert.ok(ex.justification.length > 15, `${cle}/${slug} : justification trop courte`);
    }
  }
});

test('parcours : le type de chaque sous-chapitre appartient au profil de sa matière, et le profil est entièrement utilisé', () => {
  for (const s of TERMINALE_C) {
    const sous = listSubChapters(s);
    if (!REFERENTIELS[s]) {
      assert.equal(sous.length, 0, `${s} : sous-chapitres sans référentiel ?`);
      continue;
    }
    const utilises = new Set(sous.map((sc) => typeSavoirDe(sc)!));
    for (const t of utilises) assert.ok(PROFILS_MATIERES[s]!.typesSavoir.includes(t), `${s} : type « ${t} » absent du profil`);
    for (const t of PROFILS_MATIERES[s]!.typesSavoir) assert.ok(utilises.has(t), `${s} : type « ${t} » déclaré mais jamais utilisé`);
  }
});

test('parcours : unités par défaut honnêtes (structure seule, aucun contenu rattaché, niveaux de la famille)', () => {
  for (const sc of listSubChapters()) {
    const u = uniteParDefaut(sc)!;
    assert.equal(u.sousChapitre, sc.key);
    assert.equal(u.verification, 'structure');
    assert.equal(estValide(u.verification), false);
    assert.equal(u.analyseProvisoire, true);
    assert.deepEqual(u.dimensionsVisees, niveauxDe(SUBJECT_FAMILY[sc.subjectId]));
    assert.equal(new Set(u.etapes.map((e) => e.id)).size, u.etapes.length, `${sc.key} : identifiant d’étape en double`);
    for (const e of u.etapes) {
      assert.equal(e.disponibilite, 'non-rattachee', `${sc.key} : contenu présumé`);
      assert.deepEqual(e.refs, []);
      for (const d of e.dimensions) assert.ok(u.dimensionsVisees.includes(d));
    }
    for (const d of u.dimensionsVisees) assert.ok(u.etapes.some((e) => fournitPreuve(e) && e.dimensions.includes(d)), `${sc.key} : niveau « ${d} » jamais attesté`);
    if (!sc.learning) assert.ok(u.etapes.every((e) => e.partie === undefined));
  }
  assert.equal(uniteDe('maths/coniques/inexistant'), undefined);
  assert.equal(typeSavoirDe({ subjectId: 'anglais', chapterId: 'x', slug: 'y' }), undefined, 'aucun type inventé pour une matière sans référentiel');
});

test('parcours : exigences du propriétaire traitées partie par partie (Cram/Newman/Fischer, suites, familles)', () => {
  const cas = [
    'chimie/stereochimie/representations-cram-newman-fischer',
    'maths/suites/suites-arith-geo-arithmetico-geo',
    'maths/espaces-vectoriels/familles-libres-generatrices-bases',
  ];
  const avecExigence = listSubChapters().filter((sc) => sc.learning).map((sc) => sc.key).sort();
  assert.deepEqual(avecExigence, [...cas].sort());
  for (const key of cas) {
    const sc = listSubChapters().find((x) => x.key === key)!;
    const u = uniteParDefaut(sc)!;
    for (const partie of sc.learning!.parts) {
      const etapes = u.etapes.filter((e) => e.partie === partie);
      assert.ok(etapes.some((e) => e.type === 'expliquer'), `${key} : « ${partie} » sans explication distincte`);
      assert.ok(etapes.some(fournitPreuve), `${key} : « ${partie} » sans entraînement distinct`);
    }
  }
  // Le passage d'une représentation à l'autre est une partie à part entière (exigence C).
  const cram = uniteDe(cas[0])!;
  assert.ok(cram.etapes.some((e) => e.partie === 'passage d’une représentation à une autre' && e.type === 'pratique-guidee'));
});

test('parcours : cas de contrôle du typage', () => {
  const t = (key: string) => {
    const [subjectId, chapterId, slug] = key.split('/');
    return typeSavoirDe({ subjectId: subjectId as never, chapterId, slug });
  };
  assert.equal(t('maths/suites/raisonnement-recurrence'), 'raisonnement-preuve');
  assert.equal(t('maths/suites/convergence'), 'concept-mathematique');
  assert.equal(t('maths/graphes/graphes-ponderes-plus-court-chemin'), 'algorithme-programmation');
  assert.equal(t('chimie/acide-base/titrage-ph-metrique'), 'demarche-experimentale');
  assert.equal(t('chimie/stereochimie/chiralite'), 'structure-moleculaire');
  assert.equal(t('physique/nucleaire/radioprotection'), 'enjeu-societal');
  assert.equal(t('physique/nucleaire/fission-fusion'), 'loi-modele-physique');
  assert.equal(t('svt/genetique/arbres-genealogiques'), 'exploitation-donnees');
  assert.equal(t('philosophie/methodologie/techniques-dissertation'), 'methode-redaction');
  assert.equal(t('informatique/bases-de-donnees/sgbd'), 'systeme-technique');
});

test('parcours : un contenu non relu n’est jamais validé', () => {
  assert.equal(verificationDuContenu('pending'), 'redige-mhevora');
  assert.equal(verificationDuContenu(undefined), 'redige-mhevora');
  assert.equal(verificationDuContenu('reviewed'), 'relu-enseignant');
  assert.equal(estValide(verificationDuContenu('pending')), false);
  assert.equal(verificationMinimale([]), 'structure');
  assert.equal(verificationMinimale(['teste-eleves', 'redige-mhevora', 'relu-enseignant']), 'redige-mhevora');
  assert.equal(estValide(verificationMinimale(['relu-enseignant', 'teste-eleves'])), true);
});

// Isolation du modèle de parcours : vérifiée par le test d’architecture central (src/architecture.test.ts, phase 4.0).
