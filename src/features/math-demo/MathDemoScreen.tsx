import { useFonts } from 'expo-font';
import { router } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { depuisAncienneNotation } from '@/math/legacy';
import { MathParagraphe, MathView, POLICES_MATH } from '@/math/MathView';

/**
 * Laboratoire d'écriture mathématique — prototype technique isolé (étape R1).
 * Page de démonstration du moteur : elle n'est reliée à aucun parcours élève et ne lit ni n'écrit aucune donnée.
 * Les formules « avant / après » sont reprises telles quelles des cours existants, qui ne sont pas modifiés.
 */

interface Exemple {
  titre: string;
  tex: string;
}

const SECTIONS: { titre: string; exemples: Exemple[] }[] = [
  {
    titre: '1. Fractions et racines',
    exemples: [
      { titre: 'Formule du second degré', tex: String.raw`z = \frac{-b \pm i\sqrt{-\Delta}}{2a}` },
      { titre: 'Plusieurs fractions et racines', tex: String.raw`\frac{1}{\sqrt{2}} + \frac{\sqrt{3}}{2} = \frac{\sqrt{2} + \sqrt{6}}{2\sqrt{2}}` },
      { titre: 'Fractions imbriquées', tex: String.raw`\frac{1}{1 + \frac{1}{1 + \frac{1}{x}}}` },
      { titre: 'Racines imbriquées et racine n-ième', tex: String.raw`\sqrt{1 + \sqrt{1 + \sqrt{x}}} \quad \sqrt[3]{27} = 3` },
    ],
  },
  {
    titre: '2. Vecteurs, indices, exposants',
    exemples: [
      { titre: 'Flèche au-dessus du nom', tex: String.raw`\vec{AB} = (x_{B} - x_{A})\,\vec{i} + (y_{B} - y_{A})\,\vec{j}` },
      { titre: 'Produit mixte', tex: String.raw`[\vec{u}, \vec{v}, \vec{w}] = (\vec{u} \wedge \vec{v}) \cdot \vec{w}` },
      { titre: 'Norme', tex: String.raw`\norm{\vec{u}} = \sqrt{x^{2} + y^{2} + z^{2}}` },
      { titre: 'Forme exponentielle et Moivre', tex: String.raw`z = r\,e^{i\theta} \qquad (e^{i\theta})^{n} = e^{in\theta}` },
      { titre: 'Suite récurrente', tex: String.raw`u_{n+1} = \frac{1}{2}u_{n} + 3` },
      { titre: 'Valeur absolue, conjugué', tex: String.raw`AB = \abs{z_{B} - z_{A}} \qquad \overline{z + z'} = \bar{z} + \bar{z}'` },
      { titre: 'Angle orienté', tex: String.raw`(\vec{AB}, \vec{AC}) = \arg\left(\frac{z_{C} - z_{A}}{z_{B} - z_{A}}\right) \ (2\pi)` },
    ],
  },
  {
    titre: '3. Matrices et systèmes',
    exemples: [
      { titre: 'Matrice 3 × 3', tex: String.raw`M = \begin{pmatrix} 1 & 0 & -2 \\ \frac{1}{2} & 3 & 0 \\ 0 & -1 & 4 \end{pmatrix}` },
      { titre: 'Déterminant', tex: String.raw`\det M = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc` },
      { titre: 'Système d’équations', tex: String.raw`\begin{cases} x + 2y - z = 1 \\ 2x - y = 0 \\ x + y + z = 6 \end{cases}` },
      { titre: 'Représentation paramétrique', tex: String.raw`\begin{cases} x = x_{A} + t\alpha \\ y = y_{A} + t\beta \\ z = z_{A} + t\gamma \end{cases} \quad (t \in \mathbb{R})` },
    ],
  },
  {
    titre: '4. Limites, sommes, intégrales',
    exemples: [
      { titre: 'Limite', tex: String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1` },
      { titre: 'Limite et puissance', tex: String.raw`\lim_{n \to +\infty} \left(1 + \frac{1}{n}\right)^{n} = e` },
      { titre: 'Intégrale avec ses bornes', tex: String.raw`\int_{0}^{\pi} \sin x \, dx = \left[-\cos x\right]_{0}^{\pi} = 2` },
      { titre: 'Intégration par parties', tex: String.raw`\int_{a}^{b} u\,v'\,dx = \left[u\,v\right]_{a}^{b} - \int_{a}^{b} u'\,v\,dx` },
      { titre: 'Somme', tex: String.raw`\sum_{k=0}^{n} k = \frac{n(n+1)}{2}` },
      { titre: 'Somme géométrique', tex: String.raw`\sum_{k=0}^{n} q^{k} = \frac{1 - q^{n+1}}{1 - q} \quad (q \neq 1)` },
    ],
  },
  {
    titre: '5. Formules longues (écran de 360 px)',
    exemples: [
      { titre: 'Coupure automatique avant « + »', tex: String.raw`(a + b)^{5} = a^{5} + 5a^{4}b + 10a^{3}b^{2} + 10a^{2}b^{3} + 5ab^{4} + b^{5}` },
      { titre: 'Coupure avant « = »', tex: String.raw`\cos^{3}x = \frac{(e^{ix} + e^{-ix})^{3}}{8} = \frac{e^{3ix} + 3e^{ix} + 3e^{-ix} + e^{-3ix}}{8} = \frac{\cos 3x + 3\cos x}{4}` },
      { titre: 'Distance d’un point à un plan', tex: String.raw`d(M, \mathcal{P}) = \frac{\abs{a x_{0} + b y_{0} + c z_{0} + d}}{\sqrt{a^{2} + b^{2} + c^{2}}}` },
      { titre: 'Produit vectoriel en coordonnées', tex: String.raw`\vec{u} \wedge \vec{v} = \begin{pmatrix} y z' - z y' \\ z x' - x z' \\ x y' - y x' \end{pmatrix}` },
    ],
  },
];

/** Formules réelles des cours (non modifiés), passées par la conversion de compatibilité. */
const AVANT_APRES = [
  '(→AB, →AC) = arg((z_C − z_A) / (z_B − z_A)) (2π)',
  'e^(iθ) · e^(iθ′) = e^(i(θ + θ′))',
  '→u ∧ →v = (yz′ − zy′ ; zx′ − xz′ ; xy′ − yx′)',
  'd = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²)',
];

const SYMBOLES = String.raw`\mathbb{N} \subset \mathbb{Z} \subset \mathbb{R} \subset \mathbb{C} \quad \forall x \in \mathbb{R},\ \exists n \in \mathbb{N} \quad \emptyset \quad \infty \quad \alpha\ \beta\ \gamma\ \delta\ \theta\ \lambda\ \pi\ \omega\ \Delta\ \Omega \quad a \leq b \neq c \approx d \quad P \Rightarrow Q \iff R \quad (D) \parallel (D') \perp (P)`;

const ERREURS = String.raw`\frac{1}{ + \inconnue{x}`;

export function MathDemoScreen() {
  const [chargees] = useFonts(POLICES_MATH);
  const insets = useSafeAreaInsets();
  if (!chargees) return <View style={styles.page} />;
  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 48, paddingHorizontal: 16 }}>
      <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} accessibilityRole="button" hitSlop={12}>
        <Text style={styles.retour}>‹ Retour</Text>
      </Pressable>
      <Text style={styles.sur}>Prototype technique · R1</Text>
      <Text style={styles.titre}>Laboratoire d’écriture mathématique</Text>
      <Text style={styles.intro}>Page isolée : elle ne modifie aucun cours et n’enregistre rien. Sous chaque formule, sa notation source.</Text>

      {SECTIONS.map((s) => (
        <View key={s.titre} style={styles.section}>
          <Text style={styles.titreSection}>{s.titre}</Text>
          {s.exemples.map((e) => (
            <View key={e.titre} style={styles.carte}>
              <Text style={styles.titreExemple}>{e.titre}</Text>
              <MathView tex={e.tex} />
              <Text style={styles.source} selectable>{e.tex}</Text>
            </View>
          ))}
        </View>
      ))}

      <View style={styles.section}>
        <Text style={styles.titreSection}>6. Formules au fil du texte (expérimental)</Text>
        <View style={styles.carte}>
          <MathParagraphe texte={String.raw`Le point $M$ d’affixe $z = a + ib$ a pour coordonnées $(a\,;\,b)$. Son module $\abs{z} = \sqrt{a^{2} + b^{2}}$ est la longueur $OM$, et le vecteur $\vec{OM}$ a la même affixe que $M$.`} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.titreSection}>7. Symboles et polices</Text>
        <View style={styles.carte}>
          <MathView tex={SYMBOLES} />
          <Text style={styles.source}>Lettres et chiffres : Inter (italique pour les variables). Symboles absents d’Inter (ℝ, ∈, ∀, ∧…) : Noto Sans Math.</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.titreSection}>8. Avant / après sur des formules réelles des cours</Text>
        {AVANT_APRES.map((f) => (
          <View key={f} style={styles.carte}>
            <Text style={styles.etiquette}>Aujourd’hui dans le cours</Text>
            <View style={styles.ancien}>
              <Text style={styles.ancienTexte}>{f}</Text>
            </View>
            <Text style={styles.etiquette}>Avec le moteur (conversion automatique, cours non modifié)</Text>
            <MathView tex={depuisAncienneNotation(f)} />
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.titreSection}>9. Notation erronée</Text>
        <View style={styles.carte}>
          <MathView tex={ERREURS} />
          <Text style={styles.source}>{ERREURS} — l’erreur est signalée en couleur, sans planter l’écran.</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const mono = Platform.select({ ios: 'Menlo', default: 'monospace' });

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FBF8F2' },
  retour: { fontFamily: 'Inter_500Medium', fontSize: 15, color: '#9A3412' },
  sur: { fontFamily: 'Inter_600SemiBold', fontSize: 12, letterSpacing: 1.4, textTransform: 'uppercase', color: '#9A3412', marginTop: 18 },
  titre: { fontFamily: 'Fraunces_500Medium', fontSize: 28, lineHeight: 34, color: '#1F2430', marginTop: 6 },
  intro: { fontFamily: 'Inter_400Regular', fontSize: 15, lineHeight: 22, color: '#4A5060', marginTop: 8 },
  section: { marginTop: 28, gap: 12 },
  titreSection: { fontFamily: 'Fraunces_500Medium', fontSize: 21, lineHeight: 27, color: '#1F2430' },
  carte: { backgroundColor: '#FFFFFF', borderRadius: 14, paddingVertical: 14, paddingHorizontal: 12, gap: 10, borderWidth: 1, borderColor: '#EFE7DA' },
  titreExemple: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: '#6B7080' },
  source: { fontFamily: mono, fontSize: 11, lineHeight: 16, color: '#8A8F9C' },
  etiquette: { fontFamily: 'Inter_600SemiBold', fontSize: 12, color: '#6B7080' },
  ancien: { backgroundColor: '#F5EFE4', borderRadius: 10, padding: 12, alignItems: 'center' },
  ancienTexte: { fontFamily: 'Inter_500Medium', fontSize: 18, lineHeight: 27, color: '#1F2430', textAlign: 'center' },
});
