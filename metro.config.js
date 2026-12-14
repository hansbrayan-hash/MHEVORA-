// Configuration Metro de MHÉVORA.
//
// Elle reprend la configuration Expo par défaut et n'ajoute qu'une protection :
// le serveur de développement (Metro) ne sert jamais les fichiers du dossier `server/`
// (base de données, documents collectés, exports, `.env`) ni les dossiers internes
// (`.git`, `.expo`, `.claude`).
//
// Pourquoi : Metro sert par défaut tout fichier « ressource » (PDF, PNG, HTML, ZIP…)
// situé dans le projet. En réseau local c'est sans conséquence, mais avec un tunnel
// (`npx expo start --tunnel`) l'adresse du serveur de développement devient joignable
// depuis Internet. L'application elle-même n'a besoin d'aucun de ces fichiers.
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

const BLOCKED_ROOTS = new Set(['server', '.git', '.expo', '.claude']);

/** Chemin demandé (relatif au projet), qu'il soit dans l'adresse ou dans `unstable_path`. */
function requestedPaths(rawUrl) {
  const out = [];
  let url;
  try {
    url = new URL(rawUrl, 'http://localhost');
  } catch {
    return null;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return null;
  }
  out.push(pathname.replace(/^\/assets(\/|$)/, '/'));
  for (const [key, value] of url.searchParams) if (key === 'unstable_path') out.push(value);
  return out;
}

function isBlocked(rawUrl) {
  const paths = requestedPaths(rawUrl ?? '');
  if (!paths) return true;
  return paths.some((p) => {
    const parts = p.replace(/\\/g, '/').split('/').filter((s) => s && s !== '.');
    if (parts.includes('..')) return true;
    return parts.length > 0 && BLOCKED_ROOTS.has(parts[0].toLowerCase());
  });
}

const previousEnhance = config.server?.enhanceMiddleware;
config.server = {
  ...config.server,
  enhanceMiddleware: (middleware, server) => {
    const inner = previousEnhance ? previousEnhance(middleware, server) : middleware;
    return (req, res, next) => {
      if (isBlocked(req.url)) {
        res.statusCode = 403;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Accès refusé.');
        return;
      }
      return inner(req, res, next);
    };
  },
};

module.exports = config;
