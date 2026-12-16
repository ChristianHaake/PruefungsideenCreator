import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type MouseEvent,
} from 'react';
import {
  BookOpen,
  Coffee,
  Download,
  File,
  FileDown,
  FileJson,
  FileText,
  Folder,
  HelpCircle,
  Printer,
  Redo2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Undo2,
  Upload,
} from 'lucide-react';
import { CreatorFooter } from './creator/CreatorFooter';
import {
  CreatorActionBar,
  CreatorActionMenu,
  CreatorDialog,
  CreatorHeader,
  CreatorInfoMenu,
  CreatorStatus,
} from './creator/CreatorShell';
import { copyFor } from './creator/creator-copy';
import { APP_CONFIG } from './config/appConfig';
import { CONTENT_PAGES, resolveRoute } from './content/pages';
import { SUBJECTS } from './data/curriculaNds';
import { EXAMPLE_PROJECTS, type ExampleProject } from './data/exampleProjects';
import type { ExamFormat } from './data/formatsCatalog';
import type { AiRoleId, GlossaryEntry } from './data/remixAndGlossary';
import {
  buildFbgFilename,
  buildFeedbackbogenConfigV5,
} from './domain/fbgExport';
import {
  buildExportDocument,
  formatExportDate,
} from './domain/exportDocument';
import {
  buildContextLabel,
  buildFormatSummaryText,
  countActiveFilters,
  scoreFormats,
  type LocalRemixOutput,
  type ScoredFormat,
} from './domain/plannerEngine';
import {
  buildProjectFilename,
  isProjectNonEmpty,
  parseProjectJson,
  serializeProject,
  type ExamIdeaProject,
} from './domain/projectCodec';
import { BookmarkSection } from './components/BookmarkSection';
import { ContentPageView } from './components/ContentPageView';
import { FormatDeck } from './components/FormatDeck';
import { LegalBanner } from './components/LegalBanner';
import { PlannerSidebar } from './components/PlannerSidebar';
import { RemixWorkshop } from './components/RemixWorkshop';
import { useProjectState } from './state/useProjectState';

const LOCALE = 'de' as const;
const INTRO_STORAGE_KEY = 'pic.intro-seen.v1';

type PendingDialog =
  | { kind: 'reset' }
  | { kind: 'overwrite-import'; nextProject: ExamIdeaProject; filename: string }
  | { kind: 'glossary'; entry: GlossaryEntry }
  | { kind: 'examples' }
  | { kind: 'overwrite-example'; example: ExampleProject }
  | null;

