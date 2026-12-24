import { ScrollView, Text, View } from 'react-native';
import { fonts, ink, palette } from '@/theme';
import { lireCellule, type Tableau } from './tableau';

/**
 * Affichage d'un tableau déclaratif (src/math/tableau.ts). Défile horizontalement s'il est plus large que l'écran
 * (360 px). La première colonne sert de repère de ligne (étape, signe de…), en gras.
 */

const LARGEUR_MIN = 64;

export function TableauView({ tableau, teinte = palette.sky800 }: { tableau: Tableau; teinte?: string }) {
  const n = tableau.entetes.length;
  const largeur = (j: number) => (j === 0 ? Math.max(LARGEUR_MIN, 76) : LARGEUR_MIN);
  return (
    <View accessible accessibilityLabel={description(tableau)}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        <View style={{ borderWidth: 1, borderColor: palette.sky200, borderRadius: 10, overflow: 'hidden', flexGrow: 1 }}>
          <View style={{ flexDirection: 'row', backgroundColor: teinte }}>
            {tableau.entetes.map((h, j) => (
              <View key={j} style={{ minWidth: largeur(j), flexGrow: 1, flexBasis: 0, paddingVertical: 8, paddingHorizontal: 6, borderLeftWidth: j ? 1 : 0, borderLeftColor: 'rgba(255,255,255,0.25)' }}>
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
                  <View key={j} style={{ minWidth: largeur(j), flexGrow: 1, flexBasis: 0, paddingVertical: 8, paddingHorizontal: 6, backgroundColor: fond, borderLeftWidth: j ? 1 : 0, borderLeftColor: palette.sky200, justifyContent: 'center' }}>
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
