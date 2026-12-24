import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { router } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PressableScale } from '@/components/ui';
import { DIMENSION_LABEL } from '@/content/objectives';
import { chapterLabel } from '@/content/programme';
import { getSeance, objectifDeLaSeance } from '@/content/seances';
import { FigureView } from '@/math/FigureView';
import { TableauView } from '@/math/TableauView';
import { MathParagraphe, MathTexteCourt, POLICES_MATH } from '@/math/MathView';
import { enParole } from '@/math/parole';
import { analyser } from '@/math/parse';
import { editorial, fonts, ink, palette } from '@/theme';
import { evaluateObjective } from '@/tracking/objectives';
import { choiceOrder } from '@/tracking/practice';
import { conseilAvantSeance, type ConseilDePrerequis } from '@/tracking/propositions';
import { completeActivity, getActivities, getActivity, startActivity, updateActivity, useActivities } from '@/tracking/store';
import { useActivityTimer } from '@/tracking/useActivityTimer';
import { STATUT_LABEL } from '@/tutor/diagnostic';
import { actionsDuResume, bilanDeLaSeance, dejaPoseesDuJournal, dejaPoseesDuResume, erreursDeLaSeance, preuvesDeLaSeance, refDeSeance, resultatDeLaSeance, resumeDe, type BilanDeLaSeance } from '@/tutor/journal';
import { actionsPossibles, appliquer, demarrer, rejouer } from '@/tutor/moteur';
import { objectifsDeLaSeance } from '@/tutor/objectifsSeance';
import type { Action, Contexte, EntreeFil, EtatDifficulte, EtatSeance, Question, Role, Seance } from '@/tutor/types';
import { protegerDollars, rendreDollars } from '@/math/dollar';

/**
 * Séance du professeur adaptatif : un fil (explications, questions, réponses, retours) et, en bas, les seules actions
 * possibles. Chaque action est enregistrée dans le journal ; l'état se reconstruit en rejouant les actions (reprise).
 * Le temps passé est mesuré comme partout (temps actif), mais n'intervient JAMAIS dans le déroulement.
 */
export function SeanceScreen({ id, resume }: { id: string; resume?: string }) {
  const seance = getSeance(id);
  const [polices] = useFonts(POLICES_MATH);
  if (!seance) return <Introuvable />;
  if (!polices) return <View style={styles.page} />;
  return <SeanceRunner seance={seance} resumeId={resume} />;
}

function Introuvable() {
  return (
    <View style={[styles.page, { padding: 24, justifyContent: 'center' }]}>
      <Text style={editorial.section}>Séance introuvable</Text>
      <Text style={[editorial.body, { marginTop: 8 }]}>Cette séance n’existe pas ou plus.</Text>
    </View>
  );
}

/**
 * Activité du journal : celle demandée, sinon la dernière séance non terminée, sinon une nouvelle.
 * `dejaPosees` : questions vues lors des passages précédents, fixées au démarrage du passage et gardées dans la reprise
 * (une ancienne reprise déjà commencée n'en a pas : elle est rejouée telle quelle).
 */
function trouverOuCreer(seance: Seance, resumeId?: string): { activityId: string; actions: Action[]; reprise: boolean; dejaPosees: string[] } {
  const ref = refDeSeance(seance);
  const demandee = resumeId ? getActivity(resumeId) : undefined;
  const ouverte =
    demandee && demandee.refId === ref && demandee.status !== 'completed'
      ? demandee
      : getActivities()
          .filter((a) => !a.deleted && a.refId === ref && a.status !== 'completed' && a.status !== 'abandoned')
          .sort((a, b) => b.updatedAt - a.updatedAt)[0];
  if (ouverte) {
    const actions = actionsDuResume(ouverte.resume, seance);
    const dejaPosees = dejaPoseesDuResume(ouverte.resume, seance) ?? (actions.length ? [] : dejaPoseesDuJournal(seance, getActivities(), ouverte.id));
    return { activityId: ouverte.id, actions, reprise: actions.length > 0, dejaPosees };
  }
  const dejaPosees = dejaPoseesDuJournal(seance, getActivities());
  const a = startActivity({
    kind: 'exercise',
    refId: ref,
    subjectId: seance.subjectId,
    chapterId: seance.chapterId,
    notions: seance.notions,
    title: `Séance : ${seance.titre}`,
    classification: { source: 'catalog', confidence: 1, status: 'confirmed' },
    resume: { seanceId: seance.id, version: 1, actions: [], ...(dejaPosees.length ? { dejaPosees } : {}) },
  });
  return { activityId: a.id, actions: [], reprise: false, dejaPosees };
}

