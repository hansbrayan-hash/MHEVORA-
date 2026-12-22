/**
 * Affiche dans le terminal un QR code qui ouvre directement la page de démonstration du moteur
 * mathématique (/labo-maths) dans Expo Go. Outil de test uniquement : il ne modifie rien dans l'application.
 *
 * Usage (pendant que « npx expo start » tourne dans une autre fenêtre) :
 *   node scripts/qr-labo-maths.cjs exp://192.168.1.10:8081
 * en recopiant l'adresse « exp://… » affichée par Expo sous son propre QR code.
 */
const { toQR } = require('toqr');

const base = (process.argv[2] || '').trim().replace(/\/+$/, '').replace(/\/--.*$/, '');
if (!/^exps?:\/\//.test(base)) {
  console.log('Indique l’adresse affichée par Expo, par exemple :');
  console.log('  node scripts/qr-labo-maths.cjs exp://192.168.1.10:8081');
  process.exit(1);
}
const url = `${base}/--/labo-maths`;
const q = toQR(url);
const n = Math.round(Math.sqrt(q.length));
const noir = (x, y) => x >= 0 && y >= 0 && x < n && y < n && q[y * n + x] === 1;
// Deux lignes de modules par ligne de texte (caractères demi-bloc), avec une marge blanche de 2 modules.
const lignes = [];
for (let y = -2; y < n + 2; y += 2) {
  let l = '';
  for (let x = -2; x < n + 2; x++) {
    const haut = noir(x, y);
    const bas = noir(x, y + 1);
    l += haut && bas ? ' ' : haut ? '▄' : bas ? '▀' : '█';
  }
  lignes.push(l);
}
console.log(lignes.join('\n'));
console.log(`\nScanne ce QR code avec Expo Go (bouton « Scan QR code ») : ${url}`);
