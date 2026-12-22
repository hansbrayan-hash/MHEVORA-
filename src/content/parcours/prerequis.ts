import { findSubChapter, listSubChapters } from '@/content/referentiel';
import type { SubjectId } from '@/types/education';

/**
 * GRAPHE DES PRÉREQUIS ENTRE SOUS-CHAPITRES — moteur pédagogique, étape 3, phase B.
 *
 * Une arête « A requiert B » dit qu'il faut avoir travaillé B pour aborder A. Trois forces :
 * - « indispensable » : A ne peut pas être compris sans B (B est utilisé dans la définition, l'énoncé
 *   ou la méthode de A). Seules ces arêtes, quand elles sont établies, peuvent bloquer un parcours.
 * - « utile » : B aide à aborder A (exemples, réinvestissement, méthode plus commode). Elle conseille un ordre
 *   sans l'imposer.
 * - « complementaire » : A et B s'éclairent mutuellement (analogie, notions voisines). Il n'y a pas d'ordre :
 *   c'est un lien de rapprochement, jamais une condition.
 *
 * Règles de construction (analyse MHÉVORA, à relire par un enseignant) :
 * - Aucune arête n'est déduite de l'appartenance au même chapitre ni de l'ordre d'écriture du programme.
 *   Chaque arête est décidée une par une et justifiée.
 * - Deux sous-chapitres indépendants restent indépendants : l'élève garde le choix de l'ordre.
 * - Les arêtes indispensables sont minimales. Si B est déjà requis par un intermédiaire, il n'est pas répété :
 *   le graphe reste lisible et les parcours ne sont pas alourdis.
 * - Aucun cycle n'est permis (indispensables et utiles confondus).
 * - Une arête « incertaine » dit ce qui manque pour trancher (« Manque : »). Elle ne bloque jamais.
 * - Seuls les sous-chapitres du référentiel sont reliés. Les acquis des classes précédentes (Seconde, Première)
 *   ne sont pas modélisés : il n'existe pas de référentiel pour eux, et rien n'est inventé.
 * - Matières futures : leurs arêtes s'ajoutent ici quand leur référentiel sera enregistré. Les arêtes entre
 *   matières (par exemple, une notion de mathématiques requise en physique) sont permises et signalées.
 */

export type ForcePrerequis = 'indispensable' | 'utile' | 'complementaire';

export interface Prerequis {
  /** Sous-chapitre qui demande (« matière/chapitre/slug »). */
  de: string;
  /** Sous-chapitre demandé. */
  requiert: string;
  force: ForcePrerequis;
  certitude: 'etablie' | 'incertaine';
  justification: string;
}

/**
 * Notation compacte : « [préfixe]cible | justification ».
 * - Préfixe : « ! » indispensable, « + » utile, « ~ » complémentaire, « ? » incertain (traité comme utile).
 * - Cible : « slug » (même chapitre), « chapitre/slug » (même matière) ou « matière/chapitre/slug ».
 */
