import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { AppText, Button, Chip, PressableScale, Sheet } from '@/components/ui';
import { haptic, useReduceMotion } from '@/motion';
import { CORRECTABLE_FIELDS, submitCorrection, validateCorrection, type CorrectableField, type CorrectionRequest } from '@/services/accountService';
import { colors, palette, radius, spacing } from '@/theme';
import type { Student } from '@/types/education';

/** Demande de correction d'une information scolaire ou d'identité, traitée par l'administration. */
export function CorrectionSheet({ visible, onClose, student, initialField }: { visible: boolean; onClose: () => void; student: Student; initialField?: CorrectableField }) {
  const [field, setField] = useState<CorrectableField>(initialField ?? 'lastName');
  const [value, setValue] = useState('');
  const [reason, setReason] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<CorrectionRequest | null>(null);
  const reduced = useReduceMotion();

  const close = () => {
    onClose();
    setTimeout(() => {
      setDone(null);
      setValue('');
      setReason('');
      setErrors([]);
    }, 300);
  };

  const send = async () => {
    const errs = validateCorrection({ field, requestedValue: value, reason }, student);
    setErrors(errs);
    if (errs.length) {
      haptic.warning();
      return;
    }
    setBusy(true);
    try {
      const r = await submitCorrection({ field, requestedValue: value, reason }, student);
      haptic.success();
      setDone(r);
    } catch (e) {
      setErrors([(e as Error).message]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Sheet visible={visible} onClose={close} title={done ? 'Demande enregistrée' : 'Demander une correction'}>
      {done ? (
        <View style={{ alignItems: 'center', gap: spacing.md, paddingVertical: spacing.lg }}>
          <Animated.View entering={reduced ? undefined : ZoomIn.springify().damping(14)} style={styles.success}>
            <Ionicons name="checkmark" size={36} color={colors.success} />
          </Animated.View>
          <AppText align="center">
            Ta demande « {CORRECTABLE_FIELDS[done.field]} → {done.requestedValue} » sera vérifiée par l’administration MHÉVORA.
          </AppText>
          <AppText variant="caption" color="textSecondary" align="center">
            {done.delivery === 'sent' ? 'Elle a bien été transmise.' : 'Pas de connexion au serveur pour le moment : elle est gardée sur ton téléphone et sera envoyée automatiquement.'}
          </AppText>
          <Button label="Fermer" variant="secondary" onPress={close} />
        </View>
      ) : (
        <View style={{ gap: spacing.lg }}>
          <AppText variant="caption" color="textSecondary">Tes informations scolaires et d’identité sont vérifiées : seule l’administration peut les modifier, après contrôle.</AppText>
          <View style={{ gap: spacing.sm }}>
            <AppText variant="caption" style={styles.label}>Information à corriger</AppText>
            <View style={styles.chips}>
              {(Object.keys(CORRECTABLE_FIELDS) as CorrectableField[]).map((f) => (
                <PressableScale key={f} onPress={() => setField(f)} accessibilityState={{ selected: f === field }}>
                  <Chip label={CORRECTABLE_FIELDS[f]} color={f === field ? palette.white : colors.primaryDark} background={f === field ? colors.primary : colors.primarySoft} />
                </PressableScale>
              ))}
            </View>
            <AppText variant="caption" color="textSecondary">Valeur actuelle : {String(student[field])}</AppText>
          </View>
          <View style={{ gap: spacing.sm }}>
            <AppText variant="caption" style={styles.label}>Valeur correcte</AppText>
            <TextInput value={value} onChangeText={setValue} placeholder="Saisis la bonne valeur" placeholderTextColor={colors.textMuted} style={styles.input} maxLength={120} />
          </View>
          <View style={{ gap: spacing.sm }}>
            <AppText variant="caption" style={styles.label}>Pourquoi ?</AppText>
            <TextInput value={reason} onChangeText={setReason} placeholder="Ex. : erreur lors de l’inscription, changement de série…" placeholderTextColor={colors.textMuted} style={[styles.input, { minHeight: 80, textAlignVertical: 'top' }]} multiline maxLength={500} />
          </View>
          {errors.length ? (
            <View style={styles.errors}>
              {errors.map((e) => (
                <AppText key={e} variant="caption" tint={colors.danger}>• {e}</AppText>
              ))}
            </View>
          ) : null}
          <Button label={busy ? 'Envoi…' : 'Envoyer la demande'} icon="send" onPress={busy ? undefined : send} />
        </View>
      )}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  label: { fontWeight: '700', color: colors.text },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, paddingHorizontal: spacing.md, paddingVertical: spacing.md, fontSize: 15, color: colors.text, backgroundColor: palette.beige50 },
  errors: { backgroundColor: palette.orange50, borderRadius: radius.md, padding: spacing.md, gap: 2 },
  success: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.successSoft, alignItems: 'center', justifyContent: 'center' },
});
