import fs from 'node:fs';
import path from 'node:path';
import { registerHooks } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Erlaubt endungslose relative TypeScript-Importe in src/data/** unter Node --experimental-strip-types
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      !path.extname(specifier) &&
      context.parentURL?.startsWith('file:')
    ) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL));
      const candidateTs = path.resolve(parentDir, `${specifier}.ts`);
      if (fs.existsSync(candidateTs)) {
        return nextResolve(pathToFileURL(candidateTs).href, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const args = process.argv.slice(2);
function readArg(flag, fallback) {
  const idx = args.indexOf(flag);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
}

const outPath = readArg('--out', '');
const defaultFbgPath = path.resolve(
  repoRoot,
  '../Feedbackbogen-Generator/content/de/product-formats.json',
);
const fbgPath = readArg('--fbg', defaultFbgPath);

const { EXAM_FORMATS } = await import('../src/data/formatsCatalog.ts');
const { EXAMPLE_PROJECTS } = await import('../src/data/exampleProjects.ts');
const {
  SCHOOL_FORMS,
  SUBJECTS,
  competencyId,
  resolveCompetencyStage,
} = await import('../src/data/curriculaNds.ts');
const {
  EVIDENCE_LABELS,
  FORMAT_CATEGORIES,
  K4_LABELS,
  LEGAL_CATEGORY_DESCRIPTIONS,
  REMIX_CONSTANTS,
  REMIX_DIMENSIONS,
} = await import('../src/data/remixAndGlossary.ts');

const NON_DE = ['en', 'fr', 'es', 'nl'];
const overlays = {};
for (const loc of NON_DE) {
  const [{ formatsOverlay }, { curriculaOverlay }, { remixOverlay }, { examplesOverlay }] =
    await Promise.all([
      import(`../src/data/locales/${loc}/formats.ts`),
      import(`../src/data/locales/${loc}/curricula.ts`),
      import(`../src/data/locales/${loc}/remix.ts`),
      import(`../src/data/locales/${loc}/examples.ts`),
    ]);
  overlays[loc] = {
    formats: formatsOverlay,
    curricula: curriculaOverlay,
    remix: remixOverlay,
    examples: examplesOverlay,
  };
}

function escCell(val) {
  if (!val) return '—';
  return String(val)
    .replace(/\|/g, '\\|')
    .replace(/\r?\n+/g, '<br>');
}

// Lookup fuer deutsche Kompetenz-IDs -> Label
const deCompMap = new Map();
for (const [subId, def] of Object.entries(SUBJECTS)) {
  for (const stage of ['sek1', 'gs', 'go']) {
    const block = def[stage];
    if (!block) continue;
    block.competencies.forEach((item, idx) => {
      deCompMap.set(competencyId(subId, stage, idx), item.label);
    });
  }
}

const lines = [
  '# Fachliches Prüfdokument: Gates `#16` (33 Formate & FBG 2.2) und `#39` (5-Sprachen-Synopse)',
  '',
  `Erzeugt am: \`${new Date().toISOString().slice(0, 10)}\` · Quelle: \`scripts/generate-review-tables.mjs\``,
  '',
  '> [!TIP]',
  '> Dieses Dokument bündelt alle fachlichen Prüfpunkte für **Issue `#16`** (33 deutsche Prüfungsformate, 5 Beispiele, Abgleich gegen `Feedbackbogen-Generator` Release 2.2) und **Issue `#39`** (Sprach-Overlays `en`, `fr`, `es`, `nl`) an einem Ort.',
  '',
];

// ============================================================================
// TEIL 1: FBG 2.2 Kriterien-Abgleich (#16)
// ============================================================================
lines.push('## 1. Automatischer Abgleich mit `Feedbackbogen-Generator` Release 2.2 (`#16`)', '');

if (fs.existsSync(fbgPath)) {
  const fbgRaw = JSON.parse(fs.readFileSync(fbgPath, 'utf8'));
  const fbgFormats = new Map();
  for (const group of fbgRaw.groups ?? []) {
    for (const fmt of group.formats ?? []) {
      fbgFormats.set(fmt.id, fmt);
    }
  }

  let brokenFormats = 0;
  let brokenCriteria = 0;
  const rows = [];

  EXAM_FORMATS.forEach((f, idx) => {
    const fbgFmt = fbgFormats.get(f.fbgId);
    if (!fbgFmt) {
      brokenFormats += 1;
      rows.push(
        `| ${idx + 1} | \`${f.id}\` | ${escCell(f.title)} | \`${f.fbgId}\` | — | — | FEHLER: \`fbgId\` fehlt |`,
      );
      return;
    }
    const validIds = new Set((fbgFmt.criteria ?? []).map((c) => c.id));
    const missing = f.fbgCriteriaIds.filter((cid) => !validIds.has(cid));
    if (missing.length > 0) brokenCriteria += missing.length;

    const status =
      missing.length === 0
        ? `OK (${f.fbgCriteriaIds.length}/${validIds.size} FBG + ${f.fbgCustomCriteria?.length ?? 0} Custom)`
        : `FEHLER: ${missing.join(', ')}`;
    const customText =
      f.fbgCustomCriteria && f.fbgCustomCriteria.length > 0
        ? f.fbgCustomCriteria.map((c) => c.label).join('; ')
        : '—';
    rows.push(
      `| ${idx + 1} | \`${f.id}\` | ${escCell(f.title)} | \`${f.fbgId}\` | ${f.fbgCriteriaIds.length} | ${escCell(customText)} | ${escCell(status)} |`,
    );
  });

  lines.push(
    `- **Geprüfte Referenzdatei:** \`${fbgPath}\` (\`${fbgFormats.size}\` FBG-Produktformate)`,
    `- **Ergebnis:** \`${EXAM_FORMATS.length - brokenFormats}/${EXAM_FORMATS.length}\` Format-IDs gefunden · **\`${brokenFormats}\` fehlende Format-IDs** · **\`${brokenCriteria}\` ungültige Kriterien-IDs**`,
    '',
    '| # | ID | Titel (`de`) | `fbgId` | FBG-Kriterien | Eigene Zusatzkriterien (`fbgCustomCriteria`) | Prüfstatus |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...rows,
    '',
  );
} else {
  lines.push(
    `> [!NOTE]`,
    `> Lokale Referenzdatei \`${fbgPath}\` nicht gefunden – FBG-Direktabgleich übersprungen.`,
    '',
  );
}

// ============================================================================
// TEIL 2: Kern-Terminologie 5x4, Konstanten & 4K (#39)
// ============================================================================
lines.push('---', '', '## 2. Kern-Terminologie: 4K, 3 Konstanten & Aufgaben-Remix 5×4 (`#39`)', '');

lines.push('### 2.1 Zukunftskompetenzen (4K)', '');
lines.push('| Code | Deutsch (`de`) | English (`en`) | Français (`fr`) | Español (`es`) | Nederlands (`nl`) |');
lines.push('| --- | --- | --- | --- | --- | --- |');
for (const [kId, deLabel] of Object.entries(K4_LABELS)) {
  lines.push(
    `| \`${kId}\` | ${escCell(deLabel)} | ${escCell(overlays.en.remix.k4Labels?.[kId])} | ${escCell(overlays.fr.remix.k4Labels?.[kId])} | ${escCell(overlays.es.remix.k4Labels?.[kId])} | ${escCell(overlays.nl.remix.k4Labels?.[kId])} |`,
  );
}
lines.push('');

lines.push('### 2.2 Drei Konstanten des Aufgaben-Remix 5×4', '');
lines.push('| # | Deutsch (`de`) | English (`en`) | Français (`fr`) | Español (`es`) | Nederlands (`nl`) |');
lines.push('| --- | --- | --- | --- | --- | --- |');
REMIX_CONSTANTS.forEach((deConst, idx) => {
  lines.push(
    `| ${idx + 1} | ${escCell(deConst)} | ${escCell(overlays.en.remix.remixConstants?.[idx])} | ${escCell(overlays.fr.remix.remixConstants?.[idx])} | ${escCell(overlays.es.remix.remixConstants?.[idx])} | ${escCell(overlays.nl.remix.remixConstants?.[idx])} |`,
  );
});
lines.push('');

lines.push('### 2.3 Alle 20 Züge der 5×4-Matrix', '');
lines.push('| Code | Deutsch (`de`) | English (`en`) | Français (`fr`) | Español (`es`) | Nederlands (`nl`) |');
lines.push('| --- | --- | --- | --- | --- | --- |');
for (const dim of REMIX_DIMENSIONS) {
  lines.push(
    `| **Dim. \`${dim.key}\`** | **${escCell(dim.title)}** | **${escCell(overlays.en.remix.remixDimensions?.[dim.key]?.title)}** | **${escCell(overlays.fr.remix.remixDimensions?.[dim.key]?.title)}** | **${escCell(overlays.es.remix.remixDimensions?.[dim.key]?.title)}** | **${escCell(overlays.nl.remix.remixDimensions?.[dim.key]?.title)}** |`,
  );
  for (const move of dim.moves) {
    lines.push(
      `| \`${move.code}\` | ${escCell(move.name)} | ${escCell(overlays.en.remix.remixDimensions?.[dim.key]?.moves?.[move.code]?.name)} | ${escCell(overlays.fr.remix.remixDimensions?.[dim.key]?.moves?.[move.code]?.name)} | ${escCell(overlays.es.remix.remixDimensions?.[dim.key]?.moves?.[move.code]?.name)} | ${escCell(overlays.nl.remix.remixDimensions?.[dim.key]?.moves?.[move.code]?.name)} |`,
    );
  }
}
lines.push('');

// ============================================================================
// TEIL 3: 5 Kuratierte Beispielprojekte (#16 & #39)
// ============================================================================
lines.push('---', '', '## 3. Fünf kuratierte Beispielprojekte (`#16` & `#39`)', '');

EXAMPLE_PROJECTS.forEach((ex, idx) => {
  const f = ex.project.filters;
  const stage = resolveCompetencyStage(f.schoolForm, f.subject, f.grade);
  const compIds = f.selectedCompetencyIds;
  lines.push(
    `### Beispiel ${idx + 1}: \`${ex.id}\` (${SCHOOL_FORMS[f.schoolForm]?.name ?? f.schoolForm} · ${SUBJECTS[f.subject]?.name ?? f.subject} · Jg. ${f.grade} · Stufe \`${stage}\` · KI \`${f.aiRole}\`)`,
    '',
    '| Feld | Deutsch (`de`) | English (`en`) | Français (`fr`) | Español (`es`) | Nederlands (`nl`) |',
    '| --- | --- | --- | --- | --- | --- |',
    `| **Label** | ${escCell(ex.label)} | ${escCell(overlays.en.examples[ex.id]?.label)} | ${escCell(overlays.fr.examples[ex.id]?.label)} | ${escCell(overlays.es.examples[ex.id]?.label)} | ${escCell(overlays.nl.examples[ex.id]?.label)} |`,
    `| **Thema** | ${escCell(f.topic)} | ${escCell(overlays.en.examples[ex.id]?.topic)} | ${escCell(overlays.fr.examples[ex.id]?.topic)} | ${escCell(overlays.es.examples[ex.id]?.topic)} | ${escCell(overlays.nl.examples[ex.id]?.topic)} |`,
    `| **Beschreibung** | ${escCell(ex.description)} | ${escCell(overlays.en.examples[ex.id]?.description)} | ${escCell(overlays.fr.examples[ex.id]?.description)} | ${escCell(overlays.es.examples[ex.id]?.description)} | ${escCell(overlays.nl.examples[ex.id]?.description)} |`,
  );
  for (const cid of compIds) {
    lines.push(
      `| **KC \`${cid}\`** | ${escCell(deCompMap.get(cid))} | ${escCell(overlays.en.curricula.competencies?.[cid])} | ${escCell(overlays.fr.curricula.competencies?.[cid])} | ${escCell(overlays.es.curricula.competencies?.[cid])} | ${escCell(overlays.nl.curricula.competencies?.[cid])} |`,
    );
  }
  lines.push('');
});

// ============================================================================
// TEIL 4: Alle 33 Prüfungsformate in 5 Sprachen (#16 & #39)
// ============================================================================
lines.push('---', '', '## 4. Alle 33 Prüfungsformate im 5-Sprachen-Vergleich (`#16` & `#39`)', '');

EXAM_FORMATS.forEach((f, idx) => {
  const enF = overlays.en.formats[f.id] ?? {};
  const frF = overlays.fr.formats[f.id] ?? {};
  const esF = overlays.es.formats[f.id] ?? {};
  const nlF = overlays.nl.formats[f.id] ?? {};

  const fmtSteps = (arr) =>
    Array.isArray(arr) ? arr.map((s, i) => `${i + 1}. ${s}`).join('\n') : '—';

  lines.push(
    `### 4.${idx + 1} ${f.title} (\`${f.id}\` · FBG: \`${f.fbgId}\`)`,
    '',
    `- **Kategorie:** ${FORMAT_CATEGORIES[f.category]} · **Ab Jg.:** \`${f.minGrade}\` · **Zeit:** \`${f.timeNeeded}\` · **Technik:** \`${f.techNeeded}\` · **KI-Bedarf:** \`${f.aiLevelNeeded}\` · **Sozialform:** \`${f.socialForms}\``,
    `- **Erlass-Kategorie:** ${LEGAL_CATEGORY_DESCRIPTIONS[f.legalCategory]} · **Evidenzen:** ${f.evidenceCodes.map((e) => `\`${e}\` (${EVIDENCE_LABELS[e]})`).join(', ')}`,
    '',
    '| Feld | Deutsch (`de`) | English (`en`) | Français (`fr`) | Español (`es`) | Nederlands (`nl`) |',
    '| --- | --- | --- | --- | --- | --- |',
    `| **Titel** | ${escCell(f.title)} | ${escCell(enF.title)} | ${escCell(frF.title)} | ${escCell(esF.title)} | ${escCell(nlF.title)} |`,
    `| **Kurzbeschreibung** | ${escCell(f.shortDescription)} | ${escCell(enF.shortDescription)} | ${escCell(frF.shortDescription)} | ${escCell(esF.shortDescription)} | ${escCell(nlF.shortDescription)} |`,
    `| **Aufgabe (informell / du)** | ${escCell(f.taskDu)} | ${escCell(enF.taskDu)} | ${escCell(frF.taskDu)} | ${escCell(esF.taskDu)} | ${escCell(nlF.taskDu)} |`,
    `| **Aufgabe (formell / Sie)** | ${escCell(f.taskSie)} | ${escCell(enF.taskSie)} | ${escCell(frF.taskSie)} | ${escCell(esF.taskSie)} | ${escCell(nlF.taskSie)} |`,
    `| **Praxisbeispiel** | ${escCell(f.example)} | ${escCell(enF.example)} | ${escCell(frF.example)} | ${escCell(esF.example)} | ${escCell(nlF.example)} |`,
    `| **5 Schritte** | ${escCell(fmtSteps(f.steps))} | ${escCell(fmtSteps(enF.steps))} | ${escCell(fmtSteps(frF.steps))} | ${escCell(fmtSteps(esF.steps))} | ${escCell(fmtSteps(nlF.steps))} |`,
  );
  if (f.didacticWarning || enF.didacticWarning || frF.didacticWarning || esF.didacticWarning || nlF.didacticWarning) {
    lines.push(
      `| **Warnhinweis** | ${escCell(f.didacticWarning)} | ${escCell(enF.didacticWarning)} | ${escCell(frF.didacticWarning)} | ${escCell(esF.didacticWarning)} | ${escCell(nlF.didacticWarning)} |`,
    );
  }
  lines.push('');
});

const output = lines.join('\n');
if (outPath) {
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  fs.writeFileSync(path.resolve(outPath), output, 'utf8');
  console.log(`Review tables written to ${path.resolve(outPath)} (${lines.length} lines)`);
} else {
  process.stdout.write(output);
}