function SeanceRunner({ seance, resumeId }: { seance: Seance; resumeId?: string }) {
  const insets = useSafeAreaInsets();
  const scroll = useRef<ScrollViewInstance>(null);
  // Conseil de prérequis (phase I) : lu une fois, à l'ouverture. Simple information, la séance n'en dépend pas.
  const [conseils] = useState(() => conseilAvantSeance(getActivities(), seance.sousChapitre, Date.now()));
  const [session] = useState(() => trouverOuCreer(seance, resumeId));
  const [etat, setEtat] = useState<EtatSeance>(() => (session.actions.length ? rejouer(seance, session.actions, session) : demarrer(seance, session)));
  const etatRef = useRef(etat);
  useEffect(() => {
    etatRef.current = etat;
  }, [etat]);
  const termine = etat.courant.kind === 'fin';
  // Page d'ouverture (retour du propriétaire) : ce qu'on va apprendre, puis « Démarrer la séance ». Une séance reprise
  // ou déjà commencée s'ouvre directement là où l'élève s'était arrêté.
  const [demarree, setDemarree] = useState(() => session.reprise || session.actions.length > 0);
  const onInteraction = useActivityTimer(session.activityId, () => (etatRef.current.courant.kind === 'fin' ? undefined : resumeDe(etatRef.current)));

  const agir = useCallback(
    (a: Omit<Action, 'at'> & { valeur?: string }) => {
      onInteraction();
      const action = { ...a, at: Date.now() } as Action;
      const suivant = appliquer(seance, etatRef.current, action);
      const journal = { evidence: preuvesDeLaSeance(seance, suivant), errors: erreursDeLaSeance(seance, suivant), result: resultatDeLaSeance(seance, suivant) };
      if (suivant.courant.kind === 'fin') completeActivity(session.activityId, journal);
      else updateActivity(session.activityId, { ...journal, resume: resumeDe(suivant) });
      setEtat(suivant);
    },
    [onInteraction, seance, session.activityId],
  );

  useEffect(() => {
    const t = setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 60);
    return () => clearTimeout(t);
  }, [etat.fil.length, etat.courant]);

  const quitter = () => (router.canGoBack() ? router.back() : router.replace({ pathname: '/chapitre/[id]', params: { id: seance.chapterId, matiere: seance.subjectId } }));
  const evalQuestions = seance.questions.filter((q) => q.evaluation && seance.deroule.some((e) => e.id === q.id));
  const faites = evalQuestions.filter((q) => etat.reponses[etat.remplacees?.[q.id] ?? q.id]).length;

  return (
    <View style={styles.page}>
      <ScrollView ref={scroll} contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 32, paddingHorizontal: 16 }} keyboardShouldPersistTaps="handled">
        <PressableScale onPress={quitter} style={styles.quitter} accessibilityLabel={termine ? 'Revenir au chapitre' : 'Quitter la séance (reprise possible)'} hitSlop={8}>
          <Ionicons name="chevron-back" size={18} color={palette.sky600} />
          <Text style={editorial.link}>{termine ? 'Chapitre' : 'Quitter · tu pourras reprendre'}</Text>
        </PressableScale>
        <Text style={[editorial.overline, styles.majuscules, { marginTop: 14 }]}>Séance guidée · {chapterLabel(seance.subjectId, seance.chapterId)}</Text>
        <Text style={[editorial.display, { marginTop: 6 }]}>{seance.titre}</Text>
        {demarree || termine || !seance.objectifs?.length ? <Text style={[editorial.meta, { marginTop: 6 }]}>{seance.objectif}</Text> : null}
        {!demarree && !termine ? (
          <Ouverture seance={seance} conseils={conseils} onDemarrer={() => setDemarree(true)} />
        ) : (
          <>
        <View style={styles.provisoire}>
          <Ionicons name="information-circle-outline" size={16} color={palette.orange600} />
          <Text style={[editorial.small, { color: ink.body, flex: 1 }]}>Contenu provisoire · Rédigé par MHÉVORA, à relire par un enseignant.</Text>
        </View>
        <Progression faites={faites} total={evalQuestions.length} />
        {session.reprise ? <Text style={[editorial.meta, { marginTop: 10 }]}>Séance reprise là où tu t’étais arrêté.</Text> : null}

        <View style={{ gap: 12, marginTop: 16 }}>
          {etat.fil.map((e, k) => (
            <Entree key={k} seance={seance} entree={e} contexte={contexteAMontrer(seance, etat.fil, k)} />
          ))}
        </View>

        {termine ? <Bilan seance={seance} etat={etat} /> : <Commandes seance={seance} etat={etat} agir={agir} />}
          </>
        )}
      </ScrollView>
    </View>
  );
}

/**
 * Page d'ouverture d'une séance : les objectifs un par un, le bouton « Démarrer la séance », puis, en bas et sans
 * obligation, le conseil de prérequis. Rien n'est demandé ni évalué ici.
 */
function Ouverture({ seance, conseils, onDemarrer }: { seance: Seance; conseils: ConseilDePrerequis[]; onDemarrer: () => void }) {
  const objectifs = objectifsDeLaSeance(seance);
  const nbQuestions = seance.questions.filter((q) => q.evaluation && seance.deroule.some((e) => e.id === q.id)).length;
  return (
    <View style={{ marginTop: 18 }}>
      <Text style={[editorial.overline, styles.majuscules]}>{seance.objectifs?.length ? 'Tu vas savoir' : 'Au programme'}</Text>
      <View style={{ marginTop: 8, gap: 10 }}>
        {objectifs.map((o, k) => (
          <View key={k} style={styles.objectif}>
            <View style={styles.objectifNumero}>
              <Text style={[editorial.small, { color: palette.white, fontWeight: '700' }]}>{k + 1}</Text>
            </View>
            <Text style={[editorial.body, { flex: 1 }]}>{o}</Text>
          </View>
        ))}
      </View>
      <Text style={[editorial.small, { marginTop: 12 }]}>{`On commence par les bases, puis ${nbQuestions} questions pour vérifier, une à la fois.`}</Text>
      <View style={{ marginTop: 16 }}>
        <Bouton label="Démarrer la séance" icone="play" onPress={onDemarrer} />
      </View>
      {conseils.length ? <ConseilPrerequis conseils={conseils} /> : null}
      <Text style={[editorial.small, { color: ink.meta, marginTop: 14 }]}>Contenu provisoire · rédigé par MHÉVORA, à relire par un enseignant.</Text>
      {seance.limite ? <Text style={[editorial.small, { color: ink.meta, marginTop: 6 }]}>{seance.limite}</Text> : null}
    </View>
  );
}

/**
 * Prérequis importants qui semblent manquer (phase I). Jamais un blocage : l'élève commence la séance s'il le veut ;
 * le lien ouvre la séance du prérequis (rien n'est enregistré tant qu'il n'y répond pas).
 */
