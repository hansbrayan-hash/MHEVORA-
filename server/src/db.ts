import { chmodSync, existsSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

/**
 * Base de données MHÉVORA (SQLite intégré à Node.js : aucune dépendance, un seul fichier).
 * Les migrations sont versionnées et appliquées au démarrage.
 */
export const MIGRATIONS: string[] = [
  `
  CREATE TABLE sources (
    domain TEXT PRIMARY KEY,
    label TEXT NOT NULL,
    authority TEXT NOT NULL CHECK (authority IN ('official','institution','third_party','reference_only')),
    verified INTEGER NOT NULL DEFAULT 0,
    access TEXT NOT NULL DEFAULT 'crawl' CHECK (access IN ('crawl','wordpress','reference_only','disabled')),
    seed_urls TEXT NOT NULL DEFAULT '[]',
    notes TEXT,
    health TEXT,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL CHECK (kind IN ('documents','programme')),
    criteria TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('queued','running','done','failed','cancelled')),
    created_by TEXT NOT NULL,
    created_at TEXT NOT NULL,
    started_at TEXT,
    finished_at TEXT,
    error TEXT
  );

  CREATE TABLE tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    job_id INTEGER NOT NULL REFERENCES jobs(id),
    type TEXT NOT NULL CHECK (type IN ('search','site_search','crawl','fetch')),
    key TEXT NOT NULL,
    payload TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('pending','running','done','failed','skipped')),
    attempts INTEGER NOT NULL DEFAULT 0,
    last_error TEXT,
    result TEXT,
    updated_at TEXT NOT NULL,
    UNIQUE (job_id, type, key)
  );
  CREATE INDEX tasks_pending ON tasks(status, job_id);

  CREATE TABLE documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sha256 TEXT NOT NULL UNIQUE,
    url TEXT NOT NULL,
    final_url TEXT NOT NULL,
    source_domain TEXT NOT NULL,
    authority TEXT NOT NULL,
    referrer TEXT,
    link_text TEXT,
    title TEXT,
    mime TEXT NOT NULL,
    size_bytes INTEGER NOT NULL,
    storage_path TEXT NOT NULL,
    pages INTEGER,
    text_chars INTEGER NOT NULL DEFAULT 0,
    text_excerpt TEXT,
    pdf_info TEXT,
    fingerprint TEXT,
    http_last_modified TEXT,
    collected_at TEXT NOT NULL,
    job_id INTEGER REFERENCES jobs(id),
    detected TEXT NOT NULL,
    metadata TEXT NOT NULL,
    flags TEXT NOT NULL DEFAULT '[]',
    duplicate_of INTEGER REFERENCES documents(id),
    status TEXT NOT NULL CHECK (status IN ('pending_review','accepted','rejected','published')),
    rights_status TEXT NOT NULL DEFAULT 'unknown' CHECK (rights_status IN ('unknown','public_official','authorized','restricted')),
    review_note TEXT,
    reviewed_by TEXT,
    reviewed_at TEXT,
    published_at TEXT
  );
  CREATE INDEX documents_status ON documents(status);

  CREATE TABLE document_text (
    document_id INTEGER PRIMARY KEY REFERENCES documents(id),
    text TEXT NOT NULL
  );

  CREATE TABLE document_urls (
    document_id INTEGER NOT NULL REFERENCES documents(id),
    url TEXT NOT NULL,
    job_id INTEGER,
    found_at TEXT NOT NULL,
    PRIMARY KEY (document_id, url)
  );

  -- Liens trouvés mais non téléchargés (robots.txt, taille, site de référence seulement…) : jamais perdus, jamais inventés.
  CREATE TABLE discovered_links (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    job_id INTEGER NOT NULL REFERENCES jobs(id),
    url TEXT NOT NULL,
    title TEXT,
    source_domain TEXT NOT NULL,
    origin TEXT NOT NULL,
    reason TEXT NOT NULL,
    found_at TEXT NOT NULL,
    UNIQUE (job_id, url)
  );

  CREATE TABLE programme_units (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    document_id INTEGER NOT NULL REFERENCES documents(id),
    kind TEXT NOT NULL,
    ordinal INTEGER NOT NULL,
    label TEXT NOT NULL,
    parent_id INTEGER REFERENCES programme_units(id),
    page INTEGER,
    excerpt TEXT NOT NULL
  );

  CREATE TABLE logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    job_id INTEGER,
    level TEXT NOT NULL,
    message TEXT NOT NULL,
    data TEXT,
    at TEXT NOT NULL
  );
  CREATE INDEX logs_job ON logs(job_id);

  CREATE TABLE audit (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    actor TEXT NOT NULL,
    action TEXT NOT NULL,
    target TEXT NOT NULL,
    data TEXT,
    at TEXT NOT NULL
  );
  `,
  // 2. Bibliothèque documentaire : références officielles (programmes, manuels) et objectifs de collecte.
  `
  CREATE TABLE curriculum_references (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key TEXT NOT NULL UNIQUE,
    kind TEXT NOT NULL CHECK (kind IN ('programme','progression','manuel','liste_manuels')),
    class_level TEXT NOT NULL,
    series TEXT,
    subject TEXT,
    school_year TEXT,
    title TEXT NOT NULL,
    authors TEXT,
    publisher TEXT,
    isbn TEXT,
    price_fcfa INTEGER,
    official_reference TEXT,
    issuer TEXT,
    source_url TEXT,
    source_domain TEXT,
    document_id INTEGER REFERENCES documents(id),
    reliability TEXT NOT NULL CHECK (reliability IN ('officiel_verifie','officiel_copie_non_verifiee','annonce_presse','non_officiel','introuvable')),
    status TEXT NOT NULL DEFAULT 'a_verifier' CHECK (status IN ('a_verifier','valide','rejete')),
    notes TEXT,
    found_at TEXT NOT NULL,
    verified_by TEXT,
    verified_at TEXT
  );

  CREATE TABLE collection_targets (
    class_level TEXT NOT NULL,
    series TEXT NOT NULL,
    subject_group TEXT NOT NULL,
    sequence INTEGER NOT NULL CHECK (sequence BETWEEN 1 AND 6),
    target INTEGER NOT NULL CHECK (target >= 0),
    PRIMARY KEY (class_level, series, subject_group, sequence)
  );
  `,
  // 3. Lecture documentaire renforcée (Poppler + OCR) : résultats par page, sans modifier les documents existants.
  `
  CREATE TABLE document_analyses (
    document_id INTEGER PRIMARY KEY REFERENCES documents(id),
    engine TEXT NOT NULL,
    analyzed_at TEXT NOT NULL,
    pages INTEGER NOT NULL,
    methods TEXT NOT NULL,
    readability REAL NOT NULL,
    ocr_pages INTEGER NOT NULL,
    ocr_confidence INTEGER,
    formula_lines INTEGER NOT NULL,
    illegible_pages TEXT NOT NULL,
    completeness TEXT NOT NULL,
    flags TEXT NOT NULL,
    detected TEXT NOT NULL,
    metadata TEXT NOT NULL,
    text TEXT NOT NULL,
    duration_ms INTEGER NOT NULL,
    warnings TEXT NOT NULL
  );

  CREATE TABLE document_pages (
    document_id INTEGER NOT NULL REFERENCES documents(id),
    page INTEGER NOT NULL,
    method TEXT NOT NULL CHECK (method IN ('native','poppler','ocr','none')),
    layout TEXT NOT NULL,
    chars INTEGER NOT NULL,
    readability REAL NOT NULL,
    ocr_confidence INTEGER,
    formula_lines INTEGER NOT NULL,
    blank INTEGER NOT NULL,
    illegible INTEGER NOT NULL,
    PRIMARY KEY (document_id, page)
  );
  `,
  // 4 — Suivi pédagogique des élèves (comptes, journal d'activités, pièces envoyées). Tables séparées de la bibliothèque.
  `
  CREATE TABLE students (
    id TEXT PRIMARY KEY,
    token_hash TEXT NOT NULL UNIQUE,
    local_id TEXT,
    created_at TEXT NOT NULL,
    last_seen_at TEXT
  );

  CREATE TABLE student_activities (
    student_id TEXT NOT NULL REFERENCES students(id),
    id TEXT NOT NULL,
    kind TEXT NOT NULL,
    subject TEXT,
    chapter TEXT,
    status TEXT NOT NULL,
    classification_status TEXT NOT NULL,
    started_at INTEGER NOT NULL,
    ended_at INTEGER,
    active_ms INTEGER NOT NULL,
    updated_at INTEGER NOT NULL,
    rev INTEGER NOT NULL,
    deleted INTEGER NOT NULL DEFAULT 0,
    data TEXT NOT NULL,
    PRIMARY KEY (student_id, id)
  );
  CREATE INDEX student_activities_rev ON student_activities(student_id, rev);
  CREATE INDEX student_activities_subject ON student_activities(student_id, subject);

  CREATE TABLE student_submissions (
    id TEXT PRIMARY KEY,
    student_id TEXT NOT NULL REFERENCES students(id),
    activity_id TEXT,
    kind TEXT NOT NULL,
    mime TEXT NOT NULL,
    filename TEXT,
    sha256 TEXT NOT NULL,
    size_bytes INTEGER NOT NULL,
    storage_path TEXT NOT NULL,
    analysis TEXT NOT NULL,
    created_at TEXT NOT NULL,
    UNIQUE (student_id, sha256)
  );
  `,
  // La matière « francais » s'appelle désormais « langue-francaise » (Langue française et littérature).
  `
  UPDATE curriculum_references SET subject = 'langue-francaise', key = replace(key, '-tle-francais-', '-tle-langue-francaise-') WHERE subject = 'francais';
  UPDATE student_activities SET subject = 'langue-francaise' WHERE subject = 'francais';
  UPDATE student_activities SET data = replace(data, '"subjectId":"francais"', '"subjectId":"langue-francaise"') WHERE data LIKE '%"subjectId":"francais"%';
  `,
  // La littérature devient une matière distincte de la langue française : les activités des chapitres littéraires y passent.
  `
  UPDATE student_activities
     SET subject = 'litterature', data = replace(data, '"subjectId":"langue-francaise"', '"subjectId":"litterature"')
   WHERE subject = 'langue-francaise' AND chapter IN ('dissertation-litteraire', 'commentaire-compose', 'oeuvres', 'litterature-africaine');
  `,
  // 7 — Comptes élèves (pseudonyme + mot de passe), sessions, rattachement et fusion des historiques anonymes.
  // Ajouts seulement : aucune ligne existante n'est modifiée ; l'identifiant d'élève reste la clé des activités et des pièces.
  `
  ALTER TABLE students ADD COLUMN anonymous_revoked_at TEXT;
  ALTER TABLE students ADD COLUMN merged_into TEXT REFERENCES students(id);
  ALTER TABLE students ADD COLUMN merged_at TEXT;
  ALTER TABLE students ADD COLUMN link_declined_at TEXT;

  CREATE TABLE accounts (
    id TEXT PRIMARY KEY,
    pseudo TEXT NOT NULL,
    pseudo_key TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    recovery_hash TEXT NOT NULL,
    display_name TEXT NOT NULL,
    class_level TEXT NOT NULL,
    series TEXT NOT NULL,
    school TEXT,
    student_id TEXT NOT NULL UNIQUE REFERENCES students(id),
    failed_login_count INTEGER NOT NULL DEFAULT 0,
    locked_until INTEGER,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    password_changed_at TEXT NOT NULL
  );

  CREATE TABLE sessions (
    id TEXT PRIMARY KEY,
    account_id TEXT NOT NULL REFERENCES accounts(id),
    token_hash TEXT NOT NULL UNIQUE,
    device_label TEXT,
    created_at INTEGER NOT NULL,
    last_seen_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL,
    revoked_at INTEGER,
    revoke_reason TEXT
  );
  CREATE INDEX sessions_account ON sessions(account_id);

  CREATE TABLE student_merges (
    id TEXT PRIMARY KEY,
    account_id TEXT NOT NULL REFERENCES accounts(id),
    source_student_id TEXT NOT NULL REFERENCES students(id),
    target_student_id TEXT NOT NULL REFERENCES students(id),
    created_at TEXT NOT NULL,
    activities_moved INTEGER NOT NULL DEFAULT 0,
    activity_conflicts INTEGER NOT NULL DEFAULT 0,
    submissions_moved INTEGER NOT NULL DEFAULT 0,
    submissions_aliased INTEGER NOT NULL DEFAULT 0,
    undone_at TEXT
  );

  CREATE TABLE student_merge_items (
    merge_id TEXT NOT NULL REFERENCES student_merges(id),
    seq INTEGER NOT NULL,
    kind TEXT NOT NULL,
    row_id TEXT NOT NULL,
    before TEXT,
    after_rev INTEGER,
    PRIMARY KEY (merge_id, seq)
  );

  CREATE TABLE student_submission_aliases (
    id TEXT NOT NULL,
    submission_id TEXT NOT NULL REFERENCES student_submissions(id),
    student_id TEXT NOT NULL REFERENCES students(id),
    merge_id TEXT NOT NULL REFERENCES student_merges(id),
    created_at TEXT NOT NULL,
    PRIMARY KEY (id, merge_id)
  );
  CREATE INDEX student_submission_aliases_student ON student_submission_aliases(student_id, id);
  `,
];

export type DB = DatabaseSync;

export function openDatabase(file: string): DB {
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(file);
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;');
  db.exec('CREATE TABLE IF NOT EXISTS schema_version (version INTEGER NOT NULL)');
  const row = db.prepare('SELECT version FROM schema_version').get() as { version: number } | undefined;
  let version = row?.version ?? 0;
  if (!row) db.prepare('INSERT INTO schema_version (version) VALUES (0)').run();
  for (; version < MIGRATIONS.length; version++) {
    db.exec('BEGIN');
    try {
      db.exec(MIGRATIONS[version]);
      db.prepare('UPDATE schema_version SET version = ?').run(version + 1);
      db.exec('COMMIT');
    } catch (e) {
      db.exec('ROLLBACK');
      throw e;
    }
  }
  // Base lisible uniquement par le compte du serveur (données des élèves).
  if (file !== ':memory:') for (const f of [file, `${file}-wal`, `${file}-shm`]) if (existsSync(f)) chmodSync(f, 0o600);
  return db;
}

export const now = () => new Date().toISOString();

export function log(db: DB, jobId: number | null, level: 'info' | 'warn' | 'error', message: string, data?: unknown) {
  db.prepare('INSERT INTO logs (job_id, level, message, data, at) VALUES (?, ?, ?, ?, ?)').run(jobId, level, message, data === undefined ? null : JSON.stringify(data), now());
  if (process.env.NODE_ENV !== 'test') console.log(`[${level}]${jobId ? ` job#${jobId}` : ''} ${message}`);
}

export function audit(db: DB, actor: string, action: string, target: string, data?: unknown) {
  db.prepare('INSERT INTO audit (actor, action, target, data, at) VALUES (?, ?, ?, ?, ?)').run(actor, action, target, data === undefined ? null : JSON.stringify(data), now());
}
