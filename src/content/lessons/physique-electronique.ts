import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhysiqueElectronique: Lesson = {
  id: 'physique-electronique',
  subjectId: 'physique',
  chapterId: 'electronique',
  notionIds: ['capteurs', 'ampli-op'],
  chapter: 'Chaînes électroniques et capteurs',
  notion: 'Capteurs (thermistance, photorésistance), transistor en commutation, amplificateur opérationnel en régime linéaire et saturé, chaîne électronique',
  title: 'Chaînes électroniques et capteurs',
  minutes: 45,
  review: 'pending',
  objectives: [
    'décrire le rôle de chaque bloc d’une chaîne électronique',
    'expliquer le fonctionnement d’une thermistance et d’une photorésistance',
    'utiliser un transistor comme interrupteur commandé',
    'calculer la tension de sortie des montages à amplificateur opérationnel usuels',
  ],
  blocks: [
    { type: 'section', title: 'La chaîne électronique' },
    { type: 'list', items: ['Capteur : transforme une grandeur physique (température, lumière) en grandeur électrique.', 'Traitement : compare ou amplifie le signal (amplificateur opérationnel).', 'Commande : un transistor commute la puissance.', 'Actionneur : réalise l’action (lampe, moteur, sonnerie, DEL).'] },

    { type: 'section', title: 'Les capteurs' },
    { type: 'definition', term: 'Thermistance', text: 'Résistance qui varie avec la température. Pour une thermistance CTN (coefficient de température négatif), la résistance diminue quand la température augmente.' },
    { type: 'definition', term: 'Photorésistance (LDR)', text: 'Résistance qui diminue quand l’éclairement augmente : grande dans l’obscurité, faible en pleine lumière.' },
    { type: 'property', kind: 'propriete', title: 'Pont diviseur de tension', text: 'Le capteur, de résistance R_c, est placé en série avec une résistance fixe R sous la tension E. La tension aux bornes de R vaut :', formula: 'u = E·R / (R + R_c)' },
    {
      type: 'example', title: 'Détecteur d’obscurité', statement: 'E = 9,0 V et R = 10 kΩ. La photorésistance vaut 1,0 kΩ au soleil et 100 kΩ dans l’obscurité. Calcule u dans les deux cas.',
      steps: ['Au soleil : u = 9,0 × 10 / (10 + 1,0) ≈ 8,2 V.', 'Dans l’obscurité : u = 9,0 × 10 / (10 + 100) ≈ 0,82 V.'],
      result: 'La tension chute fortement dans l’obscurité : un comparateur peut alors déclencher l’allumage d’une lampe.',
    },

    { type: 'section', title: 'Le transistor en commutation' },
    { type: 'text', text: 'Un transistor bipolaire NPN a trois bornes : base (B), collecteur (C), émetteur (E). Un faible courant de base I_B commande un courant de collecteur I_C plus intense.' },
    { type: 'list', items: ['Transistor bloqué : I_B = 0, donc I_C = 0 ; il se comporte comme un interrupteur ouvert.', 'Transistor saturé : I_B suffisant ; il se comporte comme un interrupteur fermé (U_CE ≈ 0).', 'En régime linéaire, I_C = β·I_B, où β est le gain en courant.'] },

    { type: 'section', title: 'L’amplificateur opérationnel' },
    { type: 'text', text: 'L’AO idéal a deux entrées (inverseuse E⁻ et non inverseuse E⁺) et une sortie. Ses courants d’entrée sont nuls. La tension de sortie est limitée par les tensions de saturation ±Vsat.' },
    { type: 'property', kind: 'propriete', title: 'Régime linéaire', text: 'Avec une boucle de réaction sur l’entrée inverseuse, l’AO idéal fonctionne en régime linéaire : V⁺ = V⁻ (tension différentielle nulle).' },
    {
      type: 'formula', formula: 'Inverseur : u_s = −(R₂/R₁)·u_e\nNon inverseur : u_s = (1 + R₂/R₁)·u_e\nSuiveur : u_s = u_e',
      caption: 'Montages usuels en régime linéaire',
    },
    { type: 'property', kind: 'propriete', title: 'Régime saturé : le comparateur', text: 'Sans réaction (ou avec une réaction sur E⁺), la sortie vaut +Vsat si V⁺ > V⁻ et −Vsat si V⁺ < V⁻.' },
    {
      type: 'example', title: 'Montage inverseur', statement: 'R₁ = 10 kΩ, R₂ = 47 kΩ, u_e = 0,20 V, Vsat = 13 V. Calcule u_s. Que se passe-t-il pour u_e = 4,0 V ?',
      steps: ['u_s = −(47/10) × 0,20 = −0,94 V : |u_s| < Vsat, le régime linéaire est valable.', 'Pour u_e = 4,0 V, le calcul donnerait −18,8 V, valeur impossible.'],
      result: 'u_s = −0,94 V ; pour u_e = 4,0 V, l’AO est saturé et u_s = −13 V.',
    },

    {
      type: 'summary', items: [
        'Chaîne : capteur → traitement → commande → actionneur.',
        'CTN : R diminue quand T augmente ; LDR : R diminue quand la lumière augmente.',
        'Transistor : bloqué (interrupteur ouvert) ou saturé (interrupteur fermé).',
        'AO linéaire : V⁺ = V⁻ ; inverseur −R₂/R₁, non inverseur 1 + R₂/R₁.',
        'Comparateur : sortie ±Vsat selon le signe de V⁺ − V⁻.',
      ],
    },
  ],
};