function ConseilPrerequis({ conseils }: { conseils: ConseilDePrerequis[] }) {
  const noms = conseils.map((c) => `« ${c.titre} »`).join(' et ');
  const jamais = conseils.every((c) => c.situation === 'a-decouvrir');
  const etat = jamais ? (conseils.length > 1 ? 'que tu n’as pas encore travaillés' : 'que tu n’as pas encore travaillé') : conseils.length > 1 ? 'qui ne sont pas encore acquis' : 'qui n’est pas encore acquis';
  return (
    <View style={styles.conseil} accessibilityRole="summary">
      <Text style={[editorial.overline, styles.majuscules, { color: palette.sky800 }]}>Conseil, sans obligation</Text>
      <Text style={[editorial.small, { color: ink.body, marginTop: 4 }]}>{`Cette séance s’appuie sur ${noms}, ${etat}. Tu peux commencer quand même : si tu bloques, travaille ${conseils.length > 1 ? 'ces notions' : 'cette notion'} d’abord.`}</Text>
      {conseils.filter((c) => c.seance).map((c) => (
        <PressableScale key={c.key} onPress={() => router.push({ pathname: '/seance/[id]', params: { id: c.seance!.id } })} accessibilityLabel={`Ouvrir la séance ${c.seance!.titre}`} style={{ marginTop: 8, alignSelf: 'flex-start' }} hitSlop={6}>
          <Text style={editorial.link}>{`Voir « ${c.seance!.titre} » →`}</Text>
        </PressableScale>
      ))}
    </View>
  );
}

function Progression({ faites, total }: { faites: number; total: number }) {
  return (
    <View style={{ marginTop: 14 }} accessibilityLabel={`${faites} questions sur ${total}`}>
      <View style={styles.barre}>
        <View style={[styles.barreValeur, { width: `${total ? Math.round((faites / total) * 100) : 0}%` }]} />
      </View>
      <Text style={[editorial.small, { marginTop: 4 }]}>{faites} / {total} questions du parcours</Text>
    </View>
  );
}

// ─── Fil ───────────────────────────────────────────────────────────────────────

/** Texte à lire à voix haute : les formules $…$ sont dites en mots (« i puissance 4 »). */
const aDire = (t: string) => rendreDollars(protegerDollars(t).split(/(\$[^$]+\$)/g).map((m) => (m.startsWith('$') ? enParole(analyser(m.slice(1, -1)).arbre) : m)).join(''));

const paragraphes = (t: string) => t.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

function Texte({ t, taille = 15.5, couleur = ink.body }: { t: string; taille?: number; couleur?: string }) {
  return (
    <View style={{ gap: 10 }}>
      {paragraphes(t).map((p, k) => {
        // Un saut de ligne simple (liste d'étapes « 1. … \n2. … ») commence une nouvelle ligne, même avec des formules.
        const lignes = p.split('\n').map((l) => l.trim()).filter(Boolean);
        return lignes.length === 1 ? (
          <MathParagraphe key={k} texte={p} taille={taille} interligne={Math.round(taille * 1.6)} couleur={couleur} />
        ) : (
          <View key={k}>
            {lignes.map((l, i) => (
              <MathParagraphe key={i} texte={l} taille={taille} interligne={Math.round(taille * 1.6)} couleur={couleur} />
            ))}
          </View>
        );
      })}
    </View>
  );
}

const ROLE_LABEL: Record<Role, string> = {
  principale: 'Question',
  sonde: 'Vérification',
  transfert: 'Nouveau cas',
  raisonnement: 'Pas à pas',
  prerequis: 'Rappel',
  'nouveau-cas': 'Nouveau cas',
  autonomie: 'Seul, sans indice',
};

/**
 * Énoncé partagé à montrer au-dessus d'une question. Il n'est pas répété quand la question précédente l'affichait
 * déjà juste au-dessus (pas de surcharge) ; il est remontré dès qu'une explication ou un exemple s'est intercalé
 * (l'élève ne doit pas avoir à remonter le fil pour le relire).
 */
function contexteAMontrer(seance: Seance, fil: EntreeFil[], k: number): Contexte | undefined {
  const e = fil[k];
  if (e.kind !== 'question') return undefined;
  const id = seance.questions.find((x) => x.id === e.id)?.contexte;
  if (!id) return undefined;
  const c = seance.contextes?.find((x) => x.id === id);
  for (let j = k - 1; j >= 0; j--) {
    const p = fil[j];
    if (p.kind === 'explication' || p.kind === 'exemple') return c;
    if (p.kind === 'question') return seance.questions.find((x) => x.id === p.id)?.contexte === id ? undefined : c;
  }
  return c;
}

function CarteContexte({ c }: { c: Contexte }) {
  return (
    <View style={styles.contexte}>
      <Text style={[editorial.overline, styles.majuscules]}>Énoncé</Text>
      <MathTexteCourt t={c.titre} style={[styles.titreCarte, { marginTop: 4, marginBottom: 6 }]} />
      <Texte t={c.texte} couleur={ink.text} />
      {c.figure ? (
        <View style={{ marginTop: 10 }}>
          <FigureView figure={c.figure} />
        </View>
      ) : null}
          {c.tableau ? (
            <View style={{ marginTop: 10 }}>
              <TableauView tableau={c.tableau} />
            </View>
          ) : null}
    </View>
  );
}

const affichageReponse = (q: Question | undefined, v: string) => (q && (q.format.kind === 'complexe' || q.format.kind === 'nombre' || q.format.kind === 'expression') ? afficherSaisie(v) : v);

