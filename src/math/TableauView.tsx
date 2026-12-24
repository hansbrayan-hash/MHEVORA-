import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { fonts, ink, palette } from '@/theme';
import { lireCellule, type Tableau } from './tableau';

/**
 * Affichage d'un tableau déclaratif (src/math/tableau.ts). Défile horizontalement s'il est plus large que l'écran
 * (360 px). La première colonne sert de repère de ligne (étape, signe de…), en gras.
 */

/** Largeur d'une colonne d'après son plus long texte : une flèche ou un signe n'a pas besoin de 64 px. */
function largeurs(t: Tableau): number[] {
  return t.entetes.map((h, j) => {
    const n = Math.max(h.length, ...t.lignes.map((l) => lireCellule(l[j] ?? '').texte.length));
    return Math.max(j === 0 ? 46 : 26, Math.min(120, Math.round(n * 6.2 + 10)));
  });
}

export function TableauView({ tableau, teinte = palette.sky800 }: { tableau: Tableau; teinte?: string }) {
  const n = tableau.entetes.length;
  const L = largeurs(tableau);
  const [dispo, setDispo] = useState(0);
  // Si le tableau tient dans l'écran, ses colonnes s'élargissent en proportion pour le remplir ; sinon il défile.
  const somme = L.reduce((a, b) => a + b, 0) + 2;
  const k = dispo > somme ? (dispo - 2) / (somme - 2) : 1;
  const largeur = (j: number) => Math.floor(L[j] * k);
  return (
    <View accessible accessibilityLabel={description(tableau)} onLayout={(e) => setDispo(e.nativeEvent.layout.width)}>
      <ScrollView horizontal showsHorizontalScrollIndicator={k === 1}>
        <View style={{ borderWidth: 1, borderColor: palette.sky200, borderRadius: 10, overflow: 'hidden' }}>
          <View style={{ flexDirection: 'row', backgroundColor: teinte }}>
            {tableau.entetes.map((h, j) => (
              <View key={j} style={{ width: largeur(j), paddingVertical: 8, paddingHorizontal: 2, borderLeftWidth: j ? 1 : 0, borderLeftColor: 'rgba(255,255,255,0.25)' }}>
                <Text style={{ fontFamily: fonts.sansBold, fontSize: 13, color: palette.white, textAlign: 'center' }}>{h}</Text>
              </View>
            ))}
          </View>
          {tableau.lignes.map((l, i) => (
            <View key={i} style={{ flexDirection: 'row', backgroundColor: i % 2 ? palette.white : '#F5F9FC', borderTopWidth: 1, borderTopColor: palette.sky200 }}>
              {Array.from({ length: n }, (_, j) => {
                const c = lireCellule(l[j] ?? '');
                const fond = c.ton === 'fort' ? '#DDEFFB' : c.ton === 'aTrouver' ? '#FFF1E6' : undefined;
                return (
                  <View key={j} style={{ width: largeur(j), paddingVertical: 8, paddingHorizontal: 2, backgroundColor: fond, borderLeftWidth: j ? 1 : 0, borderLeftColor: palette.sky200, justifyContent: 'center' }}>
                    <Text
                      style={{
                        fontFamily: c.ton !== 'normal' || j === 0 ? fonts.sansBold : fonts.sans,
                        fontSize: 13.5,
                        color: c.ton === 'aTrouver' ? palette.orange600 : c.ton === 'fort' ? palette.sky800 : ink.text,
                        textAlign: 'center',
                      }}
                    >
                      {c.texte}
                    </Text>
                  </View>
                );
              })}
            </View>
          ))}
        </View>
      </ScrollView>
      {tableau.legende ? <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: ink.meta, marginTop: 6 }}>{tableau.legende}</Text> : null}
    </View>
  );
}

/** Tableau lu ligne par ligne (lecteurs d'écran). */
export function description(t: Tableau): string {
  return [
    `Tableau : ${t.entetes.join(', ')}.`,
    ...t.lignes.map((l) => l.map((c, j) => `${t.entetes[j]} ${lireCellule(c).texte || 'vide'}`).join(', ') + '.'),
  ].join(' ');
}