const BRUT: Record<string, string[]> = {
  // ═══════════════════════════════ MATHÉMATIQUES ═══════════════════════════════
  // Arithmétique
  'maths/arithmetique/systemes-numeration': ['!division-euclidienne | la conversion d’un entier en base b se fait par divisions euclidiennes successives'],
  'maths/arithmetique/congruences-modulo-n': [
    '!divisibilite-z | a ≡ b (mod n) signifie que n divise a − b',
    '!division-euclidienne | deux entiers sont congrus quand ils ont le même reste dans la division par n',
  ],
  'maths/arithmetique/pgcd-ppcm': [
    '!divisibilite-z | le PGCD est le plus grand diviseur commun',
    '!division-euclidienne | l’algorithme d’Euclide enchaîne des divisions euclidiennes',
    '+decomposition-facteurs-premiers | autre méthode de calcul du PGCD et du PPCM',
  ],
  'maths/arithmetique/theoremes-bezout-gauss': ['!pgcd-ppcm | Bézout caractérise les entiers premiers entre eux, c’est-à-dire de PGCD égal à 1'],
  'maths/arithmetique/nombres-premiers': ['!divisibilite-z | un nombre premier se définit par ses diviseurs'],
  'maths/arithmetique/decomposition-facteurs-premiers': ['!nombres-premiers | on décompose en produit de nombres premiers'],
  'maths/arithmetique/petit-theoreme-fermat': [
    '!congruences-modulo-n | le théorème s’énonce par une congruence',
    '!nombres-premiers | il porte sur un nombre premier p',
    '+theoremes-bezout-gauss | le théorème de Gauss intervient dans sa démonstration',
  ],
  'maths/arithmetique/equations-diophantiennes': ['!theoremes-bezout-gauss | Bézout donne l’existence des solutions et Gauss leur forme générale'],

  // Nombres complexes
  'maths/complexes/conjugue': ['!forme-algebrique | le conjugué de a + ib est a − ib'],
  'maths/complexes/module': ['!forme-algebrique | |a + ib| = √(a² + b²)'],
  'maths/complexes/argument': ['!module | cos θ = a/|z| et sin θ = b/|z| : l’argument se calcule avec le module'],
  'maths/complexes/formes-trigonometrique-exponentielle': ['!argument | ces formes s’écrivent avec le module et l’argument'],
  'maths/complexes/formules-moivre-euler': ['!formes-trigonometrique-exponentielle | Moivre et Euler s’écrivent avec e^(iθ)'],
  'maths/complexes/racines-n-iemes': ['!formes-trigonometrique-exponentielle | les racines n-ièmes s’obtiennent sous forme exponentielle'],
  'maths/complexes/equations-c': [
    '!forme-algebrique | on cherche des solutions de la forme a + ib',
    '+conjugue | les racines d’une équation du second degré à coefficients réels et Δ < 0 sont conjuguées',
    '+racines-n-iemes | pour les équations du type zⁿ = a',
  ],
  'maths/complexes/ecriture-complexe-transformations-planes': ['!formes-trigonometrique-exponentielle | une rotation s’écrit z′ − ω = e^(iθ)(z − ω)'],

  // Espaces vectoriels
  'maths/espaces-vectoriels/sous-espaces-vectoriels': ['!structure-espace-vectoriel-reel | un sous-espace est un espace vectoriel contenu dans un autre'],
  'maths/espaces-vectoriels/familles-libres-generatrices-bases': [
    '!structure-espace-vectoriel-reel | une famille se compose de vecteurs d’un espace vectoriel',
    '+sous-espaces-vectoriels | une famille génératrice engendre un sous-espace',
  ],
  'maths/espaces-vectoriels/dimension': ['!familles-libres-generatrices-bases | la dimension est le nombre de vecteurs d’une base'],
  'maths/espaces-vectoriels/applications-lineaires': [
    '!sous-espaces-vectoriels | le noyau et l’image sont des sous-espaces',
    '!dimension | le théorème du rang relie des dimensions',
  ],
  'maths/espaces-vectoriels/matrices-associees': ['!applications-lineaires | une matrice représente une application linéaire dans des bases'],

  // Limites et continuité
  'maths/limites/operations': ['!limites-infini-point | on opère sur des limites déjà définies'],
  'maths/limites/formes-indeterminees': ['!operations | une forme indéterminée est un cas où les règles opératoires ne concluent pas'],
  'maths/limites/asymptotes-branches-infinies': [
    '!limites-infini-point | une asymptote se lit sur une limite infinie ou à l’infini',
    '+formes-indeterminees | le calcul de ces limites passe souvent par une forme indéterminée',
  ],
  'maths/limites/continuite': ['!limites-infini-point | f est continue en a si sa limite en a vaut f(a)'],
  'maths/limites/theoreme-valeurs-intermediaires': ['!continuite | le TVI s’applique aux fonctions continues'],
  'maths/limites/fonction-reciproque': ['!theoreme-valeurs-intermediaires | le théorème de la bijection est un corollaire du TVI'],

  // Dérivation
  'maths/derivation/nombre-derive': ['!limites/limites-infini-point | le nombre dérivé est la limite du taux d’accroissement'],
  'maths/derivation/derivees-successives': ['!nombre-derive | f″ est la dérivée de f′'],
  'maths/derivation/derivee-fonction-composee-reciproque': [
    '!nombre-derive | on dérive des fonctions construites à partir de fonctions dérivables',
    '!limites/fonction-reciproque | la dérivée d’une réciproque suppose la notion de fonction réciproque',
  ],
  'maths/derivation/theoreme-inegalite-accroissements-finis': [
    '!nombre-derive | le TAF relie un taux d’accroissement à une dérivée',
    '!limites/continuite | l’hypothèse « f continue sur [a, b] » fait partie de l’énoncé',
  ],
  'maths/derivation/representation-graphique': [
    '!nombre-derive | les variations se déduisent du signe de la dérivée',
    '!limites/asymptotes-branches-infinies | l’étude complète comprend les branches infinies',
    '+derivees-successives | la dérivée seconde précise la courbure et les points d’inflexion',
  ],

  // Logarithmes et exponentielles
  'maths/log-exp/logarithme-neperien': [
    '!derivation/nombre-derive | ln′(x) = 1/x commande toute l’étude de ln',
    '+derivation/derivee-fonction-composee-reciproque | pour dériver ln u',
    '?integrales/primitives | Manque : le programme reçu ne précise pas la définition de ln. Si ln est défini comme la primitive de 1/x qui s’annule en 1 (choix du cours MHÉVORA), les primitives sont indispensables ; s’il est défini comme réciproque de exp, elles ne le sont pas',
  ],
  'maths/log-exp/logarithme-decimal': ['!logarithme-neperien | log x = ln x / ln 10'],
  'maths/log-exp/fonction-exponentielle': [
    '!logarithme-neperien | exp est définie comme la réciproque de ln (définition du cours MHÉVORA, cohérente avec l’ordre du libellé)',
    '!derivation/derivee-fonction-composee-reciproque | exp′ = exp se démontre par la dérivée d’une réciproque',
  ],
  'maths/log-exp/fonctions-puissances': ['!fonction-exponentielle | x^α = e^(α ln x) et a^x = e^(x ln a)'],
  'maths/log-exp/croissances-comparees': [
    '!fonction-exponentielle | on compare eˣ, ln x et xⁿ',
    '!limites/formes-indeterminees | les croissances comparées lèvent des formes indéterminées',
  ],

  // Suites
  'maths/suites/suites-monotones-bornees': ['+raisonnement-recurrence | majorations et monotonie se démontrent souvent par récurrence'],
  'maths/suites/convergence': [
    '+suites-monotones-bornees | le théorème de la limite monotone fait le lien entre les deux',
    '+limites/limites-infini-point | mêmes règles opératoires que pour les fonctions',
  ],
  'maths/suites/suites-arith-geo-arithmetico-geo': [
    '+raisonnement-recurrence | les formules explicites se démontrent par récurrence',
    '+convergence | pour étudier la limite de qⁿ et des suites arithmético-géométriques',
  ],
  'maths/suites/suites-recurrentes-un1-f-un': [
    '!raisonnement-recurrence | on démontre par récurrence que uₙ reste dans un intervalle et que la suite est monotone',
    '!suites-monotones-bornees | la convergence se déduit de la monotonie et du caractère borné',
    '!convergence | on cherche la limite comme point fixe',
    '!limites/continuite | le théorème du point fixe suppose f continue',
  ],

  // Primitives et calcul intégral
  'maths/integrales/primitives': [
    '!derivation/nombre-derive | F est une primitive de f si F′ = f',
    '+derivation/derivee-fonction-composee-reciproque | reconnaître u′uⁿ ou u′/u, c’est reconnaître une dérivée',
    '+limites/continuite | toute fonction continue sur un intervalle admet des primitives',
  ],
  'maths/integrales/integrale-sur-a-b': ['!primitives | ∫ₐᵇ f = F(b) − F(a)'],
  'maths/integrales/relation-chasles': ['!integrale-sur-a-b | propriété de l’intégrale'],
  'maths/integrales/linearite': ['!integrale-sur-a-b | propriété de l’intégrale'],
  'maths/integrales/inegalite-moyenne': ['!integrale-sur-a-b | propriété de l’intégrale', '~valeur-moyenne | les deux encadrent ou résument une intégrale'],
  'maths/integrales/valeur-moyenne': ['!integrale-sur-a-b | μ = (1/(b − a)) ∫ₐᵇ f'],
  'maths/integrales/integration-parties': ['!integrale-sur-a-b | la formule transforme une intégrale', '+linearite | les calculs combinent souvent les deux'],
  'maths/integrales/changement-variable-affine': ['!integrale-sur-a-b | la formule transforme une intégrale'],
  'maths/integrales/calcul-aires-volumes': [
    '!integrale-sur-a-b | une aire se calcule par une intégrale',
    '+relation-chasles | découper le domaine',
    '+linearite | aire entre deux courbes',
  ],

  // Équations différentielles
  'maths/equa-diff/equations-lineaires-1er-ordre': ['!log-exp/fonction-exponentielle | les solutions s’écrivent avec e^(−ax)'],
  'maths/equa-diff/equations-2nd-ordre': [
    '!log-exp/fonction-exponentielle | les solutions s’écrivent avec e^(rx)',
    '!complexes/equations-c | l’équation caractéristique peut avoir des racines complexes',
    '!derivation/derivees-successives | l’équation fait intervenir y″',
  ],
  'maths/equa-diff/conditions-initiales': [
    '!equations-lineaires-1er-ordre | on fixe une solution parmi la famille de solutions',
    '+equations-2nd-ordre | même démarche avec deux conditions',
  ],

  // Statistique à deux variables
  'maths/statistiques/point-moyen': ['+nuage-points | le point moyen se place sur le nuage'],
  'maths/statistiques/covariance': ['+point-moyen | la covariance utilise les moyennes x̄ et ȳ'],
  'maths/statistiques/coefficient-correlation-lineaire': ['!covariance | r = cov(x, y) / (σₓ σᵧ)'],
  'maths/statistiques/ajustement-affine': [
    '!covariance | le coefficient directeur vaut cov(x, y)/V(x)',
    '!point-moyen | la droite des moindres carrés passe par le point moyen',
    '+coefficient-correlation-lineaire | r justifie la pertinence de l’ajustement',
    '+nuage-points | on juge visuellement la forme du nuage',
  ],

  // Probabilités
  'maths/probabilites/probabilites-totales': ['!probabilite-conditionnelle | la formule s’écrit avec des probabilités conditionnelles'],
  'maths/probabilites/independance': ['+probabilite-conditionnelle | A et B indépendants : P_B(A) = P(A)'],
  'maths/probabilites/schema-bernoulli-loi-binomiale': [
    '!variable-aleatoire-discrete | la loi binomiale est la loi d’une variable aléatoire',
    '!independance | le schéma de Bernoulli répète des épreuves indépendantes',
  ],

  // Graphes
  'maths/graphes/matrice-adjacence': [
    '!vocabulaire-graphes | la matrice code les arêtes entre sommets',
    '+espaces-vectoriels/matrices-associees | le nombre de chaînes de longueur k se lit dans Mᵏ (produit matriciel)',
  ],
  'maths/graphes/chaines-cycles-euleriens': ['!vocabulaire-graphes | le théorème d’Euler porte sur les degrés des sommets'],
  'maths/graphes/graphes-ponderes-plus-court-chemin': ['!vocabulaire-graphes | sommets, arêtes, chaînes'],

  // Barycentres
  'maths/barycentres/reduction-sommes-ponderees': ['!barycentre-n-points-ponderes | la réduction fait apparaître le barycentre'],
  'maths/barycentres/lignes-niveau': ['!reduction-sommes-ponderees | une ligne de niveau se détermine en réduisant la somme'],

  // Similitudes
  'maths/similitudes/isometries-plan': ['+complexes/ecriture-complexe-transformations-planes | les isométries s’étudient aussi par leur écriture complexe'],
  'maths/similitudes/similitudes-directes-indirectes': ['!isometries-plan | une similitude est la composée d’une isométrie et d’une homothétie'],
  'maths/similitudes/ecriture-complexe-analytique': [
    '!similitudes-directes-indirectes | on écrit des transformations déjà définies',
    '!complexes/ecriture-complexe-transformations-planes | z′ = az + b : rapport |a| et angle arg a',
  ],

  // Coniques
  'maths/coniques/definition-bifocale': ['~definition-foyer-directrice | deux définitions de mêmes courbes (ellipse, hyperbole)'],
  'maths/coniques/equations-cartesiennes-reduites': ['!definition-foyer-directrice | l’équation réduite s’établit à partir de la définition'],
  'maths/coniques/elements-caracteristiques': ['!equations-cartesiennes-reduites | sommets, foyers, directrices et asymptotes se lisent sur l’équation réduite'],
  'maths/coniques/tangente': [
    '!equations-cartesiennes-reduites | l’équation de la tangente se déduit de l’équation de la conique',
    '+derivation/nombre-derive | interprétation de la tangente comme limite des sécantes',
  ],
  'maths/coniques/representation-parametrique': ['!equations-cartesiennes-reduites | la représentation paramétrique décrit la même courbe'],

  // Géométrie de l'espace
  'maths/geometrie-espace/produit-vectoriel': ['!orientation-espace | le sens de u ∧ v dépend de l’orientation'],
  'maths/geometrie-espace/produit-mixte': ['!produit-vectoriel | [u, v, w] = (u ∧ v) · w'],
  'maths/geometrie-espace/distances': ['!produit-vectoriel | d(M, D) = ‖AM ∧ u‖ / ‖u‖'],
  'maths/geometrie-espace/aires-volumes': ['!produit-mixte | le volume d’un tétraèdre est |[AB, AC, AD]|/6 ; l’aire utilise le produit vectoriel'],

  // Isométries de l'espace
  'maths/isometries-espace/rotation-autour-axe': ['!geometrie-espace/orientation-espace | une rotation se définit autour d’un axe orienté', '~demi-tour | un demi-tour est une rotation d’angle π'],

  // ═══════════════════════════════ PHYSIQUE ═══════════════════════════════
  // Mesures
  'physique/mesures/incertitudes-types-a-b': ['!erreurs-systematiques-aleatoires | l’évaluation de type A traite la dispersion due aux erreurs aléatoires'],
  'physique/mesures/incertitudes-elargies': ['!incertitudes-types-a-b | l’incertitude élargie multiplie l’incertitude-type'],
  'physique/mesures/chiffres-significatifs': ['+incertitudes-elargies | le nombre de chiffres significatifs se règle sur l’incertitude'],

  // Lois de Newton
  'physique/newton/reperes-cartesien-frenet': [
    '!referentiels | un repère est lié à un référentiel',
    '!maths/derivation/nombre-derive | vitesse et accélération sont des dérivées du vecteur position',
  ],
  'physique/newton/trois-lois-newton': ['!reperes-cartesien-frenet | la deuxième loi s’écrit avec le vecteur accélération'],
  'physique/newton/theoreme-centre-inertie': ['!trois-lois-newton | c’est la deuxième loi appliquée au centre d’inertie'],
  'physique/newton/theoreme-energie-cinetique': [
    '!referentiels | le théorème vaut dans un référentiel galiléen',
    '+trois-lois-newton | il peut se déduire de la deuxième loi',
  ],

  // Applications des lois de Newton
  'physique/cinematique/chute-libre-projectile-champ-pesanteur': [
    '!newton/theoreme-centre-inertie | le mouvement s’étudie par le théorème du centre d’inertie',
    '!maths/integrales/primitives | les équations horaires s’obtiennent par primitives de l’accélération',
    '+champs/champ-gravitation | le champ de pesanteur est, près du sol, le champ de gravitation terrestre',
  ],
  'physique/cinematique/particules-chargees-champ-e-b': [
    '!newton/theoreme-centre-inertie | le mouvement s’étudie par le théorème du centre d’inertie',
    '!champs/champ-electrostatique | force électrique dans un condensateur plan',
    '!champs/champ-magnetique | force de Lorentz',
    '!maths/integrales/primitives | les équations horaires s’obtiennent par primitives',
    '+newton/theoreme-energie-cinetique | vitesse de sortie d’un champ accélérateur',
  ],
  'physique/cinematique/satellites-planetes': [
    '!newton/theoreme-centre-inertie | le mouvement s’étudie par le théorème du centre d’inertie (repère de Frenet)',
    '!champs/champ-gravitation | la force qui s’exerce est la gravitation',
  ],

  // Oscillateurs mécaniques
  'physique/oscillateurs/pendule-elastique-horizontal-vertical': [
    '!newton/theoreme-centre-inertie | l’équation du mouvement vient de la deuxième loi',
    '!maths/equa-diff/equations-2nd-ordre | x″ + ω₀²x = 0',
  ],
  'physique/oscillateurs/pendule-simple-pesant': [
    '!newton/theoreme-centre-inertie | l’équation du pendule simple vient de la deuxième loi (repère de Frenet)',
    '!maths/equa-diff/equations-2nd-ordre | θ″ + ω₀²θ = 0',
  ],
  'physique/oscillateurs/bilan-energetique': [
    '!pendule-elastique-horizontal-vertical | le bilan porte sur un oscillateur déjà étudié (énergie potentielle élastique)',
    '!newton/theoreme-energie-cinetique | l’énergie cinétique et sa variation',
    '+pendule-simple-pesant | même bilan pour le pendule (énergie potentielle de pesanteur)',
  ],
  'physique/oscillateurs/amortissement-resonance-mecanique': [
    '!pendule-elastique-horizontal-vertical | on amortit puis on force un oscillateur libre déjà connu',
    '+bilan-energetique | l’amortissement est une perte d’énergie',
  ],

  // RC, RL
  'physique/rc-rl/charge-decharge-dipole-rc': ['!maths/equa-diff/equations-lineaires-1er-ordre | équation du circuit RC'],
  'physique/rc-rl/etablissement-rupture-courant-dipole-rl': [
    '!maths/equa-diff/equations-lineaires-1er-ordre | équation du circuit RL',
    '~charge-decharge-dipole-rc | même structure (constante de temps, exponentielle)',
  ],

  // Oscillations électriques
  'physique/oscillations-electriques/oscillations-libres-circuit-lc': [
    '!rc-rl/charge-decharge-dipole-rc | comportement du condensateur',
    '!rc-rl/etablissement-rupture-courant-dipole-rl | comportement de la bobine',
    '!maths/equa-diff/equations-2nd-ordre | q″ + q/(LC) = 0',
  ],
  'physique/oscillations-electriques/oscillations-amorties-rlc-serie': [
    '!oscillations-libres-circuit-lc | on ajoute une résistance à l’oscillateur LC',
    '~oscillateurs/amortissement-resonance-mecanique | analogie électrique-mécanique',
  ],
  'physique/oscillations-electriques/regime-sinusoidal-force': [
    '!oscillations-libres-circuit-lc | la résonance se produit à la pulsation propre 1/√(LC)',
    '+oscillations-amorties-rlc-serie | même circuit RLC série',
    '~oscillateurs/amortissement-resonance-mecanique | analogie de la résonance mécanique',
  ],

  // Électronique
  'physique/electronique/chaine-electronique-simple': [
    '!capteurs | une chaîne commence par un capteur',
    '+transistor-commutation | élément de commande possible',
    '+amplificateur-operationnel | élément de traitement possible',
  ],

  // Ondes
  'physique/ondes/diffraction': ['!ondes-progressives | l’importance de la diffraction dépend de la longueur d’onde'],
  'physique/ondes/interferences-mecaniques': ['!ondes-progressives | on superpose deux ondes progressives'],
  'physique/ondes/ondes-stationnaires': ['!ondes-progressives | une onde stationnaire résulte d’ondes progressives qui se superposent', '+interferences-mecaniques | même principe de superposition'],
  'physique/ondes/effet-doppler-applications': ['!ondes-progressives | décalage de la fréquence d’une onde progressive'],

  // Lumière
  'physique/lumiere/interferences-lumineuses': [
    '!ondes/ondes-progressives | longueur d’onde et nature ondulatoire',
    '+ondes/interferences-mecaniques | même principe de superposition d’ondes cohérentes',
    '+ondes/diffraction | les fentes d’Young diffractent la lumière',
  ],
  'physique/lumiere/niveaux-energie-atome-hydrogene': ['!effet-photoelectrique | l’énergie d’un photon E = hν est introduite avec l’effet photoélectrique'],

  // Nucléaire
  'physique/nucleaire/radioactivites': ['!stabilite-noyau | un noyau instable se désintègre'],
  'physique/nucleaire/loi-decroissance-radioactive': [
    '!radioactivites | la loi décrit les désintégrations',
    '!maths/log-exp/fonction-exponentielle | N(t) = N₀e^(−λt) et t½ = ln 2 / λ',
  ],
  'physique/nucleaire/defaut-masse-energie-liaison': ['~stabilite-noyau | l’énergie de liaison par nucléon éclaire la stabilité'],
  'physique/nucleaire/fission-fusion': ['!defaut-masse-energie-liaison | l’énergie libérée se calcule par le défaut de masse'],
  'physique/nucleaire/radioprotection': ['!radioactivites | on se protège des rayonnements α, β et γ', '+loi-decroissance-radioactive | durée de vie des déchets'],

  // ═══════════════════════════════ CHIMIE ═══════════════════════════════
  // Stéréochimie
  'chimie/stereochimie/conformations': ['!representations-cram-newman-fischer | les conformations se représentent en Newman'],
  'chimie/stereochimie/configuration-z-e': ['+representations-cram-newman-fischer | représenter la molécule dans le plan'],
  'chimie/stereochimie/chiralite': ['!representations-cram-newman-fischer | une molécule et son image se comparent en représentation de Cram'],
  'chimie/stereochimie/carbone-asymetrique': ['!chiralite | un carbone asymétrique rend la molécule chirale'],
  'chimie/stereochimie/enantiomerie': ['!carbone-asymetrique | des énantiomères diffèrent par la configuration de leurs carbones asymétriques'],
  'chimie/stereochimie/diastereoisomerie': [
    '!enantiomerie | les diastéréoisomères sont des stéréoisomères qui ne sont pas énantiomères',
    '+configuration-z-e | les isomères Z et E sont des diastéréoisomères',
  ],

  // Alcools
  'chimie/alcools/preparation': ['+nomenclature-classes-alcools | nommer l’alcool obtenu et prévoir sa classe'],
  'chimie/alcools/reaction-sodium': ['+nomenclature-classes-alcools | écrire et nommer les espèces'],
  'chimie/alcools/deshydratation': ['+nomenclature-classes-alcools | écrire et nommer les espèces'],
  'chimie/alcools/oxydation-menagee': ['!nomenclature-classes-alcools | le produit d’oxydation dépend de la classe de l’alcool'],

  // Acides carboxyliques et dérivés
  'chimie/acides-carboxyliques/acides-carboxyliques': ['+alcools/oxydation-menagee | un acide carboxylique s’obtient par oxydation d’un alcool primaire'],
  'chimie/acides-carboxyliques/chlorures-acyle': ['!acides-carboxyliques | un chlorure d’acyle dérive d’un acide carboxylique'],
  'chimie/acides-carboxyliques/anhydrides-acide': ['!acides-carboxyliques | un anhydride dérive de deux molécules d’acide'],
  'chimie/acides-carboxyliques/esters-amides': [
    '!acides-carboxyliques | esters et amides sont des dérivés d’acides',
    '+chlorures-acyle | voie de synthèse rapide et totale',
    '+anhydrides-acide | voie de synthèse',
    '+amines/structure | un amide se forme à partir d’une amine',
  ],
  'chimie/acides-carboxyliques/esterification-hydrolyse': [
    '!esters-amides | la réaction forme ou détruit un ester',
    '!alcools/nomenclature-classes-alcools | le rendement dépend de la classe de l’alcool',
  ],
  'chimie/acides-carboxyliques/saponification': ['!esters-amides | on saponifie un ester', '+esterification-hydrolyse | comparer une réaction totale à un équilibre'],

  // Amines
  'chimie/amines/classes-nomenclature': ['!structure | la classe se lit sur la structure de l’atome d’azote'],
  'chimie/amines/caractere-basique-nucleophile': [
    '!classes-nomenclature | la réaction d’Hofmann fait passer d’une classe à l’autre',
    '!couples-acide-base/acides-bases-faibles | une amine est une base faible',
    '+couples-acide-base/ka-pka | comparer la basicité par le pKa',
  ],

  // Acides α-aminés
  'chimie/acides-amines/formule-generale': [
    '+acides-carboxyliques/acides-carboxyliques | le groupe –COOH',
    '+amines/structure | le groupe –NH₂',
  ],
  'chimie/acides-amines/chiralite': [
    '!formule-generale | le carbone α porte quatre groupes différents',
    '!stereochimie/carbone-asymetrique | le carbone α est asymétrique ; D et L se lisent en projection de Fischer',
  ],
  'chimie/acides-amines/caractere-amphotere': [
    '!formule-generale | un groupe acide et un groupe basique dans la même molécule',
    '!couples-acide-base/domaines-predominance | zwitterion et point isoélectrique se lisent sur les domaines de prédominance',
    '+amines/caractere-basique-nucleophile | le groupe –NH₂ est basique',
  ],
  'chimie/acides-amines/liaison-peptidique-synthese-dipeptide': [
    '!formule-generale | on relie deux acides α-aminés',
    '!acides-carboxyliques/esters-amides | la liaison peptidique est une liaison amide',
  ],

  // pH
  'chimie/ph-eau/definition-ph': ['!maths/log-exp/logarithme-decimal | pH = −log[H₃O⁺]'],
  'chimie/ph-eau/calcul-ph-solutions-acides-forts': [
    '!definition-ph | on calcule un pH',
    '!produit-ionique-eau | pour une base forte, [H₃O⁺] = Kₑ/[HO⁻]',
  ],

  // Couples acide-base
  'chimie/couples-acide-base/acides-bases-faibles': ['!ph-eau/definition-ph | un acide est faible si son pH dépasse −log c'],
  'chimie/couples-acide-base/ka-pka': ['!acides-bases-faibles | Kₐ mesure la dissociation d’un acide faible', '+ph-eau/produit-ionique-eau | Kₐ · K_b = Kₑ'],
  'chimie/couples-acide-base/coefficient-dissociation': ['!acides-bases-faibles | α mesure la dissociation partielle'],
  'chimie/couples-acide-base/domaines-predominance': ['!ka-pka | les domaines se placent de part et d’autre du pKₐ'],
  'chimie/couples-acide-base/solutions-tampons': ['!domaines-predominance | pH = pKₐ + log([A⁻]/[AH]) ; un tampon a un pH voisin du pKₐ'],

  // Dosages
  'chimie/acide-base/titrage-ph-metrique': [
    '!ph-eau/calcul-ph-solutions-acides-forts | courbe du dosage acide fort / base forte',
    '!couples-acide-base/acides-bases-faibles | dosages d’un acide faible ou d’une base faible',
  ],
  'chimie/acide-base/equivalence': ['!titrage-ph-metrique | l’équivalence se repère sur la courbe de titrage'],
  'chimie/acide-base/demi-equivalence': [
    '!equivalence | la demi-équivalence se définit par rapport à l’équivalence',
    '!couples-acide-base/ka-pka | à la demi-équivalence, pH = pKₐ',
  ],
  'chimie/acide-base/indicateurs-colores': [
    '!couples-acide-base/domaines-predominance | la zone de virage est celle où les deux formes de l’indicateur coexistent',
    '!equivalence | on choisit l’indicateur dont la zone contient le pH à l’équivalence',
  ],

  // Cinétique
  'chimie/cinetique/vitesse-volumique-formation-disparition': ['!maths/derivation/nombre-derive | la vitesse est une dérivée, lue comme coefficient directeur d’une tangente'],
  'chimie/cinetique/temps-demi-reaction': ['+vitesse-volumique-formation-disparition | lecture de la même courbe d’évolution'],
  'chimie/cinetique/facteurs-cinetiques': ['+vitesse-volumique-formation-disparition | comparer des vitesses selon les conditions'],

  // ═══════════════════════════════ INFORMATIQUE ═══════════════════════════════
  'informatique/architecture/securite-informatique': ['+logiciels-systeme-application | antivirus et pare-feu sont des logiciels'],
  'informatique/tableur/fonctions-avancees': ['+references-relatives-absolues | recopier une formule suppose de choisir le bon type de référence'],
  'informatique/reseaux/adressage-ipv4': ['+topologies-equipements-reseau | situer les adresses dans un réseau'],
  'informatique/reseaux/configuration-reseau-local': [
    '!topologies-equipements-reseau | on configure des équipements reliés selon une topologie',
    '!adressage-ipv4 | on attribue des adresses et un masque',
  ],
  'informatique/merise/modele-conceptuel-donnees': ['!systeme-information | le MCD modélise les données d’un système d’information'],
  'informatique/merise/modele-logique-donnees': ['!modele-conceptuel-donnees | le MLD se déduit du MCD par des règles de passage'],
  'informatique/bases-de-donnees/requetes-ddl': [
    '!merise/modele-logique-donnees | on crée les tables, clés primaires et étrangères du MLD',
    '+sgbd | les requêtes s’exécutent dans un SGBD',
  ],
  'informatique/bases-de-donnees/requetes-dml-interrogation': [
    '!merise/modele-logique-donnees | les jointures suivent les clés étrangères',
    '+requetes-ddl | savoir comment les tables ont été créées',
  ],
  'informatique/algorithmique/tableaux-unidimensionnels': ['!structures-controle | un tableau se parcourt avec une boucle'],
  'informatique/algorithmique/enregistrements': ['+tableaux-unidimensionnels | tableaux d’enregistrements'],
  'informatique/algorithmique/algorithmes-recherche-sequentielle': ['!tableaux-unidimensionnels | on recherche dans un tableau'],
  'informatique/algorithmique/extremums-tri-insertion': ['!tableaux-unidimensionnels | on cherche un extremum ou on trie un tableau'],
  'informatique/programmation-c/types-donnees': ['+structure-programme-c | les déclarations se placent dans un programme'],
  'informatique/programmation-c/entrees-sorties': ['!types-donnees | les formats %d, %f, %c dépendent du type'],
  'informatique/programmation-c/implementation-structures-controle-tableaux': [
    '!algorithmique/tableaux-unidimensionnels | les tableaux C traduisent les tableaux algorithmiques, parcourus par les structures de contrôle (déjà requises par les tableaux)',
    '!types-donnees | chaque variable et chaque tableau est déclaré avec un type',
    '+entrees-sorties | lire et afficher les données',
  ],
  'informatique/programmation-c/compilation': ['!structure-programme-c | on compile un programme complet'],

  // ═══════════════════════════════ SVTEEHB ═══════════════════════════════
  'svt/echanges-cellulaires/plasmolyse': ['!osmose | la plasmolyse résulte d’une sortie d’eau par osmose'],
  'svt/echanges-cellulaires/turgescence': ['!osmose | la turgescence résulte d’une entrée d’eau par osmose', '~plasmolyse | phénomènes inverses'],
  'svt/echanges-cellulaires/diffusion-transport-actif': ['~osmose | deux modes de passage à travers la membrane'],
  'svt/genetique/monohybridisme-dihybridisme': ['!meiose-fecondation | les proportions s’expliquent par la séparation des allèles à la méiose et leur réunion à la fécondation'],
  'svt/genetique/arbres-genealogiques': ['!monohybridisme-dihybridisme | dominance, récessivité et transmission d’un gène'],
  'svt/genetique/maladies-geniques-chromosomiques': [
    '!meiose-fecondation | les anomalies chromosomiques naissent d’erreurs de méiose',
    '+arbres-genealogiques | déterminer la transmission d’une maladie génique',
  ],
  'svt/neurophysiologie/genese-propagation-message-nerveux': [
    '!neurone-synapse | le message naît et se propage le long du neurone',
    '!echanges-cellulaires/diffusion-transport-actif | le potentiel de repos dépend de la pompe Na⁺/K⁺ et des diffusions d’ions',
  ],
  'svt/neurophysiologie/transmission-synaptique': ['!genese-propagation-message-nerveux | l’arrivée du potentiel d’action déclenche la libération du neurotransmetteur'],
  'svt/neurophysiologie/effets-substances-psychoactives': ['!transmission-synaptique | ces substances agissent au niveau des synapses'],
  'svt/immunologie/immunite-innee-adaptative': ['!soi-non-soi | la réponse immunitaire reconnaît le non-soi'],
  'svt/immunologie/allergies': ['!immunite-innee-adaptative | une allergie est une réponse immunitaire excessive'],
  'svt/immunologie/maladies-auto-immunes': ['!immunite-innee-adaptative | réponse dirigée contre le soi'],
  'svt/immunologie/vih-sida': ['!immunite-innee-adaptative | le VIH détruit les lymphocytes T4'],
  'svt/immunologie/vaccination-serotherapie': ['!immunite-innee-adaptative | mémoire immunitaire et anticorps'],
  'svt/glycemie-reproduction/regulation-fonctions-sexuelles-maitrise-reproduction': ['~regulation-hormonale-glycemie-diabetes | deux régulations hormonales par rétrocontrôle'],
  'svt/geologie/prevention-catastrophes': ['!risques-geologiques-climatiques-cameroun | on prévient des risques identifiés'],
  'svt/biotechnologies/recyclage-dechets': ['+echanges-cellulaires/respiration-cellulaire-fermentations | compostage et biogaz reposent sur des métabolismes microbiens'],
  'svt/biotechnologies/fermentation-conservation-aliments-saison': ['!echanges-cellulaires/respiration-cellulaire-fermentations | les aliments fermentés reposent sur le mécanisme de la fermentation'],

  // ═══════════════════════════════ PHILOSOPHIE ═══════════════════════════════
  // La méthode n'est pas requise pour comprendre une notion. Elle est utile pour la production finale (dissertation).
  'philosophie/philosophie-africaine/grands-courants': ['+evolution-historique | situer les courants dans le temps', '+methodologie/techniques-dissertation | production finale'],
  'philosophie/philosophie-africaine/vivre-ensemble-gouvernance': [
    '+grands-courants | les positions s’appuient sur les courants',
    '~politique/pouvoir | même question du pouvoir et de la gouvernance',
    '+methodologie/techniques-dissertation | production finale',
  ],
  'philosophie/methodologie/techniques-etude-texte': ['~techniques-dissertation | deux épreuves qui partagent l’analyse et l’argumentation'],
  'philosophie/conscience/portee-limites-conscience': ['+methodologie/techniques-dissertation | production finale'],
  'philosophie/conscience/apports-critiques-psychanalyse': [
    '!portee-limites-conscience | l’hypothèse de l’inconscient se comprend à partir des limites de la conscience',
    '+methodologie/techniques-dissertation | production finale',
  ],
  'philosophie/liberte/reconnaissance-autrui': ['+methodologie/techniques-dissertation | production finale'],
  'philosophie/liberte/doctrines-morales': ['~reconnaissance-autrui | la morale règle le rapport à autrui', '+methodologie/techniques-dissertation | production finale'],
  'philosophie/politique/etat': ['+methodologie/techniques-dissertation | production finale'],
  'philosophie/politique/droit': ['+methodologie/techniques-dissertation | production finale'],
  'philosophie/politique/justice': ['+droit | distinguer le juste et le légal', '+methodologie/techniques-dissertation | production finale'],
  'philosophie/politique/pouvoir': ['+etat | le pouvoir politique s’exerce dans l’État', '+methodologie/techniques-dissertation | production finale'],
  'philosophie/politique/exercice-liberte-individuelle': [
    '+etat | la liberté s’exerce face à l’État',
    '+droit | la loi garantit et limite la liberté',
    '+methodologie/techniques-dissertation | production finale',
  ],
};