function Entree({ seance, entree: e, contexte }: { seance: Seance; entree: EntreeFil; contexte?: Contexte }) {
  switch (e.kind) {
    case 'explication': {
      const ex = seance.explications.find((x) => x.id === e.id)!;
      const ap = ex.approches[e.approche];
      // Transition (retour du propriétaire) : « Notion 2 sur 4 » quand une nouvelle notion du déroulé commence.
      const notions = seance.deroule.filter((d) => d.kind === 'explication' && !/^à retenir$/i.test(seance.explications.find((x) => x.id === d.id)?.titre ?? ''));
      const k = notions.findIndex((d) => d.id === e.id);
      const etape = k >= 0 && notions.length > 1 ? { k: k + 1, n: notions.length } : null;
      return (
        <View style={styles.prof}>
          {etape && !e.guidee && !e.ciblee && !e.rappel && e.approche === 0 ? (
            <Text style={[editorial.small, { color: palette.sky800, fontWeight: '700', marginBottom: 6 }]}>{etape.k === 1 ? `Notion 1 sur ${etape.n}` : `Notion suivante · ${etape.k} sur ${etape.n}`}</Text>
          ) : null}
          <Text style={[editorial.overline, styles.majuscules]}>{e.rappel ? `Rappel du cours · ${ap.titre}` : e.guidee ? `Pas à pas · ${ap.titre}` : e.approche > 0 ? `Autrement · ${ap.titre}` : e.ciblee ? `Pour t’aider · ${ap.titre}` : ap.titre}</Text>
          <MathTexteCourt t={ex.titre} style={[styles.titreCarte, { marginBottom: 8 }]} />
          <Texte t={ap.texte} />
          {ap.figure ? (
            <View style={{ marginTop: 10 }}>
              <FigureView figure={ap.figure} />
            </View>
          ) : null}
          {ap.tableau ? (
            <View style={{ marginTop: 10 }}>
              <TableauView tableau={ap.tableau} />
            </View>
          ) : null}
        </View>
      );
    }
    case 'exemple': {
      const ex = seance.explications.find((x) => x.id === e.id)!.exemple;
      return (
        <View style={styles.exemple}>
          <Text style={[editorial.overline, styles.majuscules]}>Exemple résolu</Text>
          <View style={{ marginTop: 6 }}>
            <Texte t={ex.enonce} couleur={ink.text} />
          </View>
          <View style={{ gap: 6, marginTop: 8 }}>
            {ex.etapes.map((s, k) => (
              <View key={k} style={{ flexDirection: 'row', gap: 8 }}>
                <Text style={[editorial.small, { width: 16, marginTop: 4 }]}>{k + 1}.</Text>
                <View style={{ flex: 1 }}>
                  <MathParagraphe texte={s} taille={15} interligne={24} couleur={ink.body} />
                </View>
              </View>
            ))}
          </View>
          {ex.tableau ? (
            <View style={{ marginTop: 10 }}>
              <TableauView tableau={ex.tableau} />
            </View>
          ) : null}
        </View>
      );
    }
    case 'question': {
      const q = seance.questions.find((x) => x.id === e.id)!;
      const carte = (
        <View style={styles.question}>
          <Text style={[editorial.overline, styles.majuscules, { color: e.role === 'sonde' || e.role === 'raisonnement' || e.role === 'prerequis' ? palette.orange600 : palette.sky800 }]}>{e.reprise ? 'Question · à nouveau' : ROLE_LABEL[e.role]}</Text>
          <View style={{ marginTop: 6 }}>
            <Texte t={q.enonce} taille={16} couleur={ink.text} />
          </View>
          {q.figure ? (
            <View style={{ marginTop: 10 }}>
              <FigureView figure={q.figure} />
            </View>
          ) : null}
          {q.tableau ? (
            <View style={{ marginTop: 10 }}>
              <TableauView tableau={q.tableau} />
            </View>
          ) : null}
          {q.indice ? (
            <View style={[styles.aide, { marginTop: 12 }]} accessibilityLabel="Indice">
              <Ionicons name="bulb-outline" size={16} color={palette.orange600} style={{ marginTop: 3 }} />
              <View style={{ flex: 1 }}>
                <Text style={[editorial.small, { color: palette.orange600 }]}>Indice</Text>
                <MathParagraphe texte={q.indice} taille={14.5} interligne={23} couleur={ink.body} />
              </View>
            </View>
          ) : null}
        </View>
      );
      return contexte ? (
        <View style={{ gap: 12 }}>
          <CarteContexte c={contexte} />
          {carte}
        </View>
      ) : (
        carte
      );
    }
    case 'aide': {
      const q = seance.questions.find((x) => x.id === e.id)!;
      return (
        <View style={styles.aide}>
          <Ionicons name="bulb-outline" size={16} color={palette.orange600} style={{ marginTop: 3 }} />
          <View style={{ flex: 1 }}>
            <MathParagraphe texte={q.aide ?? ''} taille={14.5} interligne={23} couleur={ink.body} />
          </View>
        </View>
      );
    }
    case 'reponse':
      return (
        <View style={[styles.reponse, e.verdict === 'a-reecrire' ? styles.reponseNeutre : null]}>
          <Text style={[editorial.small, { color: palette.sky800 }]}>Ta réponse</Text>
          {(e.affichage || e.valeur).split('\n').map((ligne, k) => (
            <MathParagraphe key={k} texte={affichageReponse(seance.questions.find((x) => x.id === e.id), ligne)} taille={15.5} interligne={24} couleur={ink.text} />
          ))}
        </View>
      );
    case 'ne-sait-pas':
      return (
        <View style={[styles.reponse, styles.reponseNeutre]}>
          <Text style={[editorial.small, { color: palette.sky800 }]}>Ta réponse</Text>
          <Text style={[editorial.body, { color: ink.text }]}>Je ne sais pas</Text>
        </View>
      );
    case 'retour':
      return (
        <View style={[styles.retour, e.ton === 'juste' ? styles.retourJuste : e.ton === 'faux' ? styles.retourFaux : null]}>
          {e.ton !== 'neutre' ? <Ionicons name={e.ton === 'juste' ? 'checkmark-circle' : 'close-circle'} size={18} color={e.ton === 'juste' ? SUCCES : palette.danger} style={{ marginTop: 3 }} /> : null}
          <View style={{ flex: 1 }}>
            {e.correction ? <Text style={[editorial.overline, styles.majuscules, { marginBottom: 4 }]}>Correction</Text> : null}
            <MathParagraphe texte={e.texte} taille={15} interligne={24} couleur={ink.text} />
          </View>
        </View>
      );
    case 'diagnostic':
      return (
        <View style={styles.diagnostic}>
          <Ionicons name="search-outline" size={15} color={ink.meta} style={{ marginTop: 2 }} />
          <MathTexteCourt t={e.texte} style={[editorial.meta, { flex: 1, fontFamily: fonts.serifItalic, fontSize: 15, lineHeight: 21, color: ink.body }]} />
        </View>
      );
  }
}

// ─── Commandes ─────────────────────────────────────────────────────────────────

