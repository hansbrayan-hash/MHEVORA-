import type { IncomingMessage, ServerResponse } from 'node:http';
import type { DB } from '../db.ts';
import { HttpError, readJsonObject, send } from '../api/http.ts';
import { clientIp, type TrustedProxies } from '../security/clientIp.ts';
import {
  accountLimiters, attachAnonymous, authenticateSession, changePassword, listSessions, login, logout, logoutAll, me, recover, register,
  revokeSession, type AccountLimiters,
} from './accounts.ts';

/**
 * API des comptes élèves : /api/account/…
 *   POST register                 inscription (pseudonyme, mot de passe, profil) → session + code de récupération (une seule fois)
 *   POST login                    connexion → session
 *   POST logout                   révoque la session en cours
 *   POST logout-all               révoque toutes les sessions du compte
 *   GET  me                       profil
 *   GET  sessions                 appareils connectés
 *   POST sessions/:id/revoke      déconnecte un appareil
 *   POST password                 changement de mot de passe (toutes les sessions révoquées, nouvelle session)
 *   POST recover                  récupération par le code personnel (nouveau mot de passe, nouveau code)
 *   POST attach-anonymous         rattachement explicite de l'historique anonyme de ce téléphone (fusion transactionnelle)
 * Les secrets voyagent uniquement dans le corps JSON ou l'en-tête Authorization, jamais dans l'adresse.
 */
const MAX_BODY = 8 * 1024;

export async function accountApi(
  deps: { db: DB; trusted: TrustedProxies; limiters?: AccountLimiters },
  req: IncomingMessage, res: ServerResponse, parts: string[],
) {
  const { db } = deps;
  const limiters = (deps.limiters ??= accountLimiters());
  const cors = { 'Access-Control-Allow-Origin': '*' };
  const m = req.method;
  const [a, b, c] = parts;
  const ip = clientIp(req, deps.trusted);

  if (m === 'OPTIONS') {
    res.writeHead(204, { ...cors, 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, POST' });
    return res.end();
  }

  if (a === 'register' && !b && m === 'POST') {
    // Limite des créations de comptes par adresse : l'inscription est comptée AVANT le calcul coûteux (après les contrôles
    // de saisie), donc des requêtes simultanées ne peuvent pas dépasser la limite. Une saisie refusée n'est pas comptée.
    const tooMany = () => new HttpError(429, 'Trop d’inscriptions depuis cette adresse, réessaie plus tard.');
    if (limiters.registerByIp.blocked(ip)) throw tooMany();
    const out = await register(db, await readJsonObject(req, MAX_BODY), Date.now(), () => {
      if (!limiters.registerByIp.hit(ip)) throw tooMany();
    });
    return send(res, 201, out, cors);
  }
  if (a === 'login' && !b && m === 'POST') return send(res, 200, await login(db, await readJsonObject(req, MAX_BODY), limiters, ip), cors);
  if (a === 'recover' && !b && m === 'POST') return send(res, 200, await recover(db, await readJsonObject(req, MAX_BODY), limiters, ip), cors);

  const ctx = authenticateSession(db, req.headers.authorization);
  if (!ctx) throw new HttpError(401, 'Session absente, expirée ou révoquée : reconnecte-toi.');

  if (a === 'me' && !b && m === 'GET') return send(res, 200, me(db, ctx), cors);
  if (a === 'logout' && !b && m === 'POST') {
    logout(db, ctx);
    return send(res, 200, { ok: true }, cors);
  }
  if (a === 'logout-all' && !b && m === 'POST') {
    logoutAll(db, ctx);
    return send(res, 200, { ok: true }, cors);
  }
  if (a === 'sessions' && !b && m === 'GET') return send(res, 200, listSessions(db, ctx), cors);
  if (a === 'sessions' && b && c === 'revoke' && m === 'POST') {
    revokeSession(db, ctx, b);
    return send(res, 200, { ok: true }, cors);
  }
  if (a === 'password' && !b && m === 'POST') return send(res, 200, await changePassword(db, ctx, await readJsonObject(req, MAX_BODY), limiters), cors);
  if (a === 'attach-anonymous' && !b && m === 'POST') return send(res, 200, await attachAnonymous(db, ctx, await readJsonObject(req, MAX_BODY), limiters), cors);
  throw new HttpError(404, 'Route inconnue');
}