const FORCES: Record<string, { force: ForcePrerequis; certitude: Prerequis['certitude'] }> = {
  '!': { force: 'indispensable', certitude: 'etablie' },
  '+': { force: 'utile', certitude: 'etablie' },
  '~': { force: 'complementaire', certitude: 'etablie' },
  '?': { force: 'utile', certitude: 'incertaine' },
};

function resoudre(de: string, cible: string): string {
  const [subject, chapter] = de.split('/');
  const parts = cible.split('/');
  if (parts.length === 1) return `${subject}/${chapter}/${cible}`;
  if (parts.length === 2) return `${subject}/${cible}`;
  return cible;
}

function lire(de: string, brut: string): Prerequis {
  const [tete, ...reste] = brut.split(' | ');
  const prefixe = tete[0];
  const f = FORCES[prefixe];
  if (!f) throw new Error(`Préfixe inconnu dans « ${brut} » (${de})`);
  return { de, requiert: resoudre(de, tete.slice(1).trim()), ...f, justification: reste.join(' | ').trim() };
}

export const PREREQUIS: Prerequis[] = Object.entries(BRUT).flatMap(([de, liste]) => liste.map((b) => lire(de, b)));

// ─── Requêtes ──────────────────────────────────────────────────────────────────

/** Une arête bloque-t-elle (indispensable ET établie) ? Les arêtes incertaines ne bloquent jamais. */
export const estBloquant = (p: Prerequis) => p.force === 'indispensable' && p.certitude === 'etablie';