function Bouton({ label, onPress, secondaire, desactive, icone }: { label: string; onPress: () => void; secondaire?: boolean; desactive?: boolean; icone?: keyof typeof Ionicons.glyphMap }) {
  return (
    <PressableScale onPress={desactive ? undefined : onPress} disabled={desactive} accessibilityRole="button" accessibilityLabel={label} style={[styles.bouton, secondaire ? styles.boutonSecondaire : null, desactive ? { opacity: 0.4 } : null]}>
      {icone ? <Ionicons name={icone} size={16} color={secondaire ? palette.sky800 : palette.white} /> : null}
      <Text style={[editorial.button, { textAlign: 'center', flexShrink: 1 }, secondaire ? { color: palette.sky800 } : null]}>{label}</Text>
    </PressableScale>
  );
}

function Commandes({ seance, etat, agir }: { seance: Seance; etat: EtatSeance; agir: (a: Omit<Action, 'at'> & { valeur?: string }) => void }) {
  const possibles = actionsPossibles(seance, etat);
  const m = etat.courant;
  if (m.kind === 'explication')
    return (
      <View style={styles.commandes}>
        <Bouton label="J’ai compris, continuer" icone="arrow-forward" onPress={() => agir({ t: 'continuer' })} />
        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
          <View style={{ flex: 1, minWidth: 140 }}>
            <Bouton label="Je n’ai pas compris" secondaire onPress={() => agir({ t: 'pas-compris' })} />
          </View>
          {possibles.includes('exemple') ? (
            <View style={{ flex: 1, minWidth: 140 }}>
              <Bouton label="Montre-moi un exemple" secondaire onPress={() => agir({ t: 'exemple' })} />
            </View>
          ) : null}
        </View>
      </View>
    );
  if (m.kind !== 'question') return null;
  if (m.repondu)
    return (
      <View style={styles.commandes}>
        <Bouton label="Continuer" icone="arrow-forward" onPress={() => agir({ t: 'continuer' })} />
      </View>
    );
  const q = seance.questions.find((x) => x.id === m.id)!;
  const repondre = (valeur: string) => agir({ t: 'repondre', valeur } as Omit<Action, 'at'>);
  return (
    <View style={styles.commandes} key={`${q.id}-${etat.fil.length}`}>
      <Saisie seance={seance} q={q} repondre={repondre} />
      <View style={styles.liens}>
        {possibles.includes('aide') ? (
          <PressableScale onPress={() => agir({ t: 'aide' })} accessibilityRole="button" style={styles.lienAide} hitSlop={6}>
            <Ionicons name="bulb-outline" size={15} color={palette.orange600} />
            <Text style={[editorial.link, { color: palette.orange600 }]}>Besoin d’un indice ?</Text>
          </PressableScale>
        ) : null}
        {possibles.includes('ne-sait-pas') ? (
          <PressableScale onPress={() => agir({ t: 'ne-sait-pas' })} accessibilityRole="button" accessibilityLabel="Je ne sais pas" style={styles.lienAide} hitSlop={6}>
            <Ionicons name="help-circle-outline" size={15} color={palette.sky800} />
            <Text style={[editorial.link, { color: palette.sky800 }]}>Je ne sais pas</Text>
          </PressableScale>
        ) : null}
      </View>
    </View>
  );
}

function Saisie({ seance, q, repondre }: { seance: Seance; q: Question; repondre: (v: string) => void }) {
  const f = q.format;
  if (f.kind === 'choix') {
    const ordre = choiceOrder(`${seance.id}/${q.id}`, f.choix.length);
    return (
      <View style={{ gap: 8 }}>
        {ordre.map((k, pos) => (
          <PressableScale key={k} onPress={() => repondre(String(k))} accessibilityRole="button" accessibilityLabel={`Proposition ${pos + 1} : ${aDire(f.choix[k])}`} style={styles.choix}>
            <MathParagraphe texte={f.choix[k]} taille={15.5} interligne={24} couleur={ink.text} />
          </PressableScale>
        ))}
      </View>
    );
  }
  if (f.kind === 'vrai-faux')
    return (
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <View style={{ flex: 1 }}>
          <Bouton label="Vrai" secondaire onPress={() => repondre('vrai')} />
        </View>
        <View style={{ flex: 1 }}>
          <Bouton label="Faux" secondaire onPress={() => repondre('faux')} />
        </View>
      </View>
    );
  if (f.kind === 'classement') return <Classement elements={f.elements} categories={f.categories} repondre={repondre} />;
  if (f.kind === 'ordre') return <Ordonner etapes={f.etapes} ordre={choiceOrder(`${seance.id}/${q.id}`, f.etapes.length)} repondre={repondre} />;
  if (f.kind === 'nombre') return <Clavier touches={TOUCHES_NOMBRE} invite={f.tolerance !== undefined ? 'Écris une valeur approchée' : 'Écris ta réponse'} repondre={repondre} />;
  if (f.kind === 'expression') return <Clavier touches={touchesExpression(f.variable ?? 'x')} invite="Écris l’expression" repondre={repondre} />;
  return <Clavier touches={TOUCHES} invite={f.forme ? 'Écris sous la forme a + bi' : 'Écris ta réponse'} repondre={repondre} />;
}

/**
 * Étapes à remettre dans l'ordre : on touche les étapes dans l'ordre voulu ; toucher une étape déjà placée la retire.
 * La saisie envoyée est la liste des indices (indices dans l'ordre juste).
 */
