"""
Prépare les polices et les métriques du moteur d'écriture mathématique (src/math).

1. Réduit Noto Sans Math (licence SIL OFL 1.1, sans nom de fonte réservé) aux plages utiles
   → assets/fonts/NotoSansMath-Subset.ttf (+ la licence OFL à côté).
2. Extrait, pour chaque police utilisée par le moteur, la chasse et la boîte verticale de chaque glyphe
   → src/math/metriques.generated.ts (en millièmes d'em).

Usage : python3 scripts/math/generer-polices.py <NotoSansMath_400Regular.ttf> <LICENSE_FONT de Noto>
(fontTools requis : pip install fonttools). Le fichier généré ne doit pas être modifié à la main.
"""
import os, sys, json, shutil
from fontTools.ttLib import TTFont
from fontTools import subset

RACINE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
INTER = os.path.join(RACINE, 'node_modules/@expo-google-fonts/inter')

PLAGES = [(0x20, 0x7E), (0xA0, 0xFF), (0x370, 0x3FF), (0x2000, 0x206F), (0x2070, 0x209F), (0x2100, 0x214F),
          (0x2190, 0x21FF), (0x2200, 0x22FF), (0x2300, 0x23FF), (0x27C0, 0x27FF), (0x2980, 0x29FF), (0x2A00, 0x2AFF),
          (0x1D49C, 0x1D4CF), (0x1D538, 0x1D56B)]
CODES = [c for a, b in PLAGES for c in range(a, b + 1)]

def reduire(source, licence):
    dest = os.path.join(RACINE, 'assets/fonts/NotoSansMath-Subset.ttf')
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    opts = subset.Options()
    opts.layout_features = ['*']
    opts.name_IDs = ['*']
    opts.notdef_outline = True
    f = TTFont(source)
    s = subset.Subsetter(opts)
    s.populate(unicodes=CODES)
    s.subset(f)
    f.save(dest)
    shutil.copy(licence, os.path.join(RACINE, 'assets/fonts/NotoSansMath-OFL.txt'))
    return dest

def metriques(chemin, codes):
    f = TTFont(chemin)
    upem = f['head'].unitsPerEm
    cmap = f.getBestCmap()
    gs = f.getGlyphSet()
    hmtx = f['hmtx']
    from fontTools.pens.boundsPen import BoundsPen
    out = {}
    for c in codes:
        if c not in cmap:
            continue
        g = cmap[c]
        adv = hmtx[g][0]
        p = BoundsPen(gs)
        gs[g].draw(p)
        b = p.bounds or (0, 0, 0, 0)
        k = 1000 / upem
        out[chr(c)] = [round(adv * k), round(b[1] * k), round(b[3] * k)]
    return out

def main():
    noto = reduire(sys.argv[1], sys.argv[2])
    polices = {
        'Inter_400Regular': os.path.join(INTER, '400Regular/Inter_400Regular.ttf'),
        'Inter_400Regular_Italic': os.path.join(INTER, '400Regular_Italic/Inter_400Regular_Italic.ttf'),
        'NotoSansMath': noto,
    }
    data = {nom: metriques(p, CODES) for nom, p in polices.items()}
    lignes = ['/* eslint-disable */', '// FICHIER GÉNÉRÉ par scripts/math/generer-polices.py — ne pas modifier à la main.',
              '// Pour chaque police : caractère → [chasse, bas du glyphe, haut du glyphe], en millièmes d\'em (ligne de base = 0).',
              'export const METRIQUES: Record<string, Record<string, readonly [number, number, number]>> = ']
    lignes.append(json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';')
    with open(os.path.join(RACINE, 'src/math/metriques.generated.ts'), 'w', encoding='utf-8') as o:
        o.write('\n'.join(lignes) + '\n')
    for nom, d in data.items():
        print(nom, len(d), 'glyphes')
    print('police réduite :', os.path.getsize(noto), 'octets')

main()