/** Arêtes orientées (indispensables et utiles) : celles qui suggèrent ou imposent un ordre. */
export const estOriente = (p: Prerequis) => p.force !== 'complementaire';

export const prerequisDirects = (key: string, filtre: (p: Prerequis) => boolean = estOriente): Prerequis[] =>
  PREREQUIS.filter((p) => p.de === key && filtre(p));

export const dependantsDirects = (key: string, filtre: (p: Prerequis) => boolean = estOriente): Prerequis[] =>
  PREREQUIS.filter((p) => p.requiert === key && filtre(p));

/** Sous-chapitres complémentaires (sans ordre), dans les deux sens. */
export const complementaires = (key: string): string[] =>
  PREREQUIS.filter((p) => p.force === 'complementaire' && (p.de === key || p.requiert === key)).map((p) => (p.de === key ? p.requiert : p.de));

/**
 * Cherche un cycle dans des arêtes orientées. Renvoie le chemin du cycle (A → B → … → A) ou null.
 * Fonction pure : sert au test et à tout futur ajout d'arêtes.
 */
export function detecterCycle(aretes: Pick<Prerequis, 'de' | 'requiert'>[]): string[] | null {
  const succ = new Map<string, string[]>();
  for (const a of aretes) succ.set(a.de, [...(succ.get(a.de) ?? []), a.requiert]);
  const etat = new Map<string, 1 | 2>();
  const pile: string[] = [];
  const visiter = (n: string): string[] | null => {
    etat.set(n, 1);
    pile.push(n);
    for (const m of succ.get(n) ?? []) {
      if (etat.get(m) === 1) return [...pile.slice(pile.indexOf(m)), m];
      if (!etat.has(m)) {
        const c = visiter(m);
        if (c) return c;
      }
    }
    pile.pop();
    etat.set(n, 2);
    return null;
  };
  for (const n of [...succ.keys()].sort()) {
    if (!etat.has(n)) {
      const c = visiter(n);
      if (c) return c;
    }
  }
  return null;
}

