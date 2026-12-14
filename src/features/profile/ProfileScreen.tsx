import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EText } from '@/components/editorial';
import { PressableScale } from '@/components/ui';
import { EditorialScroll, Pad, PAD } from '@/features/progress/blocks';
import { Reveal } from '@/motion';
import { CORRECTABLE_FIELDS, useCorrectionRequests, type CorrectableField } from '@/services/accountService';
import { useStudentProfile } from '@/services/studentProfile';
import { editorial, ink, palette } from '@/theme';
import { CorrectionSheet } from './CorrectionSheet';

/**
 * Profil : l'identité scolaire de l'élève, et rien d'autre.
 * Les statistiques, la régularité et l'historique sont dans Progression ; les préférences et la sauvegarde
 * dans « Réglages » (écran /reglages). Les informations ne se modifient pas ici : une erreur se signale
 * par une demande de correction vérifiée par l'administration (fonctionnement inchangé).
 */
export function ProfileScreen() {
  const profile = useStudentProfile();
  const { student } = profile;
  const insets = useSafeAreaInsets();
  const requests = useCorrectionRequests();
  const [sheet, setSheet] = useState<{ open: boolean; field?: CorrectableField }>({ open: false });

  const rows: { field: CorrectableField; value: string }[] = [
    { field: 'lastName', value: student.lastName },
    { field: 'firstName', value: student.firstName },
    { field: 'classLevel', value: student.classLevel },
    { field: 'series', value: student.series === 'TI' ? 'TI/E' : `Série ${student.series}` },
    { field: 'school', value: student.school },
  ];

  return (
    <EditorialScroll>
      <LinearGradient colors={[palette.sky50, ink.paper]} style={{ paddingTop: insets.top + 18, paddingBottom: 8 }}>
        <Pad style={styles.top}>
          <EText variant="overline">Profil</EText>
          <PressableScale onPress={() => router.push('/reglages')} accessibilityLabel="Réglages" hitSlop={10} style={styles.gear}>
            <Ionicons name="settings-outline" size={20} color={ink.body} />
          </PressableScale>
        </Pad>
        <Reveal index={0}>
          <View style={styles.identity}>
            <View style={styles.avatar} accessibilityLabel={`Avatar de ${student.firstName} ${student.lastName}`}>
              <Text style={styles.initials}>{student.firstName.charAt(0)}{student.lastName.charAt(0)}</Text>
            </View>
            <Text style={[editorial.display, { textAlign: 'center', marginTop: 18 }]} accessibilityRole="header">{student.firstName} {student.lastName}</Text>
            <EText variant="lead" style={{ textAlign: 'center', marginTop: 6 }}>{profile.classLabel}</EText>
          </View>
        </Reveal>
      </LinearGradient>

      <Pad style={{ marginTop: 30 }}>
        <Reveal index={1}>
          {rows.map((r, i) => (
            <View key={r.field} style={[styles.row, i === rows.length - 1 && { borderBottomWidth: 0 }]}>
              <EText variant="meta" style={styles.label}>{CORRECTABLE_FIELDS[r.field]}</EText>
              <EText variant="rowTitle" style={{ flex: 1, textAlign: 'right' }}>{r.value}</EText>
            </View>
          ))}
        </Reveal>

        {profile.isDemo ? (
          <View style={styles.demo}>
            <Ionicons name="flask-outline" size={15} color={palette.orange600} style={{ marginTop: 2 }} />
            <EText variant="meta" style={{ flex: 1 }}>Compte de démonstration : ce nom et cet établissement sont fictifs. Ton travail, lui, est réel et enregistré sur ce téléphone.</EText>
          </View>
        ) : null}

        <PressableScale onPress={() => setSheet({ open: true })} accessibilityLabel="Signaler une erreur dans ces informations" style={styles.link} hitSlop={6}>
          <EText variant="link">Signaler une erreur dans ces informations</EText>
        </PressableScale>
        {requests.slice(0, 3).map((r) => (
          <EText key={r.id} variant="small" style={{ marginTop: 6 }}>
            {CORRECTABLE_FIELDS[r.field]} → {r.requestedValue} · {r.delivery === 'sent' ? 'en attente de validation' : 'envoi en attente'}
          </EText>
        ))}
      </Pad>

      <CorrectionSheet visible={sheet.open} onClose={() => setSheet({ open: false })} student={student} initialField={sheet.field} />
    </EditorialScroll>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  gear: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.white, borderWidth: 1, borderColor: palette.beige200 },
  identity: { alignItems: 'center', paddingHorizontal: PAD, marginTop: 18 },
  avatar: { width: 104, height: 104, borderRadius: 52, backgroundColor: palette.sky100, alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: palette.white },
  initials: { fontFamily: 'Fraunces_500Medium', fontSize: 38, lineHeight: 44, color: palette.sky800 },
  row: { flexDirection: 'row', alignItems: 'baseline', gap: 16, paddingVertical: 17, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(19,36,58,0.14)' },
  label: { width: 110 },
  demo: { flexDirection: 'row', gap: 8, marginTop: 22, padding: 14, borderRadius: 14, backgroundColor: palette.orange50 },
  link: { alignSelf: 'flex-start', marginTop: 20, paddingVertical: 4 },
});
