/*
 * MHÉVORA — vidéos 02 et 04 (reprise du personnage du film 01) : décor et personnage (élève fictive, dessinée).
 * Une seule scène « monde » (1600 × 2200) sert à tous les plans : continuité garantie
 * (même tenue, même coiffure, même bureau). Couches : fond (flou), élève, bureau, premier plan.
 * API : Eleve.build(root) puis Eleve.pose(P) à chaque image.
 */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const SKIN = '#8A5533', SKIN_D = '#6B3F25', SKIN_L = '#A56A44', SKIN_LL = '#B97B52';
  const HAIR = '#171010', HAIR_L = '#2E2220';
  const BLOUSE = '#9CD3F5', BLOUSE_D = '#6DB6E8', BLOUSE_DD = '#4A9AD6';

  // ---------- Fond : mur, fenêtre de nuit (lumières de la ville), étagère ----------
  const BG = `
  <svg viewBox="0 0 1600 2200" width="1600" height="2200">
    <defs>
      <linearGradient id="wallG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22344F"/><stop offset=".55" stop-color="#2C4060"/><stop offset="1" stop-color="#3A4A63"/></linearGradient>
      <radialGradient id="lampWall" cx=".82" cy=".55" r=".55"><stop offset="0" stop-color="#FFB873" stop-opacity=".55"/><stop offset="1" stop-color="#FFB873" stop-opacity="0"/></radialGradient>
      <linearGradient id="nightG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1B33"/><stop offset=".7" stop-color="#1D3557"/><stop offset="1" stop-color="#3B4D6B"/></linearGradient>
    </defs>
    <rect width="1600" height="2200" fill="url(#wallG)"/>
    <rect width="1600" height="2200" fill="url(#lampWall)"/>
    <!-- fenêtre -->
    <rect x="200" y="330" width="470" height="640" rx="10" fill="#14233A"/>
    <rect x="224" y="354" width="422" height="592" rx="6" fill="url(#nightG)"/>
    <g id="cityLights">
      ${Array.from({ length: 34 }, (_, i) => { const r = (k) => { const x = Math.sin(i * 91.7 + k * 47.3) * 9753.1; return x - Math.floor(x); }; return `<circle cx="${240 + r(1) * 390}" cy="${700 + r(2) * 230}" r="${5 + r(3) * 14}" fill="${r(4) > .45 ? '#FFC98F' : '#9FD2F7'}" opacity="${.35 + r(5) * .5}"/>`; }).join('')}
    </g>
    <path d="M224 860 C 300 830 380 845 446 820 C 520 800 590 830 646 815 L646 946 L224 946 Z" fill="#0B1626" opacity=".9"/>
    <rect x="428" y="354" width="14" height="592" fill="#14233A"/>
    <rect x="200" y="640" width="470" height="12" fill="#14233A"/>
    <path d="M190 330 L210 980 L250 980 L238 330 Z M680 330 L660 980 L700 980 L712 330 Z" fill="#E9853A" opacity=".55"/>
    <!-- étagère + livres -->
    <rect x="1020" y="560" width="420" height="22" rx="6" fill="#1A2A42"/>
    <g>
      <rect x="1050" y="430" width="38" height="130" rx="4" fill="#E9853A"/><rect x="1092" y="450" width="30" height="110" rx="4" fill="#6CC0F2"/>
      <rect x="1126" y="420" width="44" height="140" rx="4" fill="#F4EDE3"/><rect x="1174" y="444" width="34" height="116" rx="4" fill="#3A5478"/>
      <rect x="1240" y="470" width="120" height="90" rx="10" fill="#FFC48F" opacity=".85"/>
    </g>
    <!-- horloge : 23 h 45 -->
    <g transform="translate(1385 800)"><circle r="56" fill="#EFE6DA" opacity=".92"/><circle r="56" fill="none" stroke="#1A2A42" stroke-width="7"/>
      <g stroke="#9AA6B6" stroke-width="4" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => `<path d="M0 -46 L0 -39" transform="rotate(${i * 30})"/>`).join('')}</g>
      <path d="M0 6 L0 -28" stroke="#13243A" stroke-width="7" stroke-linecap="round" transform="rotate(-7.5)"/>
      <path d="M0 6 L0 -42" stroke="#13243A" stroke-width="4" stroke-linecap="round" transform="rotate(-90)"/><circle r="5" fill="#E9853A"/></g>
    <!-- calendrier -->
    <rect x="1080" y="700" width="200" height="230" rx="10" fill="#EFE6DA" opacity=".9"/><rect x="1080" y="700" width="200" height="50" rx="10" fill="#E9853A" opacity=".9"/>
    <g fill="#9AA6B6" opacity=".7">${Array.from({ length: 20 }, (_, i) => `<rect x="${1098 + (i % 5) * 36}" y="${770 + Math.floor(i / 5) * 36}" width="22" height="18" rx="3"/>`).join('')}</g>
  </svg>`;

  // ---------- Élève : buste, tête (derrière le bureau) ----------
  const CHAR = `
  <svg viewBox="0 0 1600 2200" width="1600" height="2200" overflow="visible">
    <defs>
      <linearGradient id="blouseG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${BLOUSE_D}"/><stop offset=".55" stop-color="${BLOUSE}"/><stop offset="1" stop-color="#BFE3FA"/></linearGradient>
      <linearGradient id="faceG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${SKIN_D}"/><stop offset=".35" stop-color="${SKIN}"/><stop offset=".8" stop-color="${SKIN_L}"/><stop offset="1" stop-color="${SKIN_LL}"/></linearGradient>
      <linearGradient id="neckG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4E2D1A"/><stop offset=".5" stop-color="${SKIN_D}"/><stop offset="1" stop-color="${SKIN}"/></linearGradient>
      <radialGradient id="rimCool" cx="0" cy=".5" r=".6"><stop offset="0" stop-color="#9FD2F7" stop-opacity=".35"/><stop offset="1" stop-color="#9FD2F7" stop-opacity="0"/></radialGradient>
      <clipPath id="eyeClipL"><path d="M726 896 C 738 880 770 879 784 893 C 770 905 740 907 726 896 Z"/></clipPath>
      <clipPath id="eyeClipR"><path d="M816 893 C 830 879 862 880 874 896 C 860 907 830 905 816 893 Z"/></clipPath>
    </defs>
    <g id="torso">
      <path d="M520 1560 C 520 1300 560 1170 690 1130 C 730 1118 760 1112 800 1112 C 840 1112 870 1118 910 1130 C 1040 1170 1080 1300 1080 1560 Z" fill="url(#blouseG)"/>
      <path d="M690 1130 C 640 1150 600 1190 580 1250" stroke="${BLOUSE_DD}" stroke-width="5" fill="none" opacity=".5"/>
      <path d="M800 1180 L800 1560" stroke="${BLOUSE_D}" stroke-width="4" opacity=".6"/>
      <circle cx="800" cy="1260" r="7" fill="#F4F8FB"/><circle cx="800" cy="1360" r="7" fill="#F4F8FB"/><circle cx="800" cy="1460" r="7" fill="#F4F8FB"/>
    </g>
    <g id="neckG2">
      <path d="M752 1000 L752 1118 C 770 1150 830 1150 848 1118 L848 1000 Z" fill="url(#neckG)"/>
    </g>
    <path id="collar" d="M735 1112 C 760 1122 780 1150 800 1186 C 820 1150 840 1122 865 1112 L905 1130 C 880 1160 850 1200 800 1222 C 750 1200 720 1160 695 1130 Z" fill="#F7FAFC"/>
    <path d="M800 1186 L760 1214 M800 1186 L840 1214" stroke="#DCE6EE" stroke-width="3"/>
    <g id="head">
      <!-- chignon (tresses ramenées) -->
      <g id="bun"><ellipse cx="800" cy="700" rx="98" ry="74" fill="${HAIR}"/>
        <path d="M720 700 C 760 660 840 660 880 700 M730 725 C 770 690 830 690 870 725 M745 680 C 780 655 820 655 855 680" stroke="${HAIR_L}" stroke-width="7" fill="none" stroke-linecap="round"/></g>
      <!-- oreilles + boucles -->
      <ellipse cx="690" cy="905" rx="20" ry="36" fill="${SKIN_D}"/><ellipse cx="910" cy="905" rx="20" ry="36" fill="${SKIN_L}"/>
      <circle id="earL" cx="688" cy="946" r="7" fill="#F1BE68"/><circle id="earR" cx="912" cy="946" r="7" fill="#F1BE68"/>
      <!-- visage -->
      <path id="face" d="M692 880 C 690 800 736 752 800 752 C 864 752 910 800 908 880 C 906 952 878 1006 842 1030 C 822 1043 778 1043 758 1030 C 722 1006 694 952 692 880 Z" fill="url(#faceG)"/>
      <path d="M692 880 C 690 800 736 752 800 752 C 864 752 910 800 908 880 C 906 952 878 1006 842 1030 C 822 1043 778 1043 758 1030 C 722 1006 694 952 692 880 Z" fill="url(#rimCool)"/>
      <!-- cheveux : nattes plaquées vers l'arrière -->
      <path d="M688 880 C 676 778 726 704 800 700 C 874 704 924 778 912 880 C 904 838 886 806 862 792 C 838 780 818 776 800 776 C 782 776 762 780 738 792 C 714 806 696 838 688 880 Z" fill="${HAIR}"/>
      <g stroke="${HAIR_L}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="8 6" opacity=".95">
        <path d="M704 846 C 712 790 740 748 774 722"/><path d="M736 800 C 748 766 768 740 788 718"/><path d="M800 778 L800 712"/>
        <path d="M864 800 C 852 766 832 740 812 718"/><path d="M896 846 C 888 790 860 748 826 722"/>
      </g>
      <path d="M742 786 C 770 774 830 774 858 786" stroke="#3A2A27" stroke-width="3" fill="none" opacity=".6"/>
      <!-- sourcils -->
      <path id="browL" d="M722 862 C 738 846 764 842 786 850 C 768 850 744 854 724 868 Z" fill="${HAIR}"/>
      <path id="browR" d="M814 850 C 836 842 862 846 878 862 L876 868 C 856 854 832 850 814 850 Z" fill="${HAIR}"/>
      <!-- yeux -->
      <g id="eyeL"><path d="M726 896 C 738 880 770 879 784 893 C 770 905 740 907 726 896 Z" fill="#E6D9CC"/>
        <g clip-path="url(#eyeClipL)"><g id="irisL"><circle cx="755" cy="893" r="13" fill="#2B1810"/><circle cx="755" cy="893" r="13" fill="none" stroke="#120806" stroke-width="2"/><circle cx="755" cy="893" r="5.5" fill="#0C0605"/><circle cx="759" cy="889" r="3" fill="#fff" opacity=".9"/></g>
          <path id="lidL" d="" fill="${SKIN}"/></g>
        <path id="lashL" d="" stroke="#120B0A" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M730 899 C 744 907 768 906 782 897" stroke="#5A3220" stroke-width="2" fill="none" opacity=".6"/></g>
      <g id="eyeR"><path d="M816 893 C 830 879 862 880 874 896 C 860 907 830 905 816 893 Z" fill="#E6D9CC"/>
        <g clip-path="url(#eyeClipR)"><g id="irisR"><circle cx="845" cy="893" r="13" fill="#2B1810"/><circle cx="845" cy="893" r="13" fill="none" stroke="#120806" stroke-width="2"/><circle cx="845" cy="893" r="5.5" fill="#0C0605"/><circle cx="849" cy="889" r="3" fill="#fff" opacity=".9"/></g>
          <path id="lidR" d="" fill="${SKIN_L}"/></g>
        <path id="lashR" d="" stroke="#120B0A" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M818 897 C 832 906 856 907 870 899" stroke="#5A3220" stroke-width="2" fill="none" opacity=".6"/></g>
      <!-- nez -->
      <path d="M788 902 C 786 924 782 940 778 950" stroke="${SKIN_D}" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>
      <path d="M778 958 C 784 952 792 954 794 960 M806 960 C 808 954 816 952 822 958" stroke="#4A2717" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".75"/>
      <path d="M774 956 C 770 966 780 972 790 968 C 796 974 804 974 810 968 C 820 972 830 966 826 956" stroke="${SKIN_D}" stroke-width="3" fill="none" opacity=".6"/>
      <ellipse cx="804" cy="948" rx="8" ry="5" fill="${SKIN_LL}" opacity=".5"/>
      <!-- joues -->
      <ellipse cx="736" cy="948" rx="30" ry="16" fill="#C0583C" opacity=".12"/><ellipse cx="866" cy="948" rx="30" ry="16" fill="#E07A4F" opacity=".16"/>
      <!-- bouche -->
      <g id="mouth"><path id="lipU" d="" fill="#5B2A1D"/><path id="lipD" d="" fill="#73372A"/><path id="mouthIn" d="" fill="#2A0E0A"/><path id="lipHi" d="" fill="#9A5544" opacity=".55"/></g>
      <!-- ombre du menton -->
      <path d="M760 1031 C 780 1046 820 1046 840 1031" stroke="#4E2D1A" stroke-width="5" fill="none" opacity=".35"/>
    </g>
  </svg>`;

  // ---------- Bureau, cahier, manuel, téléphone, lampe, bras et mains ----------
  const DESK = `
  <svg viewBox="0 0 1600 2200" width="1600" height="2200" overflow="visible">
    <defs>
      <linearGradient id="deskG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B7794C"/><stop offset=".35" stop-color="#C98A5A"/><stop offset="1" stop-color="#9A6038"/></linearGradient>
      <radialGradient id="pool" cx=".72" cy=".25" r=".6"><stop offset="0" stop-color="#FFD7A6" stop-opacity=".55"/><stop offset="1" stop-color="#FFD7A6" stop-opacity="0"/></radialGradient>
      <linearGradient id="armG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${SKIN_D}"/><stop offset=".6" stop-color="${SKIN}"/><stop offset="1" stop-color="${SKIN_L}"/></linearGradient>
      <radialGradient id="phoneLight"><stop offset="0" stop-color="#BFE3FA" stop-opacity=".8"/><stop offset="1" stop-color="#BFE3FA" stop-opacity="0"/></radialGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
    </defs>
    <path d="M0 1480 L1600 1480 L1600 2200 L0 2200 Z" fill="url(#deskG)"/>
    <rect x="0" y="1480" width="1600" height="14" fill="#D9A273"/>
    <path d="M0 1480 L1600 1480 L1600 2200 L0 2200 Z" fill="url(#pool)"/>
    <!-- lampe (droite) -->
    <g><ellipse cx="1370" cy="1560" rx="110" ry="26" fill="#13243A"/><path d="M1370 1555 L1420 1260 L1300 1120" stroke="#13243A" stroke-width="18" fill="none" stroke-linecap="round"/>
      <path d="M1210 1070 L1360 1050 L1350 1140 L1250 1160 Z" fill="#E9853A"/><ellipse cx="1300" cy="1152" rx="56" ry="12" fill="#FFF1D6" transform="rotate(-8 1300 1152)"/></g>
    <!-- manuel de maths ouvert (gauche) -->
    <g transform="translate(250 1560) rotate(-8)">
      <path d="M0 10 L230 0 L240 300 L6 312 Z" fill="#F7F1E8"/><path d="M230 0 L460 12 L452 318 L240 300 Z" fill="#FBF7F0"/>
      <path d="M232 0 L242 300" stroke="#D8CBB8" stroke-width="4"/>
      <text x="30" y="60" font-family="Inter" font-weight="800" font-size="24" fill="#2A8DD0">Chapitre 3</text>
      <text x="30" y="92" font-family="Inter" font-weight="700" font-size="22" fill="#34475F">Suites numériques</text>
      <g stroke="#B8C3CF" stroke-width="5" stroke-linecap="round"><path d="M30 130 L200 128 M30 156 L190 154 M30 182 L205 180 M30 208 L170 207 M262 60 L430 64 M262 86 L420 90 M262 112 L432 116 M262 150 L400 153 M262 176 L430 180 M262 202 L415 206"/></g>
      <rect x="262" y="226" width="160" height="56" rx="6" fill="#DDEFFC"/>
    </g>
    <!-- cahier de brouillon ouvert (droite, sous la lampe) -->
    <g transform="translate(1150 1600) rotate(9)">
      <rect x="0" y="0" width="300" height="230" rx="6" fill="#F6F1E7"/><path d="M150 0 L150 230" stroke="#D9CFC2" stroke-width="4"/>
      <g stroke="#C9E4F7" stroke-width="2">${Array.from({ length: 7 }, (_, i) => `<path d="M12 ${30 + i * 28} L140 ${30 + i * 28} M160 ${30 + i * 28} L290 ${30 + i * 28}"/>`).join('')}</g>
      <g stroke="#6B7383" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"><path d="M20 26 C 40 20 60 30 90 24 M20 54 C 50 50 80 58 120 52 M24 82 C 50 78 70 86 100 80 M170 26 C 200 22 230 30 270 24 M170 54 C 190 50 210 58 240 52"/></g>
    </g>
    <!-- cahier ouvert (centre) : coordonnées de page 0..640 × 0..420 -->
    <g id="notebook" transform="translate(560 1540) scale(1 .86)">
      <rect x="-8" y="6" width="656" height="430" rx="10" fill="#000" opacity=".18" filter="url(#soft)"/>
      <g id="nbLeft"><rect x="0" y="0" width="320" height="420" rx="6" fill="#FFFDF8"/>
        <g stroke="#C9E4F7" stroke-width="2">${Array.from({ length: 12 }, (_, i) => `<path d="M16 ${46 + i * 32} L306 ${46 + i * 32}"/>`).join('')}</g>
        <path d="M46 0 L46 420" stroke="#F3B7B0" stroke-width="2"/></g>
      <g id="nbRight"><rect x="320" y="0" width="320" height="420" rx="6" fill="#FFFEFB"/>
        <g stroke="#C9E4F7" stroke-width="2">${Array.from({ length: 12 }, (_, i) => `<path d="M334 ${46 + i * 32} L626 ${46 + i * 32}"/>`).join('')}</g></g>
      <path id="nbSpine" d="M320 0 L320 420" stroke="#D9CFC2" stroke-width="5"/>
      <g id="nbText"></g>
      <g id="nbCover" opacity="0"><rect x="320" y="0" width="324" height="422" rx="10" fill="#2A6FB0"/><rect x="320" y="0" width="22" height="422" fill="#1F5A92"/>
        <rect x="392" y="120" width="200" height="96" rx="10" fill="#F7FAFC"/><text x="492" y="160" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="34" fill="#13243A">Maths</text>
        <text x="492" y="196" text-anchor="middle" font-family="Caveat" font-weight="600" font-size="24" fill="#34475F">Cours · Tle C</text></g>
      <g id="nbFlip" opacity="0"><g id="flipPage"><rect x="320" y="0" width="320" height="420" rx="6" fill="#FFFEFB"/>
          <g stroke="#C9E4F7" stroke-width="2">${Array.from({ length: 12 }, (_, i) => `<path d="M334 ${46 + i * 32} L626 ${46 + i * 32}"/>`).join('')}</g></g>
        <g id="flipCover" opacity="0"><rect x="320" y="0" width="324" height="422" rx="10" fill="#2A6FB0"/><rect x="320" y="0" width="22" height="422" fill="#1F5A92"/></g>
        <rect id="flipShade" x="320" y="0" width="320" height="420" rx="6" fill="#13243A" opacity="0"/></g>
    </g>
    <!-- feuille d'exercice (arrive en scène 2) : coordonnées 0..540 × 0..500 -->
    <g id="sheet" transform="translate(610 2400) scale(1 .86)">
      <rect x="-6" y="8" width="552" height="508" rx="6" fill="#000" opacity=".2" filter="url(#soft)"/>
      <rect x="0" y="0" width="540" height="500" rx="4" fill="#FFFFFF"/>
      <path d="M420 0 L420 500" stroke="#F3B7B0" stroke-width="2"/>
      <g id="shText"></g><g id="shDraw" fill="none" stroke-linecap="round"></g>
    </g>
    <!-- gomme -->
    <g id="gomme" transform="translate(640 1950) rotate(-8)"><rect x="-34" y="-16" width="68" height="32" rx="6" fill="#F4EDE3"/><rect x="-34" y="-16" width="28" height="32" rx="6" fill="#6CC0F2"/></g>
    <!-- téléphone posé -->
    <circle id="phLight" cx="1180" cy="1700" r="260" fill="url(#phoneLight)" opacity="0"/>
    <g id="deskPhone" transform="translate(1180 1700) rotate(-10)">
      <rect x="-80" y="-150" width="160" height="300" rx="28" fill="#0E1826"/>
      <rect id="dpScreen" x="-70" y="-140" width="140" height="280" rx="22" fill="#18263B"/>
      <g id="dpNotif" opacity="0"><rect x="-64" y="-110" width="128" height="54" rx="14" fill="#F7FAFC"/><circle cx="-40" cy="-83" r="13" fill="#3DB88B"/><rect x="-20" y="-94" width="70" height="8" rx="4" fill="#34475F"/><rect x="-20" y="-78" width="50" height="7" rx="3" fill="#9AA6B6"/></g>
      <g id="dpApp" opacity="0"><rect x="-70" y="-140" width="140" height="280" rx="22" fill="#FBF8F3"/><rect x="-56" y="-118" width="112" height="56" rx="12" fill="#43A9EA"/><g fill="#EADFD1">${Array.from({ length: 6 }, (_, i) => `<rect x="${-56 + (i % 2) * 60}" y="${-48 + Math.floor(i / 2) * 50}" width="52" height="42" rx="8"/>`).join('')}</g></g>
    </g>
    <!-- bras droit de l'élève (à gauche de l'image) : manche courte, bras, avant-bras, main qui tient le crayon -->
    <path id="armRmid" fill="${SKIN_D}"/><path id="armRlo" fill="${SKIN}"/><path id="armRup" fill="${BLOUSE_D}"/>
    <g id="handR">
      <g id="pencil"><path d="M-24 -84 L-18 -66 L36 44 L46 38 L-8 -72 Z" fill="#F2B544"/><path d="M-24 -84 L-14 -64 L-6 -70 Z" fill="#E9CFA5"/><path d="M-24 -84 L-20 -76 L-17 -79 Z" fill="#2B2B2B"/><path d="M36 44 L46 38 L54 52 L44 58 Z" fill="#E77F8E"/></g>
      <g id="marker" opacity="0"><path d="M-26 -86 L-12 -92 L44 32 L28 40 Z" fill="#FFD84D"/><path d="M-26 -86 L-12 -92 L-6 -80 L-20 -74 Z" fill="#F2A900"/><path d="M28 40 L44 32 L52 50 L36 58 Z" fill="#34475F"/></g>
      <g id="eraserHand" opacity="0"><rect x="-40" y="-70" width="74" height="36" rx="8" fill="#F4EDE3"/><rect x="-40" y="-70" width="30" height="36" rx="8" fill="#6CC0F2"/></g>
      <path d="M-30 -10 C -42 -40 -26 -62 -4 -62 C 22 -62 40 -44 38 -16 C 36 14 22 40 -2 40 C -22 40 -28 16 -30 -10 Z" fill="${SKIN}"/>
      <path d="M-30 -10 C -40 -26 -36 -46 -22 -54 C -14 -50 -14 -36 -20 -24 Z" fill="${SKIN_L}"/>
      <path d="M-16 -56 C -8 -62 8 -62 18 -54 M-20 -40 C -8 -46 10 -46 26 -36" stroke="${SKIN_D}" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>
      <path d="M-26 -50 C -30 -60 -26 -70 -18 -72 C -10 -70 -8 -62 -12 -54" fill="${SKIN_L}"/>
    </g>
    <!-- bras gauche (à droite de l'image) -->
    <path id="armLmid" fill="${SKIN}"/><path id="armLlo" fill="${SKIN_L}"/><path id="armLup" fill="${BLOUSE}"/>
    <g id="handL"><path d="M-34 10 C -40 -20 -30 -50 -6 -56 C 20 -60 40 -44 40 -16 C 40 12 28 34 4 36 C -18 38 -30 30 -34 10 Z" fill="${SKIN_L}"/>
      <path d="M-24 -48 L-30 -70 M-8 -56 L-10 -80 M10 -56 L12 -80 M26 -46 L32 -68" stroke="${SKIN_L}" stroke-width="15" stroke-linecap="round"/>
      <path d="M-24 -48 L-30 -70 M-8 -56 L-10 -80 M10 -56 L12 -80 M26 -46 L32 -68" stroke="${SKIN}" stroke-width="3" stroke-linecap="round" opacity=".35" transform="translate(6 0)"/>
      <path d="M-34 0 C -50 -6 -58 -20 -54 -32" stroke="${SKIN_L}" stroke-width="16" stroke-linecap="round" fill="none"/></g>
  </svg>`;

  // ---------- Premier plan (flou) : pot à crayons, feuille de plante ----------
  const FG = `
  <svg viewBox="0 0 1600 2200" width="1600" height="2200" overflow="visible">
    <g opacity=".95"><rect x="120" y="1880" width="170" height="260" rx="20" fill="#2A8DD0"/>
      <rect x="150" y="1760" width="16" height="140" rx="6" fill="#FFAD66" transform="rotate(-10 158 1830)"/><rect x="190" y="1740" width="16" height="160" rx="6" fill="#F4EDE3" transform="rotate(6 198 1820)"/><rect x="230" y="1770" width="16" height="130" rx="6" fill="#E9853A" transform="rotate(14 238 1835)"/></g>
    <path d="M1600 1900 C 1480 1880 1400 1960 1380 2080 C 1460 2040 1540 2000 1600 2010 Z" fill="#2F6B4F"/>
    <path d="M1600 1980 C 1500 1990 1440 2080 1440 2200 L1600 2200 Z" fill="#3E8A64"/>
  </svg>`;

  const ROOT = {};
  function build(root) {
    root.innerHTML = `<div class="L" id="Lbg">${BG}</div><div class="L" id="Lchar">${CHAR}</div><div class="L" id="Ldesk">${DESK}</div><div class="L" id="Lfg">${FG}</div>`;
    ['Lbg', 'Lchar', 'Ldesk', 'Lfg'].forEach((id) => (ROOT[id] = document.getElementById(id)));
  }
  const $ = (id) => document.getElementById(id);
  const lerp = (a, b, k) => a + (b - a) * k;

  // Paupière supérieure : couvre l'œil depuis le haut ; lid 0 = ouvert, 1 = fermé.
  function lid(cx, side, k, gazeY) {
    const top = 868, open = 882 - Math.max(0, -gazeY) * 3, closed = 902;
    const y = lerp(open, closed, Math.min(1, Math.max(0, k)) * .98 + Math.max(0, gazeY) * .25);
    const w = 32;
    return `M${cx - w - 6} ${top} L${cx + w + 6} ${top} L${cx + w + 6} ${y + 2} C ${cx + w * .5} ${y - 9} ${cx - w * .5} ${y - 9} ${cx - w - 6} ${y + 2} Z`;
  }
  function lash(cx, k, gazeY) {
    const open = 882 - Math.max(0, -gazeY) * 3, closed = 902;
    const y = lerp(open, closed, Math.min(1, Math.max(0, k)) * .98 + Math.max(0, gazeY) * .25);
    const w = 30;
    const o = cx < 800 ? -1 : 1;
    return `M${cx - w} ${y + 3} C ${cx - w * .5} ${y - 7} ${cx + w * .5} ${y - 7} ${cx + w} ${y + 1}` + ` M${cx + o * w} ${y + 1} l${o * 7} ${-5}`;
  }
  function mouth(smile, open, press) {
    const cx = 800, y = 996, w = 34 - press * 6 + smile * 4;
    const cy = y - smile * 12; // coins relevés si sourire
    const lipU = `M${cx - w} ${cy} C ${cx - 18} ${y - 12} ${cx - 6} ${y - 14} ${cx} ${y - 10} C ${cx + 6} ${y - 14} ${cx + 18} ${y - 12} ${cx + w} ${cy} C ${cx + 14} ${y - 2 + open * 2} ${cx - 14} ${y - 2 + open * 2} ${cx - w} ${cy} Z`;
    const lowY = y + 15 + open * 12 - press * 4;
    const lipD = `M${cx - w + 2} ${cy + 1} C ${cx - 14} ${y + open * 6} ${cx + 14} ${y + open * 6} ${cx + w - 2} ${cy + 1} C ${cx + 18} ${lowY} ${cx - 18} ${lowY} ${cx - w + 2} ${cy + 1} Z`;
    const inner = open > .02 ? `M${cx - w + 8} ${cy + 1} C ${cx - 12} ${y - 1} ${cx + 12} ${y - 1} ${cx + w - 8} ${cy + 1} C ${cx + 12} ${y + open * 10} ${cx - 12} ${y + open * 10} ${cx - w + 8} ${cy + 1} Z` : '';
    const hi = `M${cx - 10} ${lowY - 6} C ${cx - 4} ${lowY - 3} ${cx + 4} ${lowY - 3} ${cx + 12} ${lowY - 6}`;
    $('lipU').setAttribute('d', lipU); $('lipD').setAttribute('d', lipD); $('mouthIn').setAttribute('d', inner);
    $('lipHi').setAttribute('d', hi + ` L${cx + 10} ${lowY - 4} C ${cx + 2} ${lowY - 1} ${cx - 4} ${lowY - 1} ${cx - 10} ${lowY - 4} Z`);
  }
  // Bras : épaule S, coude E, main H ; largeur décroissante. Haut du bras = manche, avant-bras = peau.
  function limb(id, a, b, w0, w1, capA = true, capB = true) {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    const endB = capB ? `A ${w1} ${w1} 0 0 0 ${b[0] - nx * w1} ${b[1] - ny * w1}` : `L${b[0] - nx * w1} ${b[1] - ny * w1}`;
    const endA = capA ? `A ${w0} ${w0} 0 0 0 ${a[0] + nx * w0} ${a[1] + ny * w0}` : `L${a[0] + nx * w0} ${a[1] + ny * w0}`;
    $(id).setAttribute('d', `M${a[0] + nx * w0} ${a[1] + ny * w0} L${b[0] + nx * w1} ${b[1] + ny * w1} ${endB} L${a[0] - nx * w0} ${a[1] - ny * w0} ${endA} Z`);
  }

  /**
   * P : { head:{x,y,rot}, lid, gaze:{x,y}, brow:{up,in}, smile, open, press, breath, sigh,
   *       rh:{x,y,rot,tool}, re:{x,y}, lh:{x,y,rot}, le:{x,y}, phone:{x,y,rot,state,light} }
   */
  function pose(P) {
    const sigh = P.sigh || 0, br = P.breath || 0;
    const ty = br * 3 + sigh * 14, hy = ty + (P.head.y || 0);
    $('torso').setAttribute('transform', `translate(0 ${ty}) scale(1 ${1 - sigh * .01})`);
    $('collar').setAttribute('transform', `translate(0 ${ty})`);
    $('neckG2').setAttribute('transform', `translate(${(P.head.x || 0) * .4} ${ty})`);
    $('head').setAttribute('transform', `translate(${P.head.x || 0} ${hy}) rotate(${P.head.rot || 0} 800 1040)`);
    const gx = (P.gaze?.x || 0) * 8, gy = (P.gaze?.y || 0) * 5;
    $('irisL').setAttribute('transform', `translate(${gx} ${gy})`); $('irisR').setAttribute('transform', `translate(${gx} ${gy})`);
    const lk = P.lid || 0;
    $('lidL').setAttribute('d', lid(755, -1, lk, P.gaze?.y || 0)); $('lidR').setAttribute('d', lid(845, 1, lk, P.gaze?.y || 0));
    $('lashL').setAttribute('d', lash(755, lk, P.gaze?.y || 0)); $('lashR').setAttribute('d', lash(845, lk, P.gaze?.y || 0));
    const up = P.brow?.up || 0, inn = P.brow?.in || 0;
    $('browL').setAttribute('transform', `translate(${inn * 4} ${-up * 9 + inn * 4}) rotate(${inn * 8 - up * 3} 784 852)`);
    $('browR').setAttribute('transform', `translate(${-inn * 4} ${-up * 9 + inn * 4}) rotate(${-inn * 8 + up * 3} 816 852)`);
    mouth(P.smile || 0, P.open || 0, P.press || 0);
    // bras droit (image gauche)
    const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + 90;
    const mid = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    const S1 = [612, 1210 + ty], E1 = [P.re.x, P.re.y]; let H1 = P.rh.tip ? [P.rh.tip[0], P.rh.tip[1] + 60] : [P.rh.x, P.rh.y];
    if (P.rh.tip) { // placer la main pour que la pointe du crayon (ou la gomme) tombe sur la cible
      const loc = P.rh.tool === 'eraser' ? [-3, -52] : P.rh.tool === 'none' ? [-4, -66] : [-24, -84];
      for (let i = 0; i < 4; i++) {
        const th = (ang(E1, H1) + (P.rh.rot || 0)) * Math.PI / 180, c = Math.cos(th), sn = Math.sin(th);
        H1 = [P.rh.tip[0] - (loc[0] * c - loc[1] * sn), P.rh.tip[1] - (loc[0] * sn + loc[1] * c)];
      }
    }
    const M1 = mid(S1, E1, .5);
    limb('armRup', S1, M1, 66, 58, true, false); limb('armRmid', mid(S1, E1, .4), E1, 46, 42, false, true); limb('armRlo', E1, mid(E1, H1, .9), 42, 34);
    $('handR').setAttribute('transform', `translate(${H1[0]} ${H1[1]}) rotate(${ang(E1, H1) + (P.rh.rot || 0)})`);
    $('pencil').style.opacity = P.rh.tool === 'pencil' ? 1 : 0;
    $('marker').style.opacity = P.rh.tool === 'marker' ? 1 : 0;
    $('eraserHand').style.opacity = P.rh.tool === 'eraser' ? 1 : 0;
    $('gomme').style.opacity = P.rh.tool === 'eraser' ? 0 : 1;
    const S2 = [988, 1210 + ty], E2 = [P.le.x, P.le.y], H2 = [P.lh.x, P.lh.y];
    const M2 = mid(S2, E2, .5);
    limb('armLup', S2, M2, 66, 58, true, false); limb('armLmid', mid(S2, E2, .4), E2, 46, 42, false, true); limb('armLlo', E2, mid(E2, H2, .9), 42, 34);
    $('handL').setAttribute('transform', `translate(${H2[0]} ${H2[1]}) rotate(${ang(E2, H2) + (P.lh.rot || 0)})`);
    const ph = P.phone;
    $('deskPhone').setAttribute('transform', `translate(${ph.x} ${ph.y}) rotate(${ph.rot}) scale(${ph.s || 1})`);
    $('dpNotif').style.opacity = ph.notif || 0; $('dpApp').style.opacity = ph.app || 0;
    $('dpScreen').setAttribute('fill', ph.light > 0 ? `rgb(${Math.round(lerp(24, 70, ph.light))},${Math.round(lerp(38, 110, ph.light))},${Math.round(lerp(59, 150, ph.light))})` : '#18263B');
    $('phLight').setAttribute('cx', ph.x); $('phLight').setAttribute('cy', ph.y); $('phLight').style.opacity = Math.max(ph.light || 0, (ph.app || 0) * .8);
    const cl = $('cityLights'); if (cl) cl.style.opacity = .85 + .15 * Math.sin((P.t || 0) * 1.3);
  }

  /** Caméra : centre (cx, cy) du monde, échelle s, mise au point f (−1 bureau … 0 neutre … +1 visage). Parallaxe par couche. */
  function camera(cx, cy, s, f = 0, extraBlur = 0, out = { w: 1080, h: 1920 }) {
    const DEPTH = { Lbg: .86, Lchar: 1, Ldesk: 1.03, Lfg: 1.22 };
    const fd = Math.max(0, -f), ff = Math.max(0, f);
    const BL = { Lbg: (5 + 5 * fd + 2 * ff) * s, Lchar: 3.2 * fd * s, Ldesk: 2.2 * ff * s, Lfg: 14 * Math.min(1.6, s) };
    for (const id in DEPTH) {
      const k = DEPTH[id], ss = s * (1 + (k - 1) * .6);
      const ox = out.w / 2 - (cx - 800) * s * k - 800 * ss, oy = out.h / 2 - (cy - 1100) * s * k - 1100 * ss;
      ROOT[id].style.transform = `translate(${ox}px, ${oy}px) scale(${ss})`;
      const b = BL[id] + extraBlur;
      ROOT[id].style.filter = b > .3 ? `blur(${b}px)` : 'none';
    }
  }

  // ---------- Cahier : écriture manuscrite révélée au fil du crayon ----------
  const NB = {}; const G = { nb: [560, 1540, .86, 'nbText'], sh: [610, 2400, .86, 'shText'] };
  function setGroup(g, x, y) { G[g][0] = x; G[g][1] = y; $(g === 'nb' ? 'notebook' : 'sheet').setAttribute('transform', `translate(${x} ${y}) scale(1 ${G[g][2]})`); }
  function nbInit(specs) {
    const defs = $('nbText').ownerSVGElement.querySelector('defs');
    specs.forEach((sp) => {
      sp.g = sp.g || 'nb'; const g = $(G[sp.g][3]);
      const clip = document.createElementNS(NS, 'clipPath'); clip.id = 'clip_' + sp.id;
      const r = document.createElementNS(NS, 'rect'); r.setAttribute('x', sp.x - 4); r.setAttribute('y', sp.y - 40); r.setAttribute('height', 60); r.setAttribute('width', 0);
      clip.appendChild(r); defs.appendChild(clip);
      const tx = document.createElementNS(NS, 'text');
      tx.setAttribute('x', sp.x); tx.setAttribute('y', sp.y);
      tx.setAttribute('font-family', sp.font || 'Caveat'); tx.setAttribute('font-weight', sp.font ? (sp.bold ? 700 : 500) : (sp.bold ? 700 : 600)); tx.setAttribute('font-size', sp.size || 30);
      tx.setAttribute('fill', sp.color || '#3A3F4A'); tx.setAttribute('clip-path', `url(#clip_${sp.id})`);
      // « _{…} » = indice
      const parts = sp.text.split(/([_^]\{[^}]*\})/);
      parts.forEach((pt) => {
        if (!pt) return;
        const ts = document.createElementNS(NS, 'tspan');
        if (pt.startsWith('_{')) { ts.textContent = pt.slice(2, -1); ts.setAttribute('font-size', (sp.size || 30) * .68); ts.setAttribute('dy', 7); ts._sub = 7; }
        else if (pt.startsWith('^{')) { ts.textContent = pt.slice(2, -1); ts.setAttribute('font-size', (sp.size || 30) * .68); ts.setAttribute('dy', -11); ts._sub = -11; }
        else { ts.textContent = pt; }
        tx.appendChild(ts);
      });
      g.appendChild(tx);
      [...tx.childNodes].forEach((ts, i, arr) => { if (ts._sub && arr[i + 1] && !arr[i + 1]._sub) arr[i + 1].setAttribute('dy', -ts._sub); });
      let ul = null;
      if (sp.underline || sp.hl) { ul = document.createElementNS(NS, 'path'); ul.setAttribute('stroke', sp.hl ? '#FFD84D' : (sp.color || '#3A3F4A')); ul.setAttribute('stroke-width', sp.hl ? 16 : 3); ul.setAttribute('fill', 'none'); ul.setAttribute('stroke-linecap', sp.hl ? 'butt' : 'round');
        if (sp.hl) { ul.style.mixBlendMode = 'multiply'; ul._hl = true; g.insertBefore(ul, tx); } else g.appendChild(ul); }
      NB[sp.id] = { sp, tx, r, ul, w: 0 };
    });
  }
  function nbMeasure() { for (const id in NB) NB[id].w = NB[id].tx.getComputedTextLength(); }
  /** p : part révélée (0..1) ; renvoie la position monde de la pointe du crayon. */
  function nbSet(id, p, opacity = 1, ul = 0) {
    const L = NB[id]; const w = L.w * Math.max(0, Math.min(1, p));
    L.r.setAttribute('width', p > 0 ? w + 6 : 0); L.tx.style.opacity = opacity;
    if (L.ul) {
      const x0 = L.sp.x - 2, x1 = L.sp.x + L.w + 4, y = L.sp.y + (L.ul._hl ? -8 : 10);
      const xe = x0 + (x1 - x0) * Math.max(0, Math.min(1, ul));
      L.ul.setAttribute('d', ul > 0 ? `M${x0} ${y} C ${(x0 + xe) / 2} ${y + 3} ${(x0 + xe) / 2} ${y - 2} ${xe} ${y + 1}` : ''); L.ul.style.opacity = opacity * (L.ul._hl ? .7 : 1);
      if (ul > 0 && ul < 1) { const [X, Y, S] = G[L.sp.g]; return [X + xe, Y + (y + (L.ul._hl ? 10 : 0)) * S]; }
    }
    const [X, Y, S] = G[L.sp.g];
    return [X + L.sp.x + w, Y + (L.sp.y - 6) * S];
  }
  function nbPoint(id, k) { const L = NB[id]; const [X, Y, S] = G[L.sp.g]; return [X + L.sp.x + L.w * k, Y + (L.sp.y - 6) * S]; }
  /** Position locale (dans le support) des caractères [a, b) d'une ligne : [x0, x1, y]. */
  function nbSub(id, a, b) { const L = NB[id]; return [L.sp.x + L.tx.getSubStringLength(0, a), L.sp.x + L.tx.getSubStringLength(0, b), L.sp.y]; }
  const toWorld = (g, x, y) => [G[g][0] + x, G[g][1] + y * G[g][2]];
  window.Eleve = { build, pose, camera, nbInit, nbMeasure, nbSet, nbPoint, nbSub, setGroup, toWorld, NB };
})();
