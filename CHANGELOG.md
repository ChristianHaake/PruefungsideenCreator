# Changelog

Alle wesentlichen Änderungen an `PruefungsideenCreator`.

## [1.0.0] – 2026-12-17 (Release-Vorbereitung, Betreiber-Gates offen)

> Status: Alle Meilensteine M1–M5 sowie alle 15 ausgefüllten Rechtstexte (`de|en|fr|es|nl`) und der 5-Sprachen-Prüfgenerator (`npm run review:tables`) sind als Commit `5816735` umgesetzt, in GitHub Actions (`50055604400`, Node 22) grün verifiziert und auf `https://stage.pic.haak3.de` (Version `7e822841-081e-4c5f-9b38-56aa70d04800`) live geprüft. Bis zu deiner Endfreigabe der Betreiber-Gates (`#16`, `#24`, `#39` sowie Gerätechecks `B-1`–`B-7`) bleibt `package.json` auf `0.1.0` und Produktion (`https://pic.haak3.de`) auf `798d6f2`.

### M5 – Katalog-Lokalisierung & Projektdatei Schema 2 (Arbeitszweig `feat/m5-katalog-lokalisierung`; Betreiber-Review #39 offen)

- Fachinhalte in allen fünf Sprachen: 33 Formate, Curricula mit Kompetenz-Labels und Erlasshinweisen, 5×4-Remix, Glossar mit Sprach-Aliasen, Beispielprojekte, Domänen-/Prompt-/Exporttexte und beide KI-Skills als Text-Overlays unter `src/data/locales/<locale>/` bzw. `skill/<id>/locales/<locale>/`; Deutsch bleibt kanonische Struktur- und Fallback-Quelle (`deCatalog`), der Sprachwechsel lädt Overlay-Chunks nach (`catalog-en/fr/es/nl`, jeder unter `500 kB`).
- Projektdatei Schema 2: Kompetenzen als sprachneutrale IDs (`<subject>:<stage>:<index>`, Snapshot-Test), Migration von v1 mit Zählbericht verworfener Labels, Merkliste mit Sprachmarkierung (`locale`/`contextLocale`), gespeicherte Texte werden nie übersetzt.
- Exporte, Prompts, FBG-Payload und Validierungsfehler folgen der aktiven Sprache; FBG `language` nutzt die Locale, Kategorie- und Item-IDs bleiben identisch zu `de`.
- Terminologielisten je Sprache in `docs/terminology-en|fr|es|nl.md`; alle Übersetzungen sind KI-Entwürfe bis zur fachlichen Betreiberprüfung (#39).
### M1 – Design-Audit, Mobile-UX & KI-Skills

- Dark Mode über `prefers-color-scheme`, mobiler Filter-Drawer mit Escape/Fokusrückgabe, kuratierte Beispielbibliothek mit Überschreibschutz.
- Zwei portable KI-Skills (`skill/pruefungsideen-config/SKILL.md`, `skill/pruefungsideen-ausarbeitung/SKILL.md`) und Skill-Bibliothek auf `/hilfe` mit Kopieren, Download und Vorschau.

### M2 – Export-Suite, 5×4-Remix & 33 Formate

- Lokale Exporte als Markdown, Druck-PDF (Merkliste/Gesamt), DOCX und ODT (`fflate@0.8.4`, dynamischer Import) sowie `.pruefungsideen`-Projektdatei.
- Merklisten-Kontext-Update mit `updatedAt`, 5×4-Remix-Matrix mit Live-Kopplungs-Ampel und vollständiger 33-Format-Katalog.

### M3 – Mehrsprachigkeit & Überregionalität

- Schulform `allgemein` als überregionale Rahmenoption ohne NDS-Paragrafenpflicht.
- W3/Stufe 1: i18n-Grundlage und `content/en/`.
- W5/Stufe 2 (`#17`, `#19`, `#20`): vollständige UI- und Komponententexte für `de|en|fr|es|nl` über `LocaleProvider`/`useT()`, alle sieben Inhalts- und Rechtsseiten in allen fünf Sprachen (`content/{fr,es,nl}/` mit 21 neuen Dateien), exakte Verbindlichkeitshinweise der KI-übersetzten Rechtstexte mit Direktlink (`?lang=de`), standardkonformer Sprachumschalter (Flaggen, `lang` je `<option>`, volle Sprachnamen als `aria-label`, `44×44` CSS px), locale-abhängiges Exportdatum und vollständig Markdown-getriebene Kontakt-/Unterstützungsseiten. Formatkatalog, Curricula, Glossar und Skill-Texte bleiben dokumentiert deutsch.

### M4 – QA, Performance, Rechtliches & Release-Vorbereitung

- W4 (`#22`–`#24`): Code-Splitting mit Chunks unter `500 kB`, Playwright-Vertragstests und Produktionsroute `pic.haak3.de`.
- W6 (`#21`, `#24`): `npm run verify` enthält `test:contrast`; `smoke-production.mjs` prüft zusätzlich `cross-origin-resource-policy`, `strict-transport-security` und `connect-src 'none'`; `wrangler.jsonc` definiert unter `env.stage` einen eigenen `assets`-Block und `compatibility_date`; Dokumentation, Review-Checkliste und dieser Changelog aktualisiert.

### Prüfstand und Referenzen

- Lokale Prüfung `2026-12-17`: `npm run verify` Exit `0` (Lint `0` Warnungen, Typecheck, `80` Unit-Tests, Build, Kontrast `44` Prüfungen/`0` Abweichungen, `29` E2E-Tests inklusive `tests/e2e/locale.spec.ts`).
- `npm run smoke:production -- https://pic.haak3.de` Exit `0` gegen die zuletzt deployte Produktion (`798d6f2`).
- Stage `https://stage.pic.haak3.de` am `2026-12-17` mit Commit `5816735` deployt (Version `7e822841-081e-4c5f-9b38-56aa70d04800`, Build-Commit-Stempel `58167354acb223dbb0b97a05a76316a35e7fde53`): Stage-Smoke Exit `0` (Routen, Header, Stempel) und Live-Playwright (`locale.spec.ts` + `shell.spec.ts`) `5/5` bestanden. GitHub Actions CI-Lauf `50055604400` auf `main` (Node 22) erfolgreich.
- Commit-Referenzen: M1 über PR `#25` (`5a9e842`), KI-Skills über PR `#28` (`426d31f`), W0–W4/M2 über PR `#29` (`798d6f2`, live). W5/W6: Commit `3db229d` (Stage `c6eabb40-b254-4c4c-a757-1431aa0a691b`, Produktion unverändert).