/** Tous les prérequis (transitifs) d'un sous-chapitre selon un filtre d'arêtes. */
export function prerequisTransitifs(key: string, filtre: (p: Prerequis) => boolean = estBloquant): Set<string> {
  const vus = new Set<string>();
  const file = [key];
  while (file.length) {
    const n = file.pop()!;
    for (const p of prerequisDirects(n, filtre)) {
      if (!vus.has(p.requiert)) {
        vus.add(p.requiert);
        file.push(p.requiert);
      }
    }
  }
  return vus;
}

/** Ordre du référentiel (matière, chapitre, sous-chapitre), pour des résultats stables. */
const RANG = new Map(listSubChapters().map((sc, i) => [sc.key, i]));
const parRang = (a: string, b: string) => (RANG.get(a) ?? Infinity) - (RANG.get(b) ?? Infinity);

/**
 * Profondeur de chaque sous-chapitre dans le graphe bloquant : 0 = aucun prérequis indispensable.
 * Des sous-chapitres de même profondeur n'ont aucune dépendance obligatoire entre eux : l'élève choisit l'ordre.
 */
export function profondeurs(): Map<string, number> {
  const memo = new Map<string, number>();
  const prof = (k: string): number => {
    const m = memo.get(k);
    if (m !== undefined) return m;
    const ps = prerequisDirects(k, estBloquant);
    const v = ps.length === 0 ? 0 : 1 + Math.max(...ps.map((p) => prof(p.requiert)));
    memo.set(k, v);
    return v;
  };
  for (const k of RANG.keys()) prof(k);
  return memo;
}

