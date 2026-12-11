"""Fabrique la page d'une vidéo ENERGY à partir d'une page « monde » existante (personnage, décor, gestes) :
retire son ancien montage (window.render) et branche le moteur ENERGY + le découpage de la vidéo.
Usage : python3 -I assemble.py <page source .html> <decoupage .js> <page produite .html>
"""
import sys, re
src, cfg, out = sys.argv[1:4]
s = open(src, encoding='utf-8').read()
a = s.rindex('window.render = function'); b = s.index('window.render(0);', a) + len('window.render(0);')
s = s[:a] + '// (ancien montage retiré : la vidéo ENERGY est pilotée par energy.js + découpage)\n' + s[b:]
s = s.replace('</head>', '<link rel="stylesheet" href="../../outils/energy/energy.css">\n</head>', 1)
cfgsrc = open(cfg, encoding='utf-8').read()
s = s.replace('</body>', '<script src="../../outils/energy/energy.js"></script>\n<script>\n' + cfgsrc + '\n</script>\n</body>', 1)
s = re.sub(r'<title>.*?</title>', '<title>MHÉVORA — vidéo ENERGY (composition générée par outils/energy/assemble.py)</title>', s, 1)
open(out, 'w', encoding='utf-8').write(s)
print('ok', out)
