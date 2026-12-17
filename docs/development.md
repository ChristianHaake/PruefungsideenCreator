# Entwicklung und Prüfstatus

## Stand 2026-12-17 (Wellen W0–W4, Branch `feat/export-suite`)

| Bereich | Stand |
| --- | --- |
| Lokale Prüf-Runtime | Node.js `v26.8.1`, npm `11.19.0` (Ziel-Runtime `22.13.0`; CI nutzt Node `22`) |
| W0 (`feat/m1-closeout`) | `npm run typecheck`, `npm run lint`, `npm run test` (`40/40`), `npm run test:contrast` (`44`, `0` Abweichungen), `npm run build`, `npm run test:e2e:chromium` (`18`) — alle Exit `0` |
| W1 Export-Suite (`#10`–`#13`) | `markdownExport`, `docxExport`, `odtExport` mit `fflate@0.8.4` (MIT, dynamischer Import); Druckmodi `merkliste`/`gesamt` mit `@page` und `.print-header`; Merklisten-Kontext-Update mit `updatedAt`; 6 Menüeinträge; Tests: `13` Export-Tests, E2E `exports.spec.ts` (`3`) — Exit `0` |
| W2 Remix (`#15`) | `REMIX_CONSTANTS` auf Issue-Fassung umgestellt (Kriterientransparenz, Quellen-/KI-Transparenz, Eigenleistung); tastaturbedienbare 5×4-Matrix mit `aria-pressed`, `role="grid"` und Live-Kopplungs-Ampel; `fbgExport.test.ts` deckt alle `33` Formate ab; `#16`-Prüfliste als Issue-Kommentar (Betreiber-Gate) |
| W3 (`#18`, `#19`, `#20`) | Schulform `allgemein` mit 25 Fächern und sachlichem Rahmen ohne NDS-Paragrafenpflicht; NDS-Wordschweif in UI, Prompts und Glossar neutralisiert; i18n Stufe 1 (`src/i18n/`), Sprachumschalter, `pic.locale.v1`, 5 Locales für UI-Chrome; `content/en/` mit 7 Seiten, `fr`/`es`/`nl` fallen auf Deutsch zurück (getestet) |
| W4 (`#22`–`#24`) | `chunkSizeWarningLimit: 500`, `advancedChunks` (rolldown): `index` `174.92 kB`, `vendor` `230.88 kB`, `formats` `110.58 kB`, `ContentPageView` lazy `184.68 kB`, Export-Chunks dynamisch — keine Chunk-Warnung; `workshop.spec.ts` (`3` Tests); `wrangler.jsonc` mit Produktionsroute `pic.haak3.de` |
| Gesamtprüfung nach allen Wellen | `npm run typecheck` Exit `0`; `npm run lint` Exit `0`, `0` Warnungen; `npm run test` Exit `0`, `70` Tests; `npm run build` Exit `0`; `npm run test:contrast` Exit `0`, `44` Prüfungen, `0` Abweichungen; `npm run test:e2e:chromium` Exit `0`, `26` Tests |
| Merge und CI (`main`) | Pull Request `#29` gemergt (`798d6f2`); CI-Lauf `49937179472` auf `main` erfolgreich (Verify-Gate mit `26` E2E-Tests) |
| Produktions-Deploy | `BUILD_COMMIT=798d6f2… npm run build` Exit `0`; `npx wrangler deploy --env="" --domains pic.haak3.de --tag 798d6f2` Exit `0`, Version `affa49f8-a33b-4beb-a84a-3e1b15e7bdd9` |
| Live-Verifikation Produktion | Alle 8 Routen auf `https://pic.haak3.de` liefern HTTP `200`; `build-commit` ist `798d6f20a2ccd0f2cafdc02c95365802cf1a51cd`; Security-Header inklusive `connect-src 'none'` entsprechen `public/_headers`. Prüfung per `curl --resolve` gegen den Cloudflare-Edge (`104.21.16.228`) |
| Nicht ausgeführt | `npm run smoke:production`: der lokale Router-Resolver loest `pic.haak3.de` nicht auf (Stand wie im Handoff); `verify` und die Live-Pruefung decken die Grenzen ab. Stage-Worker und DNS für `stage.pic.haak3.de` fehlen weiter |

## Historisch: Stand 2026-12-16

