# Release Review Checklist

Normative Quelle:
https://git.2p4.org/Christian/Agent-Memory/src/branch/main/25_Development/standards/haak3-webapps/docs/review-checklist.md

## Release-Metadaten

- **Version:** `0.1.0-draft` (Initiales Framework vor Fachgestaltung)
- **Prüfdatum:** `Noch vor erstem Release auszuführen`
- **Prüfende Person:** `Christian Haake`
- **Stage-Revision / URL:** `https://stage.pic.haak3.de` (noch nicht bereitgestellt)
- **Rollback-Build / Datenpfad:** `Initialrelease — vor 1.0.0 festlegen`

## Produkt

- [ ] Zielgruppe und Bildungszweck sind explizit dokumentiert.
- [ ] Kernablauf funktioniert vollständig ohne Login.
- [ ] Leerzustände und Wiederherstellungspfade sind klar verständlich.
- [ ] Destruktive Aktionen schützen bestehende Eingaben durch Bestätigung.

## Design und Responsivität

- [x] Semantische Design-Tokens aus dem Standard werden genutzt. (`src/styles/tokens.css`, geprueft am `2026-12-16`)
- [x] Orange Aktions- und Markenrollen wahren sicheren Kontrast (`--on-brand` auf `--brand`, Weiß auf `--primary`). (44 Paarungen gemessen, 0 Abweichungen, siehe `docs/contrast-dark-mode.md`)
- [ ] App-Name/Logo führt im Header; Identitätslink erhält die aktuelle Arbeit.
- [ ] Header, Footer und Inhaltsseiten folgen den gemeinsamen Mustern (`1.2.0-draft`).
- [x] Kernablauf funktioniert bei `320px`, `360px`, `390px`, `768px` und `1440px` sowie bei `200%` Zoom ohne horizontalen Seitenüberlauf. (automatisiert geprueft am `2026-12-16`, `tests/e2e/responsive.spec.ts` und `tests/e2e/a11y.spec.ts`; Geraetepruefung bleibt offen)
- [ ] Header-Informationsmenü (`≥ 44×44` px) exponiert `aria-expanded`, schließt mit `Escape` (inkl. Fokusrückgabe) sowie Außenklick und bündelt Informations- und Rechtsseiten.
- [x] Kompakter Footer enthält `haak3`-Attribution, wahre Lokal-Verarbeitungsnotiz, aktiv-orangen `Unterstützen`-Link (`≥ 44×44` px) und `Weitere Apps` (`≥ 44×44` px). (automatisiert geprueft am `2026-12-16`)
- [ ] Sprachauswahl zeigt ausschließlich vollständig übersetzte Sprachen; fehlende Zielsprachen (`en`, `fr`, `es`, `nl`) sind in `docs/standard-conformance.md` erfasst.

## Barrierefreiheit

- [x] Primärer Arbeitsablauf ist vollständig per Tastatur bedienbar. (automatisiert geprueft am `2026-12-16`, siehe `docs/accessibility-pruefung.md`)
- [x] Fokus ist jederzeit sichtbar und kehrt nach Dialogen/Menüs zum Auslöser zurück. (automatisiert geprueft am `2026-12-16`; Befund F-1 aus dem Dialog `Beispielprojekt laden` ist behoben)
- [ ] Alle Formularfelder haben dauerhaft sichtbare Labels und verknüpfte Fehlermeldungen.
- [x] Zentrale Interaktionsziele messen mindestens `44×44` CSS-Pixel. (automatisiert geprueft am `2026-12-16`)
- [ ] Projekt-Aktionsleiste bietet Icon-only `Undo`/`Redo` (`44×44` px, `aria-label`, Tooltip, Tastenkürzel), `Projekt`-Menü (`Laden`, `Speichern`, getrenntes bestätigtes `Zurücksetzen`) und primäres `Exportieren`-Menü (`print:hidden`).
- [x] Statusmeldungen (`role="status"` / `role="alert"`) verschieben den Fokus nicht. (automatisiert geprueft am `2026-12-16`)

## Daten und Datenschutz

- [ ] `localStorage`-Schlüssel und Projektdateien sind versioniert (`schemaVersion: 1`).
- [ ] Importierte Dateien werden vor Zustandsersetzung laufzeitvalidiert.
- [ ] Dateigrößen- und Feldlimits sind aktiv; fehlerhafte Importe erhalten das aktuelle Projekt.
- [ ] Unlesbare lokale Speicherstände werden vor Neuinitialisierung gesichert (`pic.project.corrupt-backup.v1`).
- [ ] Datenschutzerklärung stimmt exakt mit Netzwerkverhalten und CSP überein.

## Inhalte und Rechtliches

- [ ] `/hilfe`, `/ueber`, `/kontakt`, `/unterstuetzung`, `/agb`, `/datenschutz` und `/impressum` funktionieren bei Direktaufruf und Browser-Zurück/Vorwärts.
- [ ] Kontakt- und Unterstützen-Seite nutzen die bestätigten Creator-Profile, die zugewiesenen Atlassian-Formulare und `apps@haak3.de` ohne Projektdaten im Mail-Link.
- [ ] Externe Links öffnen mit `target="_blank"` und `rel="noopener noreferrer"` ohne Drittanbieter-Embeds.
- [x] GitHub-Repository-Icon wird erst nach bestätigter öffentlicher Sichtbarkeit aktiviert. (Sichtbarkeit am `2026-12-16` bestaetigt, Icon aktiv)
- [ ] Markdown-Rendering lässt kein unsicheres Roh-HTML zu.
- [ ] **Betreiber-Pflicht vor Release:** `AGB`, `Datenschutz` und `Impressum` (sowie etwaige KI-Übersetzungen inkl. Verbindlichkeitshinweis) sind durch Christian Haake vollständig ausgefüllt und rechtlich freigegeben.

## Offene Betreiber-Pruefungen

Die automatisierten Screenreader- und Zoom-Pruefungen sind in `docs/accessibility-pruefung.md` dokumentiert. Die folgenden Punkte bleiben offen:

- [ ] Screenreader-Durchlauf des Hauptworkflows (VoiceOver macOS und iOS, NVDA Windows) — `B-1` bis `B-3`
- [ ] `200 %` Zoom im echten Browser (Firefox, Edge, Safari) und auf dem Smartphone — `B-4` und `B-5`
- [ ] Hochkontrastmodus und `prefers-contrast` — `B-6`
- [ ] Dark Mode mit Screenreader durchlaufen — `B-7`

## Engineering und Creator-Sync

- [ ] `npm run lint`, `npm run typecheck`, `npm run test` und `npm run build` bestehen.
- [ ] Erneuter Aufruf von `node scripts/sync-creator.mjs` auf denselben Commit ergibt ein leeres Diff.
- [ ] `LICENSE`, `README.md` und `package.json` deklarieren einheitlich `GPL-3.0-only`.
- [ ] Produktions-Header (`public/_headers`) und Cache-Regeln wurden gegen den gebauten Stand geprüft.
