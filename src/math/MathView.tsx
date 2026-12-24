import { useMemo, useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View, type LayoutChangeEvent, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import Svg, { G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { mettreEnPage, type Rendu } from './layout';
import { analyser } from './parse';
import { enParole } from './parole';
import { protegerDollars, rendreDollars } from './dollar';

/**
 * Affiche une expression mathématique (notation MHÉVORA, voir parse.ts) en SVG.
 *
 * - Mode bloc (par défaut) : formule centrée ; si elle dépasse la largeur disponible, elle est coupée avant un « = »
 *   ou un « + », puis réduite (au plus à 70 %), et en dernier recours défile horizontalement.
 * - Mode en ligne (`bloc={false}`) : formule au fil du texte (voir MathParagraphe).
 *
 * Polices nécessaires : Inter_400Regular, Inter_400Regular_Italic et NotoSansMath (voir POLICES_MATH).
 */

export const POLICES_MATH = {
  Inter_400Regular_Italic: require('@expo-google-fonts/inter/400Regular_Italic/Inter_400Regular_Italic.ttf'),
  NotoSansMath: require('../../assets/fonts/NotoSansMath-Subset.ttf'),
};

const ROUGE = '#C2410C';

export interface MathViewProps {
  /** Expression en notation MHÉVORA. */
  tex: string;
  /** Taille du texte en pixels (18 par défaut en bloc, 16 en ligne). */
  taille?: number;
  bloc?: boolean;
  couleur?: string;
  /** Largeur imposée ; sinon, mesurée (bloc) ou illimitée (en ligne). */
  largeurMax?: number;
  style?: StyleProp<ViewStyle>;
  /** Texte lu par le lecteur d'écran ; sinon, généré à partir de l'expression. */
  accessibilityLabel?: string;
}

/** Dessin SVG d'un rendu déjà calculé (utilisable seul, par exemple dans une figure). */
export function DessinMath({ rendu, couleur, marge }: { rendu: Rendu; couleur: string; marge: number }) {
  return (
    <Svg width={rendu.largeur + 2 * marge} height={rendu.hauteur + 2 * marge}>
      <G transform={`translate(${marge} ${marge})`}>
        {rendu.commandes.map((c, i) => {
          if (c.t === 'glyphe')
            return (
              <SvgText key={i} x={c.x} y={c.y} fontFamily={c.police} fontSize={c.taille} fill={c.erreur ? ROUGE : couleur}>
                {c.texte}
              </SvgText>
            );
          if (c.t === 'rect') return <Rect key={i} x={c.x} y={c.y} width={c.w} height={c.h} fill={couleur} />;
          return (
            <Path
              key={i}
              d={c.d}
              transform={`translate(${c.x} ${c.y})`}
              fill={c.plein ? couleur : 'none'}
              stroke={c.plein ? 'none' : couleur}
              strokeWidth={c.epaisseur}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}
      </G>
    </Svg>
  );
}

export function MathView({ tex, taille, bloc = true, couleur = '#1F2430', largeurMax, style, accessibilityLabel }: MathViewProps) {
  const t = taille ?? (bloc ? 18 : 16);
  const [mesure, setMesure] = useState<number | null>(null);
  const largeur = largeurMax ?? (bloc ? mesure : null);
  const marge = Math.ceil(t * 0.12);
  const rendu = useMemo(
    () => (bloc && largeur === null ? null : mettreEnPage(tex, { taille: t, bloc, largeurMax: largeur === null ? undefined : largeur - 2 * marge })),
    [tex, t, bloc, largeur, marge],
  );
  const parole = useMemo(() => accessibilityLabel ?? enParole(analyser(tex).arbre), [tex, accessibilityLabel]);
  const surMesure = (e: LayoutChangeEvent) => {
    const w = Math.floor(e.nativeEvent.layout.width);
    if (w > 0 && w !== mesure) setMesure(w);
  };
  let contenu: ReactNode = null;
  if (rendu) {
    const dessin = <DessinMath rendu={rendu} couleur={couleur} marge={marge} />;
    contenu = rendu.debordement ? (
      <ScrollView horizontal showsHorizontalScrollIndicator style={{ alignSelf: 'stretch' }} contentContainerStyle={{ paddingRight: marge }}>
        {dessin}
      </ScrollView>
    ) : (
      dessin
    );
  }
  return (
    <View
      style={[bloc ? styles.bloc : null, style]}
      onLayout={bloc && largeurMax === undefined ? surMesure : undefined}
      accessible
      accessibilityRole="text"
      accessibilityLabel={parole}
    >
      {contenu}
    </View>
  );
}

/** Métriques d'Inter pour aligner une formule en ligne sur la ligne de base du texte (hhea : 0,969 / 0,242 em). */
const INTER_ASC = 0.969;
const INTER_DESC = 0.242;

/**
 * Paragraphe mêlant texte et formules en ligne, écrites entre « $ … $ ».
 * Prototype : chaque mot est une boîte, les formules sont alignées sur la ligne de base du texte.
 */
export function MathParagraphe({ texte, taille = 16, interligne = 26, couleur = '#3A4150', police = 'Inter_400Regular' }: { texte: string; taille?: number; interligne?: number; couleur?: string; police?: string }) {
  const morceaux = useMemo(() => protegerDollars(texte).split(/(\$[^$]+\$)/g).filter(Boolean), [texte]);
  // Distance entre le bas d'une ligne de texte et sa ligne de base.
  const baseTexte = (interligne - (INTER_ASC + INTER_DESC) * taille) / 2 + INTER_DESC * taille;
  const espaceMot = taille * 0.28;
  // Jetons : mots, espaces et formules ; un élément n'est suivi d'une espace que si le texte source en contient une
  // (« $M$. » : pas d'espace avant le point).
  const jetons = morceaux.flatMap((m) => (m.startsWith('$') ? [m] : m.split(/(\s+)/).filter(Boolean)));
  // Ce qui est collé dans le texte reste sur une même ligne (« $f(a)$. », « ($x$) ») ; et, typographie française,
  // « ? », « : », « ; », « ! » et « » » ne commencent jamais une ligne, « « » n'en finit jamais une.
  const groupes: ReactNode[][] = [];
  let collerAuSuivant = false;
  const marge = Math.ceil(taille * 0.12);
  const rendus = jetons.map((j) => (j.startsWith('$') ? mettreEnPage(j.slice(1, -1), { taille, bloc: false }) : null));
  // Une formule plus profonde que le texte (fraction « dfrac ») : tout le paragraphe reçoit cette profondeur sous la
  // ligne de base, pour qu'elle ne morde pas sur la ligne suivante, et toutes les lignes de base restent alignées.
  const profondeur = Math.max(0, ...rendus.map((r) => (r ? r.hauteur - r.ascendante + marge - baseTexte : 0)));
  jetons.forEach((j, i) => {
    if (/^\s+$/.test(j)) return;
    const espace = i + 1 < jetons.length && /^\s/.test(jetons[i + 1]) ? espaceMot : 0;
    let el: ReactNode;
    const r = rendus[i];
    if (r) {
      const tex = j.slice(1, -1);
      const sousBase = r.hauteur - r.ascendante + marge;
      const air = taille * 0.06;
      el = (
        <View key={i} style={{ marginBottom: baseTexte + profondeur - sousBase, marginLeft: -marge + air, marginRight: espace ? espace - marge + air : -marge }} accessible accessibilityLabel={enParole(analyser(tex).arbre)}>
          <DessinMath rendu={r} couleur={couleur} marge={marge} />
        </View>
      );
    } else {
      el = (
        <Text key={i} style={{ fontFamily: police, fontSize: taille, lineHeight: interligne, color: couleur, marginRight: espace, marginBottom: profondeur }}>
          {rendreDollars(j)}
        </Text>
      );
    }
    const ponctuationHaute = !j.startsWith('$') && /^[?!:;»]/.test(j);
    const colle = i > 0 && !/^\s+$/.test(jetons[i - 1]);
    if (groupes.length && (collerAuSuivant || ponctuationHaute || colle)) groupes[groupes.length - 1].push(el);
    else groupes.push([el]);
    collerAuSuivant = j === '«';
  });
  const elements = groupes.map((g, k) => (g.length === 1 ? g[0] : <View key={`g${k}`} style={styles.insecable}>{g}</View>));
  return <View style={styles.paragraphe}>{elements}</View>;
}

const styles = StyleSheet.create({
  bloc: { width: '100%', alignItems: 'center' },
  paragraphe: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end' },
  insecable: { flexDirection: 'row', alignItems: 'flex-end' },
});

/**
 * Texte court (titre, libellé, énoncé cité) : ses formules « $…$ » sont mises en page avec le style du texte ;
 * sans formule, un simple Text. Pour les écrans qui citent des énoncés de séance (vecteurs, fractions…).
 */
/** Texte avec formules `$…$` lu en français par un lecteur d'écran (TalkBack, VoiceOver) : formules dites en clair. */
export function texteEnClair(t: string): string {
  const clair = protegerDollars(t).replace(/\$([^$]+)\$/g, (_, tex: string) => {
    try {
      return enParole(analyser(tex).arbre);
    } catch {
      return tex;
    }
  });
  return rendreDollars(clair);
}

export function MathTexteCourt({ t, style }: { t: string; style: StyleProp<TextStyle> }) {
  if (!t.includes('$')) return <Text style={style}>{t}</Text>;
  const f: TextStyle = StyleSheet.flatten(style) ?? {};
  const taille = f.fontSize ?? 15;
  return (
    <View style={{ marginTop: f.marginTop, marginBottom: f.marginBottom, marginLeft: f.marginLeft, marginRight: f.marginRight, flex: f.flex }}>
      <MathParagraphe texte={t} taille={taille} interligne={f.lineHeight ?? Math.round(taille * 1.5)} couleur={typeof f.color === 'string' ? f.color : '#3A4150'} police={f.fontFamily ?? 'Inter_400Regular'} />
    </View>
  );
}
