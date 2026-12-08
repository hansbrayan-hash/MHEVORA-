import { Easing as RNEasing } from 'react-native';
import { Easing } from 'react-native-reanimated';

/**
 * Langage de mouvement MHÉVORA.
 * Principes : le mouvement explique (d'où vient un élément, ce qui change, ce qui progresse),
 * il reste court, doux et ne bloque jamais la lecture ni le défilement.
 */
export const motion = {
  duration: {
    /** Retour au toucher. */
    instant: 120,
    fast: 180,
    base: 320,
    slow: 520,
    /** Données qui « se remplissent » (graphiques, anneaux, compteurs). */
    data: 1100,
  },
  /** Décalage entre éléments d'une même liste. */
  stagger: 60,
  /** Distance d'apparition (px). */
  rise: 16,
  /** Courbe principale : départ vif, arrivée très douce. */
  easing: Easing.bezier(0.22, 1, 0.36, 1),
  /** Pour l'API Animated de React Native (compatibilité des anciens composants). */
  easingRN: RNEasing.bezier(0.22, 1, 0.36, 1),
  spring: {
    /** Toucher : réponse ferme, sans rebond visible. */
    press: { damping: 18, stiffness: 320, mass: 0.6 },
    /** Indicateurs qui se déplacent (onglets, sélecteurs). */
    glide: { damping: 22, stiffness: 220, mass: 0.9 },
    /** Apparitions plus organiques. */
    gentle: { damping: 20, stiffness: 140, mass: 1 },
  },
  press: { scale: 0.97 },
} as const;
