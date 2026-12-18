import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, sep } from 'node:path';

// Prueft creator-source.lock.json gegen den Arbeitsstand:
// 1. Jede gelockte Datei existiert und hat die gelockte SHA-256-Pruefsumme.
// 2. Die geschuetzten Bereiche enthalten keine Datei ohne Lock-Eintrag.
// Bricht mit Exit 1 ab, sobald eine Abweichung vorliegt.

const root = process.cwd();
const failures = [];

function fail(message) {
  failures.push(message);
  console.error(`FAIL  ${message}`);
}

function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}

const lock = JSON.parse(readFileSync(join(root, 'creator-source.lock.json'), 'utf8'));
if (lock.version !== 1) {
  fail(`Unbekanntes Lock-Format: version ${lock.version}`);
}
const lockFiles = lock.files ?? {};
const known = new Set(Object.keys(lockFiles));

for (const [relPath, expected] of Object.entries(lockFiles)) {
  const absPath = join(root, relPath);
  if (!existsSync(absPath)) {
    fail(`Gelockte Datei fehlt: ${relPath}`);
    continue;
  }
  if (sha256(absPath) !== expected) {
    fail(`Pruefsumme weicht ab: ${relPath}`);
  }
}

const guardedDirs = ['src/creator', 'tests/creator'];
const guardedFiles = ['docs/creator/abnahme.md'];

for (const dirRel of guardedDirs) {
  const absDir = join(root, dirRel);
  if (!existsSync(absDir)) continue;
  const entries = readdirSync(absDir, { recursive: true });
  for (const entry of entries) {
    const relPath = `${dirRel}/${entry.split(sep).join('/')}`;
    if (!known.has(relPath)) {
      fail(`Ungelockte Datei im geschuetzten Bereich: ${relPath}`);
    }
  }
}

for (const relPath of guardedFiles) {
  if (!known.has(relPath)) {
    fail(`Ungelockte Datei im geschuetzten Bereich: ${relPath}`);
  }
}

if (failures.length > 0) {
  console.error(`\n${failures.length} Lock-Abweichung(en). Kein Commit mit diesem Stand.`);
  process.exitCode = 1;
} else {
  console.log(`Creator-Lock geprueft: ${Object.keys(lockFiles).length} Dateien, alle Pruefsummen aktuell.`);
}