/**
 * Niveaux d'une matière (ou de tout le référentiel) : chaque niveau regroupe des sous-chapitres qu'on peut aborder
 * dans n'importe quel ordre une fois les niveaux précédents travaillés. Les prérequis d'une autre matière comptent.
 */
export function niveaux(subjectId?: SubjectId): string[][] {
  const p = profondeurs();
  const cles = listSubChapters(subjectId).map((sc) => sc.key);
  const out: string[][] = [];
  for (const k of cles) (out[p.get(k)!] ??= []).push(k);
  return out.filter(Boolean).map((n) => n.sort(parRang));
}

/** Un ordre possible qui respecte toutes les arêtes bloquantes (stable : profondeur, puis ordre du référentiel). */
export function ordreTopologique(subjectId?: SubjectId): string[] {
  return niveaux(subjectId).flat();
}

/**
 * Prérequis indispensables (directs et transitifs) qui ne sont pas encore acquis, du plus fondamental au plus proche.
 * `acquis` est fourni par l'appelant (la phase C décidera ce qui compte comme acquis) : rien n'est lu ici.
 */
export function manquants(key: string, acquis: ReadonlySet<string>): string[] {
  const p = profondeurs();
  return [...prerequisTransitifs(key)].filter((k) => !acquis.has(k)).sort((a, b) => p.get(a)! - p.get(b)! || parRang(a, b));
}