function Ordonner({ etapes, ordre, repondre }: { etapes: string[]; ordre: number[]; repondre: (v: string) => void }) {
  const [places, setPlaces] = useState<number[]>([]);
  const restantes = ordre.filter((k) => !places.includes(k));
  return (
    <View style={{ gap: 10 }}>
      <Text style={[editorial.small, { color: ink.meta }]}>Touche les étapes dans l’ordre. Touche une étape placée pour la retirer.</Text>
      {places.length ? (
        <View style={{ gap: 6 }}>
          {places.map((k, pos) => (
            <PressableScale key={k} onPress={() => setPlaces((p) => p.filter((x) => x !== k))} accessibilityRole="button" accessibilityLabel={`Étape ${pos + 1} : ${aDire(etapes[k])}. Toucher pour retirer.`} style={[styles.choix, styles.etapePlacee]}>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Text style={[editorial.small, { color: palette.sky800, marginTop: 3, width: 18 }]}>{pos + 1}.</Text>
                <View style={{ flex: 1 }}>
                  <MathParagraphe texte={etapes[k]} taille={15} interligne={23} couleur={ink.text} />
                </View>
              </View>
            </PressableScale>
          ))}
        </View>
      ) : null}
      {restantes.length ? (
        <View style={{ gap: 6 }}>
          {restantes.map((k) => (
            <PressableScale key={k} onPress={() => setPlaces((p) => [...p, k])} accessibilityRole="button" accessibilityLabel={`Placer : ${aDire(etapes[k])}`} style={styles.choix}>
              <MathParagraphe texte={etapes[k]} taille={15} interligne={23} couleur={ink.body} />
            </PressableScale>
          ))}
        </View>
      ) : null}
      <Bouton label="Valider" icone="checkmark" desactive={restantes.length > 0} onPress={() => repondre(JSON.stringify(places))} />
    </View>
  );
}

function Classement({ elements, categories, repondre }: { elements: string[]; categories: { id: string; label: string }[]; repondre: (v: string) => void }) {
  const [choix, setChoix] = useState<(string | null)[]>(() => elements.map(() => null));
  const complet = choix.every(Boolean);
  return (
    <View style={{ gap: 10 }}>
      {elements.map((el, k) => (
        <View key={k} style={styles.ligneClassement}>
          <View style={{ minWidth: 56 }}>
            <MathParagraphe texte={el} taille={16} interligne={24} couleur={ink.text} />
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, flex: 1 }}>
            {categories.map((c) => {
              const actif = choix[k] === c.id;
              return (
                <PressableScale key={c.id} onPress={() => setChoix((x) => x.map((v, i) => (i === k ? c.id : v)))} accessibilityRole="button" accessibilityState={{ selected: actif }} style={[styles.puce, actif ? styles.puceActive : null]}>
                  <Text style={[editorial.small, { color: actif ? palette.white : ink.body }]}>{c.label}</Text>
                </PressableScale>
              );
            })}
          </View>
        </View>
      ))}
      <Bouton label="Valider" icone="checkmark" desactive={!complet} onPress={() => repondre(JSON.stringify(choix))} />
    </View>
  );
}

type Touche = { t: string; v: string };

const TOUCHES: Touche[][] = [
  [{ t: '7', v: '7' }, { t: '8', v: '8' }, { t: '9', v: '9' }, { t: '+', v: '+' }, { t: '(', v: '(' }],
  [{ t: '4', v: '4' }, { t: '5', v: '5' }, { t: '6', v: '6' }, { t: '−', v: '−' }, { t: ')', v: ')' }],
  [{ t: '1', v: '1' }, { t: '2', v: '2' }, { t: '3', v: '3' }, { t: '×', v: '×' }, { t: 'xⁿ', v: '^' }],
  [{ t: 'i', v: 'i' }, { t: '0', v: '0' }, { t: ',', v: ',' }, { t: '/', v: '/' }, { t: '⌫', v: 'effacer' }],
];

/** Nombre réel : le même clavier, sans la touche i. */
const TOUCHES_NOMBRE: Touche[][] = [
  [{ t: '7', v: '7' }, { t: '8', v: '8' }, { t: '9', v: '9' }, { t: '+', v: '+' }, { t: '(', v: '(' }],
  [{ t: '4', v: '4' }, { t: '5', v: '5' }, { t: '6', v: '6' }, { t: '−', v: '−' }, { t: ')', v: ')' }],
  [{ t: '1', v: '1' }, { t: '2', v: '2' }, { t: '3', v: '3' }, { t: '×', v: '×' }, { t: 'xⁿ', v: '^' }],
  [{ t: '0', v: '0' }, { t: ',', v: ',' }, { t: '/', v: '/' }, { t: '⌫', v: 'effacer' }],
];

/** Expression d'une variable : chiffres, opérations, la variable, e, π et les fonctions usuelles. */
function touchesExpression(variable: string): Touche[][] {
  return [
    [{ t: variable, v: variable }, { t: '7', v: '7' }, { t: '8', v: '8' }, { t: '9', v: '9' }, { t: '+', v: '+' }, { t: '(', v: '(' }],
    [{ t: 'e', v: 'e' }, { t: '4', v: '4' }, { t: '5', v: '5' }, { t: '6', v: '6' }, { t: '−', v: '−' }, { t: ')', v: ')' }],
    [{ t: 'ln', v: 'ln(' }, { t: '1', v: '1' }, { t: '2', v: '2' }, { t: '3', v: '3' }, { t: '×', v: '×' }, { t: 'xⁿ', v: '^' }],
    [{ t: '√', v: '√(' }, { t: '0', v: '0' }, { t: ',', v: ',' }, { t: '/', v: '/' }, { t: 'π', v: 'π' }, { t: '⌫', v: 'effacer' }],
    [{ t: 'sin', v: 'sin(' }, { t: 'cos', v: 'cos(' }, { t: 'tan', v: 'tan(' }, { t: 'exp', v: 'exp(' }],
  ];
}

const LIBELLE_TOUCHE: Record<string, string> = { effacer: 'Effacer', '^': 'Puissance', 'ln(': 'logarithme népérien', '√(': 'racine carrée', 'π': 'pi', 'exp(': 'exponentielle' };

/** Écriture d'une saisie pour l'affichage (« 2−3i », « i^4 » → « i⁴ », « e^x » → « eˣ », « (−1)^n » → « (−1)ⁿ »). */
function afficherSaisie(s: string): string {
  const exp: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '−': '⁻', x: 'ˣ', n: 'ⁿ' };
  return s.replace(/\^([−-]?\d+|[−-]?[xn](?![a-zA-Z(]))/g, (_, d: string) => [...d].map((c) => exp[c] ?? c).join(''));
}

