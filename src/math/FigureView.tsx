import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import Svg, { Circle, G, Path, Text as SvgText } from 'react-native-svg';
import { fonts, ink, palette } from '@/theme';
import { tracer, type Figure, type Point, type Ton } from './figure';

/**
 * Dessin d'une figure déclarative (src/math/figure.ts) : le calcul est fait ailleurs, ici on ne fait que dessiner.
 * Largeur : celle du conteneur (360 px et plus) ; hauteur : déduite de la figure.
 */

const COULEUR: Record<Ton, string> = { principal: palette.sky800, second: palette.orange600, accent: '#2E8B57', gris: ink.faint };

function Fleche({ de, a, couleur, petite = false }: { de: Point; a: Point; couleur: string; petite?: boolean }) {
  const ang = Math.atan2(a[1] - de[1], a[0] - de[0]);
  const t = petite ? 3.5 : 8;
  const p1: Point = [a[0] - t * Math.cos(ang - 0.4), a[1] - t * Math.sin(ang - 0.4)];
  const p2: Point = [a[0] - t * Math.cos(ang + 0.4), a[1] - t * Math.sin(ang + 0.4)];
  return (
    <G>
      <Path d={`M${de[0]} ${de[1]}L${a[0]} ${a[1]}`} stroke={couleur} strokeWidth={petite ? 1 : 1.5} />
      <Path d={`M${p1[0]} ${p1[1]}L${a[0]} ${a[1]}L${p2[0]} ${p2[1]}`} stroke={couleur} strokeWidth={petite ? 1 : 1.5} fill="none" />
    </G>
  );
}

export function FigureView({ figure }: { figure: Figure }) {
  const [w, setW] = useState(0);
  const trace = useMemo(() => (w > 0 ? tracer(figure, w) : null), [figure, w]);
  return (
    <View style={{ gap: 6 }}>
      <View onLayout={(e) => setW(Math.round(e.nativeEvent.layout.width))} accessible accessibilityRole="image" accessibilityLabel={figure.description} style={{ minHeight: trace?.hauteur ?? 160 }}>
        {trace ? (
          <Svg width={trace.largeur} height={trace.hauteur}>
            {trace.primitives.map((p, k) => {
              const c = COULEUR[p.ton];
              switch (p.k) {
                case 'chemin':
                  return <Path key={k} d={p.d} stroke={c} strokeWidth={p.epais ? 2.2 : p.ton === 'gris' ? 0.8 : 1.5} strokeDasharray={p.pointille ? '5 4' : undefined} fill={p.ferme ? `${c}22` : 'none'} strokeLinejoin="round" />;
                case 'disque':
                  return <Circle key={k} cx={p.c[0]} cy={p.c[1]} r={p.r} fill={c} />;
                case 'cercle':
                  return <Circle key={k} cx={p.c[0]} cy={p.c[1]} r={p.r} stroke={c} strokeWidth={1.5} fill={palette.white} fillOpacity={p.r <= 12 ? 1 : 0} />;
                case 'fleche':
                  return <Fleche key={k} de={p.de} a={p.a} couleur={p.ton === 'gris' ? ink.meta : c} />;
                case 'texte': {
                  const taille = p.petit ? 11 : 13;
                  const couleur = p.ton === 'gris' ? ink.meta : c;
                  const texte = (
                    <SvgText key={k} x={p.en[0]} y={p.en[1]} fill={couleur} fontSize={taille} fontFamily={p.petit ? fonts.sans : fonts.serifItalic} textAnchor={p.ancre ?? 'start'}>
                      {p.t}
                    </SvgText>
                  );
                  if (!p.vecteur) return texte;
                  // Flèche au-dessus du nom : largeur estimée du nom (lettres italiques ≈ 0,6 em, prime plus étroite).
                  const largeur = [...p.t].reduce((n, ch) => n + (/[′']/.test(ch) ? 0.3 : /[_{}0-9₀-₉]/.test(ch) ? 0.45 : 0.62), 0) * taille;
                  const x0 = p.ancre === 'middle' ? p.en[0] - largeur / 2 : p.ancre === 'end' ? p.en[0] - largeur : p.en[0];
                  const y = p.en[1] - taille * 0.92;
                  return (
                    <G key={k}>
                      {texte}
                      <Fleche de={[x0 + 0.5, y]} a={[x0 + Math.max(largeur, taille * 0.6) + 1.5, y]} couleur={couleur} petite />
                    </G>
                  );
                }
              }
            })}
          </Svg>
        ) : null}
      </View>
      {figure.legende ? <Text style={{ fontFamily: fonts.sans, fontSize: 12.5, lineHeight: 18, color: ink.meta }}>{figure.legende}</Text> : null}
    </View>
  );
}