| Bereich | Stand (2026-12-16) |
| --- | --- |
| Ziel-Runtime (CI & `.node-version`) | Node.js `22.13.0` (`>=22.13.0 <23`), npm `>=10` |
| Lokale Prüf-Runtime in dieser Sitzung | Node.js `v26.8.1`, npm `11.19.0` (Abweichung zur Ziel-Runtime `22.x`; CI nutzt Node `22`) |
| Installation (`npm install`) | In dieser Sitzung nicht erneut ausgeführt; Abhaengigkeiten unveraendert aus dem Bestand vom `2026-12-16` |
| Creator-Referenz-Sync (`scripts/sync-creator.mjs`) | Erfolgreich (`node scripts/sync-creator.mjs /Users/christianhaake/Gitea/Agent-Memory 599dc4d59dfb52785d986decc53235a838a15af5`, Exit `0`, `Changed files including ledger: 0`) |
| Statische Prüfungen (`npm run typecheck`, `npm run lint`) | Erfolgreich (Exit `0`, `0` Warnungen). Ein vorbestehender Fehler in `src/components/GlossaryText.tsx` (`react-hooks/immutability`) wurde behoben |
| Unit- und Komponententests (`npm run test`) | Erfolgreich (Exit `0`, `6` Testdateien, `40/40` Tests bestanden); neu: `src/content/skills.test.ts` (Frontmatter, Datenschutz, Ansprache, Anbieterneutralität, 5×4-Parität, JSON-Validierung) und `src/components/SkillLibrary.test.tsx` |
| Kontrastpruefung (`npm run test:contrast`) | Erfolgreich (Exit `0`, `44` Pruefungen, `0` Abweichungen). Protokoll in `docs/contrast-dark-mode.md` |
| Produktionsbuild (`npm run build`) | Erfolgreich (Exit `0`, `dist/assets/index-*.js` `666.73 kB`, Chunk-Warnung ueber `500 kB`) |
| Browser-E2E (`npm run test:e2e:chromium`) | Erfolgreich (Exit `0`, `18` Tests bestanden, davon `2` neue Tests in `tests/e2e/skills.spec.ts` fuer Kopieren, Download, Vorschau und `320 px` ohne Ueberlauf). Chromium wurde lokal ueber `npx playwright install chromium` installiert |
| KI-Skills (Epic `#6`) | Umgesetzt und geprueft: `skill/pruefungsideen-ausarbeitung/SKILL.md`, erweitertes `skill/pruefungsideen-config/SKILL.md`, statische Bündelung in `src/content/skills.ts`, Bibliothek in `src/components/SkillLibrary.tsx` auf `/hilfe`; `connect-src 'none'` unveraendert |
| Barrierefreiheitspruefung | Erfolgreich (Accessibility-Baum und 200-Prozent-Zoom automatisiert geprueft, `11` neue Tests in `tests/e2e/a11y.spec.ts`). Protokoll in `docs/accessibility-pruefung.md`; Geraetepruefung bleibt offen |
| Befund F-1 (Fokusrueckgabe) | Behoben: Nach dem Schliessen des Dialogs `Beispielprojekt laden` kehrt der Fokus zum Ausloeser des Projektmenues zurueck (`src/App.tsx`) |
| Live-Verifikation Produktion | Erfolgreich: Alle oeffentlichen Routen auf `https://pic.haak3.de` liefern HTTP `200`; `build-commit` ist `426d31f6d5041f79fcc05615a8e34998a4e06ece`. Pruefung per `curl --resolve` gegen den Cloudflare-Edge (`104.21.16.228`) |
| Merge und CI (`main`) | Pull Request `#25` gemergt (Merge-Commit `5a9e842`); CI-Lauf `49904253524` auf `main` erfolgreich (Verify-Gate mit `5` Playwright-Tests) |

## Vorgehen bei Pruefungen

1. Pruefe die aktive Node- und npm-Version (`node -v`, `npm -v`) und dokumentiere Abweichungen zur Ziel-Runtime `22.x`.
2. Fuehre nach Codeaenderungen `npm run lint`, `npm run typecheck`, `npm run test` und `npm run build` aus.
3. Installiere fuer lokale Browser-Vertragstests einmalig `npx playwright install chromium` und fuehre `npm run test:e2e:chromium` aus.
4. Pruefe die Kontrastverhaeltnisse mit `npm run test:contrast`. Das Skript liest `src/styles/tokens.css` und veraendert nichts.
5. Stoppe laufende `vite preview`-Prozesse vor einem erneuten `npm run build`.
6. Dokumentiere nicht ausgefuehrte Pruefungen ausdruecklich.