function Clavier({ touches, invite, repondre }: { touches: Touche[][]; invite: string; repondre: (v: string) => void }) {
  const [saisie, setSaisie] = useState('');
  const appuyer = (v: string) => setSaisie((s) => (v === 'effacer' ? s.slice(0, -1) : s.length >= 60 ? s : s + v));
  return (
    <View style={{ gap: 10 }}>
      <View style={styles.affichage} accessibilityLabel={`Ta saisie : ${saisie || 'vide'}`}>
        <Text style={[styles.affichageTexte, !saisie ? { color: ink.faint } : null]}>{saisie ? afficherSaisie(saisie) : invite}</Text>
      </View>
      <View style={{ gap: 6 }}>
        {touches.map((ligne, k) => (
          <View key={k} style={{ flexDirection: 'row', gap: 6 }}>
            {ligne.map((t) => (
              <View key={t.t} style={styles.toucheCase}>
                <PressableScale onPress={() => appuyer(t.v)} accessibilityRole="button" accessibilityLabel={LIBELLE_TOUCHE[t.v] ?? t.t} style={[styles.touche, t.v === 'i' ? styles.toucheI : null]}>
                  <Text style={[styles.toucheTexte, t.v === 'i' ? { fontFamily: 'Inter_400Regular_Italic', color: palette.sky800 } : null]}>{t.t}</Text>
                </PressableScale>
              </View>
            ))}
          </View>
        ))}
      </View>
      <Bouton label="Valider" icone="checkmark" desactive={!saisie.trim()} onPress={() => repondre(saisie)} />
    </View>
  );
}

// ─── Bilan ─────────────────────────────────────────────────────────────────────

const ETAT_NIVEAU = { to_assess: 'à évaluer', in_progress: 'en cours', acquired: 'acquis' } as const;

const ETAT_DIFFICULTE: Record<EtatDifficulte, string> = {
  persistante: 'Persiste aujourd’hui',
  'en-cours-de-resolution': 'En cours de résolution — à revérifier un autre jour',
  'a-reevaluer': 'À réévaluer lors d’une prochaine séance',
};

const CONCLUSION_LABEL: Record<BilanDeLaSeance['causesInconnues'][number]['conclusion'], string> = {
  'non-reconnue': 'Erreur non reconnue : cause inconnue',
  'non-verifiee': 'Piste non vérifiée : cause inconnue',
  ecartee: 'Pistes écartées après vérification : cause inconnue',
  indeterminee: 'Vérifications sans conclusion : cause inconnue',
  travaillee: '',
};

const ACCOMPAGNEMENT_LABEL = { propose: 'démarche guidée proposée', reussi: 'démarche guidée, puis nouveau cas réussi', echoue: 'démarche guidée, nouveau cas pas encore réussi' } as const;

const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;

function Ligne({ n, texte, couleur }: { n: number; texte: string; couleur: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: 10, alignItems: 'baseline' }}>
      <Text style={[styles.titreCarte, { color: couleur, minWidth: 26, textAlign: 'right' }]}>{n}</Text>
      <Text style={[editorial.body, { flex: 1 }]}>{texte}</Text>
    </View>
  );
}

function Bilan({ seance, etat }: { seance: Seance; etat: EtatSeance }) {
  const activities = useActivities();
  const objectif = useMemo(() => objectifDeLaSeance(seance), [seance]);
  const progres = objectif ? evaluateObjective(objectif, seance.subjectId, activities) : null;
  const b = bilanDeLaSeance(seance, etat);
  const redemandees = b.redemandees.reduce((n, r) => n + r.fois, 0);
  const enonce = (id: string) => seance.questions.find((q) => q.id === id)?.enonce ?? id;
  return (
    <View style={[styles.prof, { marginTop: 16 }]}>
      <Text style={[editorial.overline, styles.majuscules]}>Bilan de la séance</Text>
      <Text style={[styles.titreCarte, { marginTop: 4 }]}>
        {pluriel(b.autonomes.length, 'réponse juste', 'réponses justes')} sans aide, sur {b.total}
      </Text>
      <View style={{ gap: 6, marginTop: 12 }}>
        <Ligne n={b.autonomes.length} couleur={SUCCES} texte="justes du premier coup, sans indice" />
        <Ligne n={b.apresIndice.length} couleur={palette.orange600} texte="justes après un indice (ou après « Je ne sais pas » et mon aide) : pas encore seul" />
        <Ligne n={b.corrigees.length} couleur={palette.sky800} texte="fausses au premier essai, puis réussies sur un nouveau cas" />
        <Ligne n={b.fausses.length} couleur={palette.danger} texte="fausses, pas encore réussies ensuite" />
        {redemandees ? <Ligne n={redemandees} couleur={ink.meta} texte="écritures illisibles ou pas terminées, redemandées (jamais comptées)" /> : null}
        {b.neSaitPas.length ? <Ligne n={b.neSaitPas.length} couleur={ink.meta} texte="« Je ne sais pas » (ni réussite, ni erreur)" /> : null}
      </View>

      {b.difficultes.length ? (
        <View style={{ gap: 8, marginTop: 16 }}>
          <Text style={editorial.rowTitle}>Difficultés repérées</Text>
          {b.difficultes.map((d) => (
            <View key={d.hypothese}>
              <Text style={[editorial.small, { color: palette.orange600 }]}>
                {d.statut === 'possible' && !d.verifiee ? 'Hypothèse possible, pas encore vérifiée' : STATUT_LABEL[d.statut]} · {ETAT_DIFFICULTE[d.etat]}
              </Text>
              <MathTexteCourt t={`${d.libelle.charAt(0).toUpperCase() + d.libelle.slice(1)}.`} style={editorial.body} />
            </View>
          ))}
        </View>
      ) : null}

      {b.causesInconnues.length ? (
        <View style={{ gap: 8, marginTop: 16 }}>
          <Text style={editorial.rowTitle}>Erreurs dont la cause reste inconnue</Text>
          {b.causesInconnues.map((c, k) => (
            <View key={`${c.questionId}-${k}`}>
              <Text style={[editorial.small, { color: ink.meta }]}>
                {CONCLUSION_LABEL[c.conclusion]}
                {c.accompagnement ? ` · ${ACCOMPAGNEMENT_LABEL[c.accompagnement]}` : ''}
              </Text>
              <MathParagraphe texte={enonce(c.questionId)} taille={15} interligne={23} couleur={ink.body} />
            </View>
          ))}
        </View>
      ) : null}

      {!b.difficultes.length && !b.causesInconnues.length ? <Text style={[editorial.body, { marginTop: 12 }]}>Aucune difficulté repérée aujourd’hui.</Text> : null}

      {progres ? (
        <View style={{ gap: 6, marginTop: 16 }}>
          <Text style={editorial.rowTitle}>{objectif!.label}</Text>
          {progres.dimensions.map((d) => (
            <Text key={d.id} style={editorial.body}>
              {DIMENSION_LABEL[d.id]} : {ETAT_NIVEAU[d.status]}
              {d.status !== 'acquired' && d.missing.length ? ` — il manque ${d.missing.join(', ')}` : ''}
            </Text>
          ))}
          <Text style={[editorial.meta, { marginTop: 4 }]}>Une seule séance ne suffit jamais pour dire qu’une notion est maîtrisée : il faudra la réussir à nouveau, sans aide, dans d’autres situations et un autre jour.</Text>
          {seance.limite ? <Text style={[editorial.meta, { marginTop: 4 }]}>{seance.limite}</Text> : null}
        </View>
      ) : null}
      <View style={{ marginTop: 16 }}>
        <Bouton label="Revenir au chapitre" onPress={() => (router.canGoBack() ? router.back() : router.replace('/apprendre'))} />
      </View>
    </View>
  );
}