function downloadTextFile(filename: string, content: string) {
  const type = filename.toLowerCase().endsWith('.md')
    ? 'text/markdown;charset=utf-8'
    : 'application/json';
  const blob = new Blob([content], { type });
  const objectUrl = URL.createObjectURL(blob);
  try {
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function downloadBinaryFile(
  filename: string,
  bytes: Uint8Array,
  mimeType: string,
) {
  const blob = new Blob([new Uint8Array(bytes)], { type: mimeType });
  const objectUrl = URL.createObjectURL(blob);
  try {
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

type PrintMode = 'merkliste' | 'gesamt';

function readInitialIntroOpen(): boolean {
  try {
    return window.localStorage.getItem(INTRO_STORAGE_KEY) !== '1';
  } catch {
    return false;
  }
}

export function App() {
  const copy = copyFor(LOCALE);
  const {
    project,
    canUndo,
    canRedo,
    recoveredFromCorruptStorage,
    storageAvailable,
    updateFilters,
    updateRemix,
    toggleFormatBookmark,
    addBookmark,
    updateBookmark,
    removeBookmark,
    replaceProject,
    resetProject,
    undo,
    redo,
  } = useProjectState();

  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [introOpen, setIntroOpen] = useState(readInitialIntroOpen);
  const [statusMessage, setStatusMessage] = useState(() => {
    if (recoveredFromCorruptStorage) {
      return 'Hinweis: Ein beschädigter lokaler Speicherstand wurde gesichert und ein leerer Entwurf gestartet.';
    }
    if (!storageAvailable) {
      return 'Hinweis: Lokaler Browserspeicher ist deaktiviert. Bitte sichere deinen Entwurf vor dem Schließen als Datei.';
    }
    return '';
  });
  const [statusUrgent, setStatusUrgent] = useState(recoveredFromCorruptStorage);
  const [isSaving, setIsSaving] = useState(false);
  const [pendingDialog, setPendingDialog] = useState<PendingDialog>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [printMode, setPrintMode] = useState<PrintMode>('gesamt');
  const [printTick, setPrintTick] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const workspaceHeadingRef = useRef<HTMLHeadingElement>(null);
  const contentHeadingRef = useRef<HTMLHeadingElement>(null);
  const dialogReturnRef = useRef<HTMLElement | null>(null);
  const filterTriggerRef = useRef<HTMLButtonElement>(null);

  const activeContentPage = resolveRoute(pathname);
  const isUnknownRoute =
    (pathname.replace(/\/+$/, '') || '/') !== '/' && !activeContentPage;

  const scoredFormats = useMemo(
    () => scoreFormats(project.filters),
    [project.filters],
  );

  const activeFilterCount = useMemo(
    () => countActiveFilters(project.filters),
    [project.filters],
  );

  const currentContext = useMemo(
    () => buildContextLabel(project.filters),
    [project.filters],
  );

  const exportDoc = useMemo(
    () => buildExportDocument(project),
    [project],
  );

  useEffect(() => {
    document.documentElement.lang = LOCALE;
  }, []);

  useEffect(() => {
    const titleSuffix = APP_CONFIG.appName;
    if (activeContentPage) {
      document.title = `${activeContentPage.label} | ${titleSuffix}`;
    } else if (isUnknownRoute) {
      document.title = `Seite nicht gefunden | ${titleSuffix}`;
    } else {
      document.title = `${titleSuffix} — Prüfungsideen lokal im Browser entwickeln`;
    }
  }, [activeContentPage, isUnknownRoute]);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Escape schliesst den mobilen Filter-Drawer und setzt den Fokus zurueck.
  useEffect(() => {
    if (!filtersOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setFiltersOpen(false);
      filterTriggerRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [filtersOpen]);

  const navigate = useCallback((nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    setPathname(nextPath);
    requestAnimationFrame(() => {
      if (nextPath === '/') {
        workspaceHeadingRef.current?.focus();
      } else {
        contentHeadingRef.current?.focus();
      }
    });
  }, []);

  const handleInternalLink = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, targetPath: string) => {
      if (
        event.button === 0 &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey
      ) {
        event.preventDefault();
        navigate(targetPath);
      }
    },
    [navigate],
  );

  // Global keyboard shortcuts for Undo / Redo outside active text inputs
  useEffect(() => {
    if (activeContentPage || isUnknownRoute) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      const mod = event.metaKey || event.ctrlKey;
      if (!mod || event.altKey) return;
      if (event.key.toLowerCase() === 'z' && !event.shiftKey) {
        if (canUndo) {
          event.preventDefault();
          undo();
          setStatusUrgent(false);
          setStatusMessage('Letzte Änderung rückgängig gemacht.');
        }
      } else if (
        (event.key.toLowerCase() === 'z' && event.shiftKey) ||
        event.key.toLowerCase() === 'y'
      ) {
        if (canRedo) {
          event.preventDefault();
          redo();
          setStatusUrgent(false);
          setStatusMessage('Änderung wiederhergestellt.');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeContentPage, isUnknownRoute, canUndo, canRedo, undo, redo]);

  const dismissIntro = useCallback((open: boolean) => {
    setIntroOpen(open);
    if (!open) {
      try {
        window.localStorage.setItem(INTRO_STORAGE_KEY, '1');
      } catch {
        // Ignore blocked storage
      }
    }
  }, []);

  const applyExampleProject = useCallback(
    (example: ExampleProject) => {
      replaceProject(example.project);
      setPendingDialog(null);
      setStatusUrgent(false);
      setStatusMessage(`Beispiel geladen: ${example.label}.`);
      requestAnimationFrame(() => {
        const heading = document.getElementById('deck-heading');
        heading?.focus({ preventScroll: true });
      });
    },
    [replaceProject],
  );

  const handleStartExample = useCallback(() => {
    applyExampleProject(EXAMPLE_PROJECTS[0]);
    dismissIntro(false);
  }, [applyExampleProject, dismissIntro]);

  // Der Menuepunkt "Beispiel laden ..." verschwindet beim Oeffnen des Dialogs.
  // Als Fokusrueckgabe dient daher der stabile Ausloeser des Projektmenues.
  const findProjectTrigger = useCallback((): HTMLElement | null => {
    const trigger = Array.from(
      document.querySelectorAll<HTMLElement>('[data-creator-action-trigger]'),
    ).find((element) => element.getAttribute('aria-label') === copy.project);
    return trigger ?? null;
  }, [copy.project]);

  const handleOpenExamples = useCallback(() => {
    const trigger = findProjectTrigger();
    if (trigger) {
      dialogReturnRef.current = trigger;
    } else if (document.activeElement instanceof HTMLElement) {
      dialogReturnRef.current = document.activeElement;
    }
    setPendingDialog({ kind: 'examples' });
  }, [findProjectTrigger]);

  const handleLoadExample = useCallback(
    (example: ExampleProject) => {
      if (isProjectNonEmpty(project)) {
        const trigger = findProjectTrigger();
        if (trigger) {
          dialogReturnRef.current = trigger;
        }
        setPendingDialog({ kind: 'overwrite-example', example });
        return;
      }
      applyExampleProject(example);
    },
    [applyExampleProject, findProjectTrigger, project],
  );

  const handleSaveProjectFile = useCallback(() => {
    setIsSaving(true);
    try {
      const serialized = serializeProject(project);
      const filename = buildProjectFilename(
        project.filters.topic,
        SUBJECTS[project.filters.subject].name,
      );
      downloadTextFile(filename, serialized);
      setStatusUrgent(false);
      setStatusMessage(`Projektdatei „${filename}“ wurde lokal heruntergeladen.`);
    } finally {
      setIsSaving(false);
    }
  }, [project]);

  const handleDownloadFile = useCallback(
    (filename: string, content: string) => {
      downloadTextFile(filename, content);
      setStatusUrgent(false);
      setStatusMessage(`Datei „${filename}“ wurde lokal heruntergeladen.`);
    },
    [],
  );

  const handleTriggerFileLoad = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      dialogReturnRef.current = document.activeElement;
    }
    fileInputRef.current?.click();
  }, []);

  const handleFileSelected = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = '';
      if (!file) return;

      if (file.size > 2 * 1024 * 1024) {
        setStatusUrgent(true);
        setStatusMessage(
          'Import abgebrochen: Die gewählte Datei überschreitet das Limit von 2 MB. Dein aktueller Entwurf bleibt unverändert.',
        );
        return;
      }

      const rawText = await file.text();
      const validation = parseProjectJson(rawText, file.size);
      if (!validation.ok) {
        setStatusUrgent(true);
        setStatusMessage(validation.error);
        return;
      }

      if (isProjectNonEmpty(project)) {
        setPendingDialog({
          kind: 'overwrite-import',
          nextProject: validation.project,
          filename: file.name,
        });
        return;
      }

      replaceProject(validation.project);
      setStatusUrgent(false);
      setStatusMessage(`Projekt „${file.name}“ wurde geladen.`);
    },
    [project, replaceProject],
  );

  const handleRequestReset = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      dialogReturnRef.current = document.activeElement;
    }
    if (!isProjectNonEmpty(project)) {
      resetProject();
      setStatusUrgent(false);
      setStatusMessage('Planung ist bereits auf Ausgangszustand.');
      return;
    }
    setPendingDialog({ kind: 'reset' });
  }, [project, resetProject]);

  // window.print() erst nach dem naechsten Render aufrufen, damit
  // data-print-mode und die Druck-Kopfzeile im Druckbild stehen.
  useEffect(() => {
    if (printTick === 0) return;
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    window.print();
    window.scrollTo(scrollX, scrollY);
  }, [printTick]);

  const handlePrint = useCallback((mode: PrintMode) => {
    setPrintMode(mode);
    setPrintTick((tick) => tick + 1);
  }, []);

  const handleCopyText = useCallback(async (text: string, message: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setStatusUrgent(false);
      setStatusMessage(message);
    } catch {
      setStatusUrgent(true);
      setStatusMessage(
        'Kopieren in die Zwischenablage nicht möglich. Nutze alternativ „Projekt speichern“.',
      );
    }
  }, []);

  const handleToggleFormatBookmark = useCallback(
    (scored: ScoredFormat) => {
      const { format } = scored;
      const alreadySaved = project.bookmarks.some(
        (b) => b.kind === 'format' && b.formatId === format.id,
      );
      toggleFormatBookmark({
        id: `format-${format.id}`,
        kind: 'format',
        formatId: format.id,
        title: format.title,
        context: buildContextLabel(project.filters),
        text: buildFormatSummaryText(scored, project.filters),
      });
      setStatusUrgent(false);
      setStatusMessage(
        alreadySaved
          ? `„${format.title}“ von der Merkliste entfernt.`
          : `„${format.title}“ auf die Merkliste gelegt.`,
      );
    },
    [project.bookmarks, project.filters, toggleFormatBookmark],
  );

  const handleSaveRemixBookmark = useCallback(
    (remixResult: LocalRemixOutput) => {
      addBookmark({
        id: `remix-${Date.now()}`,
        kind: 'remix',
        title: remixResult.title,
        context: buildContextLabel(project.filters),
        text: remixResult.summaryText,
      });
      setStatusUrgent(false);
      setStatusMessage('Aufgaben-Remix auf die Merkliste gelegt.');
    },
    [addBookmark, project.filters],
  );

  const handleSaveAiImportBookmark = useCallback(
    (title: string, text: string) => {
      addBookmark({
        id: `ai-${Date.now()}`,
        kind: 'ai-import',
        title,
        context: buildContextLabel(project.filters),
        text,
      });
      setStatusUrgent(false);
      setStatusMessage(`„${title}“ auf die Merkliste gespeichert.`);
    },
    [addBookmark, project.filters],
  );

  const handleExportMarkdown = useCallback(async () => {
    try {
      const { renderMarkdown, buildMarkdownFilename } = await import(
        './domain/markdownExport',
      );
      const doc = exportDoc;
      const filename = buildMarkdownFilename(
        project.filters.topic,
        SUBJECTS[project.filters.subject].name,
      );
      downloadTextFile(filename, renderMarkdown(doc));
      setStatusUrgent(false);
      setStatusMessage(`Markdown-Datei „${filename}“ wurde lokal heruntergeladen.`);
    } catch {
      setStatusUrgent(true);
      setStatusMessage('Markdown-Export fehlgeschlagen. Bitte erneut versuchen.');
    }
  }, [exportDoc, project.filters]);

  const handleExportOffice = useCallback(
    async (format: 'docx' | 'odt') => {
      try {
        const doc = exportDoc;
        const subjectName = SUBJECTS[project.filters.subject].name;
        if (format === 'docx') {
          const { renderDocx, buildDocxFilename, DOCX_CONTENT_TYPE } =
            await import('./domain/docxExport');
          const filename = buildDocxFilename(project.filters.topic, subjectName);
          downloadBinaryFile(filename, await renderDocx(doc), DOCX_CONTENT_TYPE);
          setStatusUrgent(false);
          setStatusMessage(`Word-Dokument „${filename}“ wurde lokal heruntergeladen.`);
        } else {
          const { renderOdt, buildOdtFilename, ODT_CONTENT_TYPE } =
            await import('./domain/odtExport');
          const filename = buildOdtFilename(project.filters.topic, subjectName);
          downloadBinaryFile(filename, await renderOdt(doc), ODT_CONTENT_TYPE);
          setStatusUrgent(false);
          setStatusMessage(`LibreOffice-Dokument „${filename}“ wurde lokal heruntergeladen.`);
        }
      } catch {
        setStatusUrgent(true);
        setStatusMessage('Export fehlgeschlagen. Bitte erneut versuchen.');
      }
    },
    [exportDoc, project.filters],
  );

  const handleUpdateBookmarkContext = useCallback(
    (id: string) => {
      const entry = project.bookmarks.find((b) => b.id === id);
      updateBookmark(id, {
        context: currentContext,
        updatedAt: new Date().toISOString(),
      });
      setStatusUrgent(false);
      setStatusMessage(
        entry
          ? `Kontext von „${entry.title}“ aktualisiert.`
          : 'Merklisten-Kontext aktualisiert.',
      );
    },
    [currentContext, project.bookmarks, updateBookmark],
  );

  const handleDownloadFbgConfig = useCallback(
    (format: ExamFormat) => {
      const config = buildFeedbackbogenConfigV5(format, project.filters);
      const filename = buildFbgFilename(format, project.filters.topic);
      downloadTextFile(filename, JSON.stringify(config, null, 2) + '\n');
      setStatusUrgent(false);
      setStatusMessage(
        `Bewertungsbogen-Config „${filename}“ heruntergeladen – in fbg.haak3.de über „Config laden“ öffnen.`,
      );
    },
    [project.filters],
  );

  const handleSetAiRole = useCallback(
    (aiRole: AiRoleId) => {
      updateFilters({ aiRole });
    },
    [updateFilters],
  );

  const handleSelectGlossaryTerm = useCallback(
    (entry: GlossaryEntry, trigger: HTMLElement) => {
      dialogReturnRef.current = trigger;
      setPendingDialog({ kind: 'glossary', entry });
    },
    [],
  );

  const jumpToGlossary = useCallback((entryId: string) => {
    setPendingDialog(null);
    requestAnimationFrame(() => {
      const target = document.getElementById(`g-${entryId}`);
      if (!target) return;
      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'center',
      });
      target.classList.add('glossary-card--hit');
      window.setTimeout(() => {
        target.classList.remove('glossary-card--hit');
      }, 2400);
    });
  }, []);

  const infoRoutes = CONTENT_PAGES.filter((page) => page.group === 'info');
  const legalRoutes = CONTENT_PAGES.filter((page) => page.group === 'legal');

  return (
    <>
      <a href="#main-content" className="skip-link">
        Zum Hauptinhalt springen
      </a>

      <CreatorHeader
        className="app-header"
        identity={
          <a
            href="/"
            className="app-brand"
            onClick={(event) => handleInternalLink(event, '/')}
          >
            <span className="app-brand__mark" aria-hidden="true">
              {APP_CONFIG.shortMark}
            </span>
            <span className="app-brand__text">
              <span className="app-brand__title">{APP_CONFIG.appName}</span>
              <span className="app-brand__tagline">{APP_CONFIG.tagline}</span>
            </span>
          </a>
        }
        controls={
          <>
            {!activeContentPage && !isUnknownRoute && (
              <button
                type="button"
                className="header-howto-btn"
                aria-expanded={introOpen}
                aria-controls="pic-intro"
                onClick={() => dismissIntro(!introOpen)}
              >
                <HelpCircle size={17} aria-hidden="true" />
                <span>So geht’s</span>
              </button>
            )}
            <span className="app-local-badge">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>Lokal im Browser</span>
            </span>
            <CreatorInfoMenu
              locale={LOCALE}
              links={
                <>
                  {infoRoutes.map((route) => (
                    <a
                      key={route.slug}
                      href={route.path}
                      aria-current={
                        activeContentPage?.slug === route.slug
                          ? 'page'
                          : undefined
                      }
                      onClick={(event) => handleInternalLink(event, route.path)}
                    >
                      {route.label}
                    </a>
                  ))}
                  <hr className="menu-divider" />
                  {legalRoutes.map((route) => (
                    <a
                      key={route.slug}
                      href={route.path}
                      aria-current={
                        activeContentPage?.slug === route.slug
                          ? 'page'
                          : undefined
                      }
                      onClick={(event) => handleInternalLink(event, route.path)}
                    >
                      {route.label}
                    </a>
                  ))}
                </>
              }
            />
          </>
        }
      />

      {!activeContentPage && !isUnknownRoute && introOpen && (
        <section
          id="pic-intro"
          className="intro-banner"
          aria-labelledby="pic-intro-title"
        >
          <div className="intro-banner__inner">
            <h1 id="pic-intro-title" ref={workspaceHeadingRef} tabIndex={-1}>
              Alternative Prüfungsformate passend planen
            </h1>
            <p className="intro-banner__lead">
              Du möchtest eine Klassenarbeit durch ein anderes Prüfungsformat
              ersetzen – etwa Podcast, Debatte, Portfolio oder Open-Book-Aufgabe?
              Wähle links Schulform, Fach, Jahrgang und KI-Rolle und erhalte
              sofort passende Karteikarten mit Erlasshinweis, Aufgabenimpuls und
              fertiger Übergabe an den{' '}
              <a
                href="https://fbg.haak3.de/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Feedbackbogen-Generator
              </a>
              .
            </p>
            <ol className="intro-steps">
              <li>
                <strong>1. Formate finden</strong> – 33 erprobte Formate nach
                Kerncurriculum, 4K, Zeit, Technik &amp; Schiebereglern sortiert.
              </li>
              <li>
                <strong>2. Aufgabe remixen (5×4)</strong> – Bestehende Aufgabe
                im Stresstest prüfen und lokal mit Evidenz-Check umbauen.
              </li>
              <li>
                <strong>3. KI-Prompts ohne Bindung</strong> – Passende Prompts
                für telli, Fobizz, ChatGPT oder Claude kopieren (keine
                Schülerdaten eingeben!).
              </li>
              <li>
                <strong>4. Sammeln &amp; bewerten</strong> – Ideen merken,
                drucken oder direkt als Bewertungsbogen-JSON exportieren.
              </li>
            </ol>
            <div className="button-row">
              <button
                type="button"
                className="primary-btn"
                onClick={handleStartExample}
              >
                <Sparkles size={17} aria-hidden="true" />
                <span>Mit Beispiel starten</span>
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => {
                  dismissIntro(false);
                  document.getElementById('pic-school-form')?.focus();
                }}
              >
                Direkt loslegen
              </button>
            </div>
          </div>
        </section>
      )}

      <div className="status-slot">
        <CreatorStatus
          urgent={statusUrgent}
          className={`status-banner${statusUrgent ? ' status-banner--urgent' : ''}`}
        >
          {statusMessage}
        </CreatorStatus>
      </div>

      <main id="main-content" className="app-main">
        {activeContentPage ? (
          <ContentPageView
            page={activeContentPage}
            headingRef={contentHeadingRef}
            onNavigateHome={() => navigate('/')}
            onCopyText={handleCopyText}
            onDownloadFile={handleDownloadFile}
          />
        ) : isUnknownRoute ? (
          <div className="content-shell">
            <h1 ref={contentHeadingRef} tabIndex={-1}>
              Seite nicht gefunden
            </h1>
            <p>
              Die aufgerufene Adresse existiert in{' '}
              <code>{APP_CONFIG.appName}</code> nicht. Deine lokale Planung ist
              weiterhin im Arbeitsbereich verfügbar.
            </p>
            <a
              href="/"
              className="back-link"
              onClick={(event) => handleInternalLink(event, '/')}
            >
              Zurück zum Arbeitsbereich
            </a>
          </div>
        ) : (
          <div className="workshop-layout" data-print-mode={printMode}>
            <div
              className="print-header"
              aria-hidden="true"
            >
              <p className="print-header__title">{exportDoc.meta.titel}</p>
              <p className="print-header__meta">
                {exportDoc.rahmenLabel} · Stand{' '}
                {formatExportDate(exportDoc.meta.datum)}
              </p>
            </div>
            <div className="filter-bar">
              <button
                type="button"
                ref={filterTriggerRef}
                className="secondary-btn filter-bar__trigger"
                aria-expanded={filtersOpen}
                aria-controls="pic-filter-panel"
                onClick={() => setFiltersOpen((open) => !open)}
              >
                <SlidersHorizontal size={18} aria-hidden="true" />
                <span>Filter anpassen</span>
              </button>
              <p className="filter-bar__counters">
                <span>
                  {activeFilterCount} aktive Filter
                </span>
                <span>{scoredFormats.length} passende Formate</span>
              </p>
            </div>
            <div
              id="pic-filter-panel"
              className="planner-sidebar-wrapper"
              data-open={filtersOpen ? 'true' : 'false'}
            >
              <PlannerSidebar
                filters={project.filters}
                onUpdateFilters={updateFilters}
                onSelectGlossaryTerm={handleSelectGlossaryTerm}
              />
            </div>
            <div className="workshop-main">
              {!introOpen && (
                <h1
                  ref={workspaceHeadingRef}
                  tabIndex={-1}
                  className="workspace-title"
                >
                  Prüfungsideen-Werkstatt
                </h1>
              )}
              <LegalBanner
                schoolForm={project.filters.schoolForm}
                subject={project.filters.subject}
                grade={project.filters.grade}
                onSelectGlossaryTerm={handleSelectGlossaryTerm}
              />
              <RemixWorkshop
                filters={project.filters}
                remix={project.remix}
                onUpdateRemix={updateRemix}
                onSetAiRole={handleSetAiRole}
                onSaveRemixBookmark={handleSaveRemixBookmark}
                onSaveAiImportBookmark={handleSaveAiImportBookmark}
                onCopyText={handleCopyText}
                onSelectGlossaryTerm={handleSelectGlossaryTerm}
              />
              <div className="print-formate">
                <FormatDeck
                  filters={project.filters}
                  scoredFormats={scoredFormats}
                  bookmarks={project.bookmarks}
                  onUpdateFilters={updateFilters}
                  onToggleBookmark={handleToggleFormatBookmark}
                  onDownloadFbgConfig={handleDownloadFbgConfig}
                  onCopyText={handleCopyText}
                  onSelectGlossaryTerm={handleSelectGlossaryTerm}
                />
              </div>
              <BookmarkSection
                bookmarks={project.bookmarks}
                currentContext={currentContext}
                onRemoveBookmark={removeBookmark}
                onUpdateBookmark={handleUpdateBookmarkContext}
                onCopyText={handleCopyText}
              />
            </div>
          </div>
        )}
      </main>

      {!activeContentPage && !isUnknownRoute && (
        <>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pruefungsideen,.json,application/json"
            hidden
            onChange={handleFileSelected}
          />

          <CreatorActionBar label={copy.actions} className="project-action-bar">
            <div className="action-group">
              <CreatorActionMenu
                label={copy.project}
                icon={<Folder size={18} aria-hidden="true" />}
                busy={isSaving}
                direction="up"
              >
                <button type="button" onClick={handleTriggerFileLoad}>
                  <Upload size={17} aria-hidden="true" />
                  <span>Projekt laden …</span>
                </button>
                <button type="button" onClick={handleOpenExamples}>
                  <BookOpen size={17} aria-hidden="true" />
                  <span>Beispiel laden …</span>
                </button>
                <button
                  type="button"
                  aria-busy={isSaving || undefined}
                  onClick={handleSaveProjectFile}
                >
                  <Download size={17} aria-hidden="true" />
                  <span>Projekt speichern (.pruefungsideen)</span>
                </button>
                <hr className="menu-divider" />
                <button
                  type="button"
                  className="danger-item"
                  onClick={handleRequestReset}
                >
                  <Trash2 size={17} aria-hidden="true" />
                  <span>{copy.reset}</span>
                </button>
              </CreatorActionMenu>

              <button
                type="button"
                data-creator-icon-button=""
                aria-label={copy.undo}
                title={`${copy.undo} (Strg/Cmd+Z)`}
                disabled={!canUndo}
                onClick={() => {
                  undo();
                  setStatusUrgent(false);
                  setStatusMessage('Letzte Änderung rückgängig gemacht.');
                }}
              >
                <Undo2 size={18} aria-hidden="true" />
              </button>

              <button
                type="button"
                data-creator-icon-button=""
                aria-label={copy.redo}
                title={`${copy.redo} (Strg/Cmd+Umschalt+Z)`}
                disabled={!canRedo}
                onClick={() => {
                  redo();
                  setStatusUrgent(false);
                  setStatusMessage('Änderung wiederhergestellt.');
                }}
              >
                <Redo2 size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="action-group">
              <CreatorActionMenu
                label={copy.export}
                icon={<Download size={18} aria-hidden="true" />}
                primary
                direction="up"
              >
                <button
                  type="button"
                  onClick={() => handlePrint('merkliste')}
                >
                  <Printer size={17} aria-hidden="true" />
                  <span>Als PDF drucken (Merkliste)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePrint('gesamt')}
                >
                  <Printer size={17} aria-hidden="true" />
                  <span>Als PDF drucken (Gesamtansicht)</span>
                </button>
                <button type="button" onClick={handleExportMarkdown}>
                  <FileText size={17} aria-hidden="true" />
                  <span>Als Markdown exportieren (.md)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExportOffice('docx')}
                >
                  <FileDown size={17} aria-hidden="true" />
                  <span>Als Word-Dokument (.docx)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExportOffice('odt')}
                >
                  <File size={17} aria-hidden="true" />
                  <span>Als LibreOffice-Dokument (.odt)</span>
                </button>
                <button type="button" onClick={handleSaveProjectFile}>
                  <FileJson size={17} aria-hidden="true" />
                  <span>Projektdatei exportieren (.pruefungsideen)</span>
                </button>
              </CreatorActionMenu>
            </div>
          </CreatorActionBar>
        </>
      )}

      <CreatorDialog
        open={pendingDialog !== null}
        title={
          pendingDialog?.kind === 'glossary'
            ? pendingDialog.entry.term
            : pendingDialog?.kind === 'overwrite-import'
              ? 'Aktuelle Planung durch Datei ersetzen?'
              : pendingDialog?.kind === 'examples'
                ? 'Beispielprojekt laden'
                : pendingDialog?.kind === 'overwrite-example'
                  ? 'Aktuelle Planung durch Beispiel ersetzen?'
                  : 'Planung wirklich zurücksetzen?'
        }
        cancelLabel={
          pendingDialog?.kind === 'glossary' ? 'Schließen' : 'Abbrechen'
        }
        onCancel={() => setPendingDialog(null)}
        returnFocus={dialogReturnRef}
        className="app-dialog"
        actions={
          pendingDialog?.kind === 'glossary' ? (
            <button
              type="button"
              className="secondary-btn"
              onClick={() => jumpToGlossary(pendingDialog.entry.id)}
            >
              <BookOpen size={16} aria-hidden="true" />
              <span>Im Glossar A–Z anzeigen</span>
            </button>
          ) : pendingDialog?.kind === 'overwrite-import' ? (
            <button
              type="button"
              className="dialog-danger"
              onClick={() => {
                const { nextProject, filename } = pendingDialog;
                setPendingDialog(null);
                replaceProject(nextProject);
                setStatusUrgent(false);
                setStatusMessage(`Projekt „${filename}“ wurde geladen.`);
              }}
            >
              Planung ersetzen
            </button>
          ) : pendingDialog?.kind === 'overwrite-example' ? (
            <button
              type="button"
              className="dialog-danger"
              onClick={() => applyExampleProject(pendingDialog.example)}
            >
              Planung ersetzen
            </button>
          ) : pendingDialog?.kind === 'reset' ? (
            <button
              type="button"
              className="dialog-danger"
              onClick={() => {
                setPendingDialog(null);
                resetProject();
                setStatusUrgent(false);
                setStatusMessage(
                  'Planung und lokale Zwischenspeicherung wurden zurückgesetzt.',
                );
              }}
            >
              Zurücksetzen
            </button>
          ) : null
        }
      >
        {pendingDialog?.kind === 'glossary' ? (
          <p>{pendingDialog.entry.definition}</p>
        ) : pendingDialog?.kind === 'examples' ? (
          <ul className="example-list">
            {EXAMPLE_PROJECTS.map((example) => (
              <li key={example.id} className="example-list__item">
                <div className="example-list__text">
                  <strong>{example.label}</strong>
                  <p>{example.description}</p>
                </div>
                <button
                  type="button"
                  className="secondary-btn"
                  aria-label={`Laden: ${example.label}`}
                  onClick={() => handleLoadExample(example)}
                >
                  Laden
                </button>
              </li>
            ))}
          </ul>
        ) : pendingDialog?.kind === 'overwrite-example' ? (
          <p>
            Beim Laden von <strong>{pendingDialog.example.label}</strong> werden
            deine aktuellen Filter, Remix-Eingaben und Merklisteneinträge ersetzt.
          </p>
        ) : pendingDialog?.kind === 'overwrite-import' ? (
          <p>
            Beim Laden von <strong>{pendingDialog.filename}</strong> werden
            deine aktuellen Filter, Remix-Eingaben und Merklisteneinträge ersetzt.
          </p>
        ) : (
          <p>
            Alle aktuellen Filter, Aufgaben-Remix-Eingaben, die Merkliste und
            die lokale Zwischenspeicherung in diesem Browser werden gelöscht.
            Heruntergeladene Projektdateien bleiben erhalten.
          </p>
        )}
      </CreatorDialog>

      <CreatorFooter
        locale={LOCALE}
        navigationLabel="Fußbereich und weitere Angebote"
        className="app-footer"
        innerClassName="app-footer__inner"
        identity={
          <div className="footer-identity">
            <span>
              Ein Projekt von{' '}
              <a
                href={APP_CONFIG.haak3Url}
                target="_blank"
                rel="noopener noreferrer"
              >
                haak3
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <span>Eingaben bleiben lokal im Browser</span>
          </div>
        }
        links={
          <a
            href="/unterstuetzung"
            className="footer-support-btn"
            onClick={(event) => handleInternalLink(event, '/unterstuetzung')}
          >
            <Coffee size={16} aria-hidden="true" />
            <span>Unterstützen</span>
          </a>
        }
        actions={
          APP_CONFIG.showPublicRepositoryLink ? (
            <a
              className="github-link"
              href={APP_CONFIG.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${APP_CONFIG.appName}: Quellcode auf GitHub`}
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
              >
                <path
                  fill="currentColor"
                  d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.2.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.9 4.8 19 5.1 19 5.1c.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.4 5.9.4.4.8 1.1.8 2.2v3.7c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"
                />
              </svg>
              <span className="github-link__tooltip" aria-hidden="true">
                Quellcode auf GitHub
              </span>
            </a>
          ) : null
        }
      />
    </>
  );
}
