/**
 * Rapport de couverture des 94 sous-chapitres de mathématiques (phase M0).
 * Lecture seule : n'écrit que le fichier docs/maths/couverture-94.md (rapport régénérable).
 * Usage : node scripts/maths/couverture.cjs
 * Même chargeur TypeScript que les tests (scripts/run-tests.cjs), sans dépendance supplémentaire.
 */
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');

const SRC = path.resolve(__dirname, '..', '..', 'src');
const origResolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
  if (request.startsWith('@/')) request = path.join(SRC, request.slice(2));
  return origResolve.call(this, request, ...rest);
};
for (const ext of ['.ts', '.tsx']) {
  Module._extensions[ext] = function (module, filename) {
    const source = fs.readFileSync(filename, 'utf8');
    const { outputText } = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
      fileName: filename,
    });
    module._compile(outputText, filename);
  };
}

const { rapportMarkdown } = require('./couverture.ts');
const sortie = path.resolve(__dirname, '..', '..', 'docs', 'maths', 'couverture-94.md');
fs.mkdirSync(path.dirname(sortie), { recursive: true });
fs.writeFileSync(sortie, rapportMarkdown());
console.log(`Rapport écrit : ${path.relative(process.cwd(), sortie)}`);
