# Release Review Checklist

Normative Quelle:
https://git.2p4.org/Christian/Agent-Memory/src/branch/main/25_Development/standards/haak3-webapps/docs/review-checklist.md

## Release-Metadaten

- **Version:** `0.1.0` (Release `1.0.0` vorbereitet; Bump erst nach Erfüllung der Betreiber-Gates)
- **Prüfdatum:** `2026-12-17` (automatisierte Prüfung; Geräte- und Betreiber-Gates offen)
- **Prüfende Person:** `Christian Haake`
- **Stage-Revision / URL:** `https://stage.pic.haak3.de` (Commit `5816735`, Version `7e822841-081e-4c5f-9b38-56aa70d04800`, Build-Stempel `58167354acb223dbb0b97a05a76316a35e7fde53`, deployt und live verifiziert am `2026-12-17`)
- **Rollback-Build / Datenpfad:** Produktionsstand `798d6f2` (Version `affa49f8-a33b-4beb-a84a-3e1b15e7bdd9`); Rollback-Build für `1.0.0` vor Release festlegen (Betreiber-Gate)

## Produkt

- [x] Zielgruppe und Bildungszweck sind explizit dokumentiert. (`docs/project.md`)
- [x] Kernablauf funktioniert vollständig ohne Login. (kein Login im Code; `tests/e2e/workshop.spec.ts`, `tests/e2e/shell.spec.ts`)
- [x] Leerzustände und Wiederherstellungspfade sind klar verständlich. (`src/App.test.tsx`: Korruptionssicherung/Recovery-Hinweis, Zurücksetzen mit Bestätigung; `tests/e2e/workshop.spec.ts`)
- [x] Destruktive Aktionen schützen bestehende Eingaben durch Bestätigung. (`src/App.test.tsx`: Reset nur nach Bestätigung, Überschreibschutz beim Beispiel Laden)

## Design und Responsivität

