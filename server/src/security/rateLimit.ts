/**
 * Limiteur de tentatives en mémoire, propre à chaque instance du serveur.
 * - hit(clé) : enregistre une tentative ; renvoie false si la limite est dépassée sur la fenêtre.
 * - blocked(clé) : vrai si la clé est bloquée (sans compter de tentative).
 * Pour plusieurs serveurs derrière un répartiteur, à remplacer par un stockage partagé.
 */
export class RateLimiter {
  private hits = new Map<string, number[]>();
  private readonly max: number;
  private readonly windowMs: number;
  constructor(max: number, windowMs: number) {
    this.max = max;
    this.windowMs = windowMs;
  }

  private recent(key: string, t: number) {
    const list = (this.hits.get(key) ?? []).filter((x) => t - x < this.windowMs);
    if (list.length) this.hits.set(key, list);
    else this.hits.delete(key);
    return list;
  }

  blocked(key: string, t = Date.now()) {
    return this.recent(key, t).length >= this.max;
  }

  hit(key: string, t = Date.now()) {
    const list = this.recent(key, t);
    if (list.length >= this.max) return false;
    list.push(t);
    this.hits.set(key, list);
    if (this.hits.size > 50_000) this.hits.delete(this.hits.keys().next().value as string);
    return true;
  }

  reset(key: string) {
    this.hits.delete(key);
  }
}