const SUCCES = '#2C7A52';

const styles = StyleSheet.create({
  objectif: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  objectifNumero: { width: 24, height: 24, borderRadius: 12, backgroundColor: palette.sky600, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  conseil: { marginTop: 18, padding: 12, borderRadius: 12, backgroundColor: 'rgba(14,116,144,0.07)', borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(14,116,144,0.25)' },
  page: { flex: 1, backgroundColor: ink.paper },
  quitter: { flexDirection: 'row', alignItems: 'center', gap: 2, alignSelf: 'flex-start' },
  provisoire: { flexDirection: 'row', gap: 6, alignItems: 'flex-start', marginTop: 12, backgroundColor: palette.orange50, borderRadius: 10, padding: 10 },
  barre: { height: 6, borderRadius: 3, backgroundColor: palette.beige200, overflow: 'hidden' },
  barreValeur: { height: 6, borderRadius: 3, backgroundColor: palette.sky500 },
  titreCarte: { fontFamily: fonts.serif, fontSize: 20, lineHeight: 25, color: ink.text, marginTop: 4 },
  prof: { backgroundColor: palette.white, borderRadius: 16, padding: 16, borderWidth: StyleSheet.hairlineWidth, borderColor: ink.rule },
  exemple: { backgroundColor: palette.sky50, borderRadius: 14, padding: 14 },
  question: { backgroundColor: palette.white, borderRadius: 16, padding: 16, borderLeftWidth: 3, borderLeftColor: palette.sky500 },
  aide: { flexDirection: 'row', gap: 8, backgroundColor: palette.orange50, borderRadius: 12, padding: 12 },
  reponse: { alignSelf: 'flex-end', maxWidth: '85%', backgroundColor: palette.sky100, borderRadius: 14, borderBottomRightRadius: 4, paddingHorizontal: 14, paddingVertical: 8 },
  reponseNeutre: { backgroundColor: palette.beige100 },
  retour: { flexDirection: 'row', gap: 8, paddingHorizontal: 4 },
  retourJuste: { backgroundColor: '#E6F4EC', borderRadius: 12, padding: 12 },
  retourFaux: { backgroundColor: '#FCEBEC', borderRadius: 12, padding: 12 },
  diagnostic: { flexDirection: 'row', gap: 8, paddingHorizontal: 6 },
  commandes: { gap: 10, marginTop: 18 },
  bouton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, minHeight: 48, borderRadius: 24, paddingHorizontal: 16, backgroundColor: ink.text },
  boutonSecondaire: { backgroundColor: palette.white, borderWidth: 1, borderColor: palette.sky200 },
  liens: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: 24, rowGap: 4 },
  lienAide: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'center', paddingVertical: 4 },
  choix: { backgroundColor: palette.white, borderRadius: 14, borderWidth: 1, borderColor: palette.sky200, paddingHorizontal: 14, paddingVertical: 12, minHeight: 48, justifyContent: 'center' },
  ligneClassement: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: palette.white, borderRadius: 12, padding: 10 },
  puce: { borderRadius: 14, borderWidth: 1, borderColor: palette.sky200, paddingHorizontal: 10, paddingVertical: 7, minHeight: 32, justifyContent: 'center' },
  puceActive: { backgroundColor: palette.sky600, borderColor: palette.sky600 },
  affichage: { backgroundColor: palette.white, borderRadius: 12, borderWidth: 1, borderColor: palette.sky200, minHeight: 52, paddingHorizontal: 14, justifyContent: 'center' },
  affichageTexte: { fontFamily: fonts.sans, fontSize: 20, lineHeight: 28, color: ink.text },
  toucheCase: { flex: 1 },
  contexte: { backgroundColor: palette.white, borderRadius: 14, borderWidth: 1, borderColor: palette.sky200, padding: 14 },
  etapePlacee: { borderColor: palette.sky600, backgroundColor: palette.sky50 },
  touche: { width: '100%', height: 46, borderRadius: 10, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center', borderWidth: StyleSheet.hairlineWidth, borderColor: ink.rule },
  majuscules: { textTransform: 'uppercase' },
  toucheI: { backgroundColor: palette.sky50 },
  toucheTexte: { fontFamily: fonts.sansMedium, fontSize: 19, color: ink.text },
});