- [x] Semantische Design-Tokens aus dem Standard werden genutzt. (`src/styles/tokens.css`, geprüft am `2026-12-16`)
- [x] Orange Aktions- und Markenrollen wahren sicheren Kontrast (`--on-brand` auf `--brand`, Weiß auf `--primary`). (44 Paarungen gemessen, 0 Abweichungen, siehe `docs/contrast-dark-mode.md`; erneut `npm run test:contrast` am `2026-12-17`)
- [x] App-Name/Logo führt im Header; Identitätslink erhält die aktuelle Arbeit. (`src/App.tsx` Brand-Link auf `/`; Zustand auf Inhaltsseiten erhalten in `src/App.test.tsx`)
- [x] Header, Footer und Inhaltsseiten folgen den gemeinsamen Mustern (`1.2.0-draft`). (`tests/e2e/shell.spec.ts`, `tests/e2e/locale.spec.ts`, Creator-Footer-Vertrag)
- [x] Kernablauf funktioniert bei `320px`, `360px`, `390px`, `768px` und `1440px` sowie bei `200%` Zoom ohne horizontalen Seitenüberlauf. (automatisiert geprüft am `2026-12-17`, `tests/e2e/responsive.spec.ts` und `tests/e2e/a11y.spec.ts`; Geräteprüfung bleibt offen)
- [x] Header-Informationsmenü (`≥ 44×44` px) exponiert `aria-expanded`, schließt mit `Escape` (inkl. Fokusrückgabe) sowie Außenklick und bündelt Informations- und Rechtsseiten. (`tests/e2e/shell.spec.ts`, `tests/e2e/a11y.spec.ts`)
- [x] Kompakter Footer enthält `haak3`-Attribution, wahre Lokal-Verarbeitungsnotiz, aktiv-orangen `Unterstützen`-Link (`≥ 44×44` px) und `Weitere Apps` (`≥ 44×44` px). (automatisiert geprüft am `2026-12-16`, erneut durch `tests/e2e/shell.spec.ts` am `2026-12-17`)
- [x] Sprachauswahl zeigt ausschließlich vollständig übersetzte Sprachen. (UI-Chrome und sieben Inhaltsseiten vollständig seit W5; Katalog-Fachinhalte seit M5/#31–#36 als Overlays für `en`, `fr`, `es`, `nl` vollständig und test-erzwungen; `tests/e2e/locale.spec.ts`, `src/data/catalog.test.ts`; Übersetzungsqualität als KI-Entwurf offen in #39, siehe `docs/standard-conformance.md`)
- [ ] Fachliche Betreiberprüfung der Katalog-Übersetzungen je Sprache (#39): Terminologie (`docs/terminology-en|fr|es|nl.md`), 33 Formate, Curricula, Glossar und KI-Skills gegen die deutsche Fassung prüfen und freigeben.

## Barrierefreiheit

- [x] Primärer Arbeitsablauf ist vollständig per Tastatur bedienbar. (automatisiert geprüft am `2026-12-17`, siehe `docs/accessibility-pruefung.md` und `tests/e2e/a11y.spec.ts`)
- [x] Fokus ist jederzeit sichtbar und kehrt nach Dialogen/Menüs zum Auslöser zurück. (automatisiert geprüft am `2026-12-17`; Befund F-1 behoben, Menu-/Drawer-Escape in `tests/e2e/shell.spec.ts` und `tests/e2e/workshop.spec.ts`)
- [x] Alle Formularfelder haben dauerhaft sichtbare Labels und verknüpfte Fehlermeldungen. (`PlannerSidebar.tsx`/`RemixWorkshop.tsx`: Labels und `aria-describedby`/`role="alert"`; am `2026-12-17` geprüft)
- [x] Zentrale Interaktionsziele messen mindestens `44×44` CSS-Pixel. (automatisiert geprüft am `2026-12-16`; Sprachumschalter zusätzlich in `tests/e2e/locale.spec.ts` am `2026-12-17`, zentrale Ziele in `tests/e2e/a11y.spec.ts`)
- [x] Projekt-Aktionsleiste bietet Icon-only `Undo`/`Redo` (`44×44` px, `aria-label`, Tooltip, Tastenkürzel), `Projekt`-Menü (`Laden`, `Speichern`, getrenntes bestätigtes `Zurücksetzen`) und primäres `Exportieren`-Menü (`print:hidden`). (`tests/e2e/shell.spec.ts`, `tests/e2e/exports.spec.ts`, `src/App.test.tsx`)
- [x] Statusmeldungen (`role="status"` / `role="alert"`) verschieben den Fokus nicht. (automatisiert geprüft am `2026-12-16`, `tests/e2e/a11y.spec.ts`)

## Daten und Datenschutz

- [x] `localStorage`-Schlüssel und Projektdateien sind versioniert (`schemaVersion: 2`, mit automatischer Lesemigration für `schemaVersion: 1`). (`docs/architecture.md`: `pic.project.v1`, `pic.locale.v1`, `pic.project.corrupt-backup.v1`, `pic.intro-seen.v1`; `src/domain/projectCodec.test.ts`, `src/domain/projectCodec.migration.test.ts`)
- [x] Importierte Dateien werden vor Zustandsersetzung laufzeitvalidiert. (`src/domain/projectCodec.test.ts`)
- [x] Dateigrößen- und Feldlimits sind aktiv; fehlerhafte Importe erhalten das aktuelle Projekt. (`src/domain/projectCodec.test.ts`: 2-MB-Limit, Feldgrenzen, Schema-Versionen)
- [x] Unlesbare lokale Speicherstände werden vor Neuinitialisierung gesichert (`pic.project.corrupt-backup.v1`). (`src/App.test.tsx`)
- [ ] Datenschutzerklärung stimmt exakt mit Netzwerkverhalten und CSP überein. (**Betreiber-Gate:** rechtliche Endprüfung und Freigabe offen; technisch belegt: `connect-src 'none'` in `public/_headers` und im Smoke-Test)

## Inhalte und Rechtliches

- [x] `/hilfe`, `/ueber`, `/kontakt`, `/unterstuetzung`, `/agb`, `/datenschutz` und `/impressum` funktionieren bei Direktaufruf und Browser-Zurück/Vorwärts. (`tests/e2e/shell.spec.ts`, `src/App.test.tsx`; `popstate`-Behandlung in `src/App.tsx`)
- [x] Kontakt- und Unterstützen-Seite nutzen die bestätigten Creator-Profile, die zugewiesenen Atlassian-Formulare und `apps@haak3.de` ohne Projektdaten im Mail-Link. (`src/content/pages.test.ts` prüft alle fünf Sprachen)
- [x] Externe Links öffnen mit `target="_blank"` und `rel="noopener noreferrer"` ohne Drittanbieter-Embeds. (`ContentPageView.tsx`, `src/App.test.tsx`, `public/_headers` mit `frame-ancestors 'none'`/`connect-src 'none'`)
- [x] GitHub-Repository-Icon wird erst nach bestätigter öffentlicher Sichtbarkeit aktiviert. (Sichtbarkeit am `2026-12-16` bestätigt, Icon aktiv)
- [x] Markdown-Rendering lässt kein unsicheres Roh-HTML zu. (`react-markdown` ohne `rehype-raw`, dokumentiert in `docs/architecture.md`)
- [ ] **Betreiber-Pflicht vor Release:** `AGB`, `Datenschutz` und `Impressum` (sowie alle KI-Übersetzungen inkl. Verbindlichkeitshinweis) sind durch Christian Haake rechtlich abgenommen. (**Vorbereitet auf Stage (`5816735`):** Alle 15 Dateien sind vollständig mit Anschrift und Cloudflare-Workers-Assets-Angaben ausgefüllt; nur deine Endfreigabe für `#24` steht noch aus)

## Offene Betreiber-Pruefungen

Die automatisierten Screenreader- und Zoom-Pruefungen sind in `docs/accessibility-pruefung.md` dokumentiert. Die folgenden Punkte bleiben offen:

- [ ] Screenreader-Durchlauf des Hauptworkflows (VoiceOver macOS und iOS, NVDA Windows) — `B-1` bis `B-3`
- [ ] `200 %` Zoom im echten Browser (Firefox, Edge, Safari) und auf dem Smartphone — `B-4` und `B-5`
- [ ] Hochkontrastmodus und `prefers-contrast` — `B-6`
- [ ] Dark Mode mit Screenreader durchlaufen — `B-7`
- [x] Stage-DNS und Stage-Deploy für `https://stage.pic.haak3.de` (deployt am `2026-12-17`, Commit `5816735`, Version `7e822841-081e-4c5f-9b38-56aa70d04800`; Stage-Smoke Exit `0`, Live-Playwright `5/5`)
- [ ] Cloudflare-„Workers Builds: pruefungsideencreator“-Check im Dashboard prüfen
- [ ] Rollback-Build für `1.0.0` festlegen und Produktions-Deploy mit anschließender Live-Verifikation freigeben
- [ ] KI-Übersetzungen der Katalog-Fachinhalte und Skills fachlich freigeben (#39; vier Sprachen, siehe oben)

## Engineering und Creator-Sync

- [x] `npm run lint`, `npm run typecheck`, `npm run test` und `npm run build` bestehen. (`npm run verify` am `2026-12-17` Exit `0`: `80` Unit-Tests, `29` E2E-Tests, Kontrast `44`/`0`, Build ohne Chunk-Warnung über `500 kB`)
- [x] Erneuter Aufruf von `node scripts/sync-creator.mjs` auf denselben Commit ergibt ein leeres Diff. (`2026-12-17`, Exit `0`, `Changed files including ledger: 0`)
- [x] `LICENSE`, `README.md` und `package.json` deklarieren einheitlich `GPL-3.0-only`. (`LICENSE` vorhanden, `README.md` und `package.json` geprüft)
- [x] Produktions-Header (`public/_headers`) und Cache-Regeln wurden gegen den gebauten Stand geprüft. (`dist/_headers` identisch mit `public/_headers`; `npm run smoke:production -- https://pic.haak3.de` am `2026-12-17` Exit `0` inklusive HSTS, CORP und `connect-src 'none'`)