/** Sous-chapitres non acquis dont tous les prérequis indispensables sont acquis : l'élève peut les aborder librement. */
export function accessibles(acquis: ReadonlySet<string>, subjectId?: SubjectId): string[] {
  return listSubChapters(subjectId)
    .map((sc) => sc.key)
    .filter((k) => !acquis.has(k) && prerequisDirects(k, estBloquant).every((p) => acquis.has(p.requiert)));
}

/** Vrai si la clé désigne un sous-chapitre du référentiel. */
export const estSousChapitre = (key: string) => findSubChapter(key) !== undefined;

/**
 * Prérequis relevés dans les cours lors de la cartographie de l'étape 2 (PREREQUIS_MOBILISES) mais non retenus dans
 * le graphe, avec la raison. Chaque prérequis relevé est soit atteint par le graphe, soit écarté ici : rien n'est
 * oublié en silence.
 */
export const MOBILISES_NON_RETENUS: Record<string, Record<string, string>> = {
  'maths-integrales': {
    'maths/log-exp/logarithme-neperien':
      'Les primitives de 1/x et de u′/u sont une conséquence de la définition de ln, pas une condition pour comprendre les primitives. Le lien est gardé dans l’autre sens (ln → primitives, incertain) ; le garder aussi dans ce sens créerait un cycle.',
    'maths/log-exp/fonction-exponentielle':
      'Les primitives de eˣ et de u′eᵘ enrichissent le tableau des primitives usuelles sans être nécessaires pour comprendre la notion de primitive. exp dépend de ln, qui dépend (lien incertain) des primitives : ce lien créerait un cycle.',
  },
};

/**
 * Chapitres où les dépendances indispensables forment une simple chaîne qui suit l'ordre du programme.
 * Le test les refuse par défaut, pour empêcher un enchaînement mécanique. Ces chapitres ont été vérifiés lien par
 * lien : chaque maillon est une vraie dépendance, déjà justifiée dans les arêtes ci-dessus.
 */
export const CHAINES_VERIFIEES: Record<string, string> = {
  'maths/barycentres': 'La réduction d’une somme pondérée fait apparaître le barycentre, et une ligne de niveau se détermine par cette réduction.',
  'maths/similitudes': 'Une similitude se définit à partir des isométries, et son écriture complexe suppose la transformation déjà définie.',
  'chimie/amines': 'La classe d’une amine se lit sur sa structure, et la réaction d’Hofmann fait passer d’une classe à l’autre.',
  'informatique/merise': 'Le MCD modélise un système d’information, et le MLD se déduit du MCD par des règles de passage.',
  'svt/neurophysiologie': 'Le message nerveux naît dans le neurone, la transmission synaptique est déclenchée par son arrivée, et les substances psychoactives agissent sur cette transmission.',
};
