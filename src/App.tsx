import {
  lazy,
  Suspense,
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
import { APP_CONFIG } from './config/appConfig';
import {
  CONTENT_PAGES,
  CONTENT_PAGE_LABEL_KEYS,
  resolveRoute,
} from './content/pages';
import type { ExampleProject } from './data/exampleProjects';
import type { ExamFormat } from './data/formatsCatalog';
import type { AiRoleId, GlossaryEntry } from './data/remixAndGlossary';
import { CatalogProvider } from './data/catalogContext';
import { useCatalogContext } from './data/catalogHooks';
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
import { LanguageSwitch } from './i18n/LanguageSwitch';
import { LocaleProvider } from './i18n/LocaleContext';
import { LOCALES } from './i18n/locales';
import { useLocaleContext } from './i18n/context';
import { useLocale } from './i18n/useLocale';
import { BookmarkSection } from './components/BookmarkSection';
import { FormatDeck } from './components/FormatDeck';
import { LegalBanner } from './components/LegalBanner';
import { PlannerSidebar } from './components/PlannerSidebar';
import { RemixWorkshop } from './components/RemixWorkshop';
import { useProjectState } from './state/useProjectState';

const INTRO_STORAGE_KEY = 'pic.intro-seen.v1';

// react-markdown laedt erst beim Besuch einer Inhaltsseite (#22).
const ContentPageView = lazy(() =>
  import('./components/ContentPageView').then((module) => ({
    default: module.ContentPageView,
  })),
);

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
  const localeState = useLocale();

  return (
    <LocaleProvider value={localeState}>
      <CatalogProvider locale={localeState.locale}>
        <Workspace />
      </CatalogProvider>
    </LocaleProvider>
  );
}

function Workspace() {
  const { locale, setLocale, t } = useLocaleContext();
  const { catalog, status: catalogStatus } = useCatalogContext();
  const {
    project,
    canUndo,
    canRedo,
    recoveredFromCorruptStorage,
    storageAvailable,
    migratedDroppedLabels,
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
  } = useProjectState(catalog);

  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [introOpen, setIntroOpen] = useState(readInitialIntroOpen);
  const [statusMessage, setStatusMessage] = useState(() => {
    if (recoveredFromCorruptStorage) {
      return t('statusCorruptStorage');
    }
    if (!storageAvailable) {
      return t('statusNoStorage');
    }
    if (migratedDroppedLabels.length > 0) {
      return t('statusMigrationDropped', { n: migratedDroppedLabels.length });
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

  const activeContentPage = resolveRoute(pathname, locale);
  const isUnknownRoute =
    (pathname.replace(/\/+$/, '') || '/') !== '/' && !activeContentPage;

  const scoredFormats = useMemo(
    () => scoreFormats(project.filters, catalog),
    [project.filters, catalog],
  );

  const activeFilterCount = useMemo(
    () => countActiveFilters(project.filters),
    [project.filters],
  );

  const currentContext = useMemo(
    () => buildContextLabel(project.filters, catalog),
    [project.filters, catalog],
  );

  const exportDoc = useMemo(
    () => buildExportDocument(project, catalog),
    [project, catalog],
  );

  // Katalog-Fallback: schlug das Nachladen fehl, weist die angezeigte
  // Statusmeldung auf die deutschen Inhalte hin (abgeleitet, ohne Effekt).
  const catalogFallbackActive = catalogStatus === 'error';
  const catalogFallbackMessage = catalogFallbackActive
    ? t('statusCatalogFallback', {
        language:
          LOCALES.find((meta) => meta.code === locale)?.label ?? locale,
      })
    : '';

  useEffect(() => {
    const titleSuffix = APP_CONFIG.appName;
    if (activeContentPage) {
      document.title = `${t(CONTENT_PAGE_LABEL_KEYS[activeContentPage.slug])} | ${titleSuffix}`;
    } else if (isUnknownRoute) {
      document.title = `${t('notFoundTitle')} | ${titleSuffix}`;
    } else {
      document.title = `${titleSuffix} — ${t('homeTitleSuffix')}`;
    }
  }, [activeContentPage, isUnknownRoute, t]);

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
          setStatusMessage(t('statusUndo'));
        }
      } else if (
        (event.key.toLowerCase() === 'z' && event.shiftKey) ||
        event.key.toLowerCase() === 'y'
      ) {
        if (canRedo) {
          event.preventDefault();
          redo();
          setStatusUrgent(false);
          setStatusMessage(t('statusRedo'));
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeContentPage, isUnknownRoute, canUndo, canRedo, undo, redo, t]);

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
      setStatusMessage(t('statusExampleLoaded', { label: example.label }));
      requestAnimationFrame(() => {
        const heading = document.getElementById('deck-heading');
        heading?.focus({ preventScroll: true });
      });
    },
    [replaceProject, t],
  );

  const handleStartExample = useCallback(() => {
    applyExampleProject(catalog.examples[0]!);
    dismissIntro(false);
  }, [applyExampleProject, catalog.examples, dismissIntro]);

  // Der Menuepunkt "Beispiel laden ..." verschwindet beim Oeffnen des Dialogs.
  // Als Fokusrueckgabe dient daher der stabile Ausloeser des Projektmenues.
  const findProjectTrigger = useCallback((): HTMLElement | null => {
    const trigger = Array.from(
      document.querySelectorAll<HTMLElement>('[data-creator-action-trigger]'),
    ).find((element) => element.getAttribute('aria-label') === t('projectMenu'));
    return trigger ?? null;
  }, [t]);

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
        catalog.subjects[project.filters.subject].name,
      );
      downloadTextFile(filename, serialized);
      setStatusUrgent(false);
      setStatusMessage(t('statusProjectSaved', { name: filename }));
    } finally {
      setIsSaving(false);
    }
  }, [catalog, project, t]);

  const handleDownloadFile = useCallback(
    (filename: string, content: string) => {
      downloadTextFile(filename, content);
      setStatusUrgent(false);
      setStatusMessage(t('statusFileDownloaded', { name: filename }));
    },
    [t],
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
        setStatusMessage(t('statusImportTooLarge'));
        return;
      }

      const rawText = await file.text();
      const validation = parseProjectJson(rawText, file.size, catalog.texts.codec);
      if (!validation.ok) {
        setStatusUrgent(true);
        setStatusMessage(validation.error);
        return;
      }

      const dropped = validation.migration?.droppedCompetencyLabels ?? [];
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
      setStatusMessage(
        dropped.length > 0
          ? t('statusMigrationDropped', { n: dropped.length })
          : t('statusProjectLoaded', { name: file.name }),
      );
    },
    [project, replaceProject, catalog, t],
  );

  const handleRequestReset = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      dialogReturnRef.current = document.activeElement;
    }
    if (!isProjectNonEmpty(project)) {
      resetProject();
      setStatusUrgent(false);
      setStatusMessage(t('statusAlreadyReset'));
      return;
    }
    setPendingDialog({ kind: 'reset' });
  }, [project, resetProject, t]);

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
      setStatusMessage(t('statusCopyFail'));
    }
  }, [t]);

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
        locale,
        contextLocale: locale,
        context: buildContextLabel(project.filters, catalog),
        text: buildFormatSummaryText(scored, project.filters, catalog),
      });
      setStatusUrgent(false);
      setStatusMessage(
        alreadySaved
          ? `„${format.title}“ ${t('bookmarkRemoved')}`
          : `„${format.title}“ ${t('bookmarkAdded')}`,
      );
    },
    [locale, project.bookmarks, project.filters, toggleFormatBookmark, catalog, t],
  );

  const handleSaveRemixBookmark = useCallback(
    (remixResult: LocalRemixOutput) => {
      addBookmark({
        id: `remix-${Date.now()}`,
        kind: 'remix',
        title: remixResult.title,
        locale,
        contextLocale: locale,
        context: buildContextLabel(project.filters, catalog),
        text: remixResult.summaryText,
      });
      setStatusUrgent(false);
      setStatusMessage(t('statusRemixBookmarked'));
    },
    [addBookmark, locale, project.filters, catalog, t],
  );

  const handleSaveAiImportBookmark = useCallback(
    (title: string, text: string) => {
      addBookmark({
        id: `ai-${Date.now()}`,
        kind: 'ai-import',
        title,
        locale,
        contextLocale: locale,
        context: buildContextLabel(project.filters, catalog),
        text,
      });
      setStatusUrgent(false);
      setStatusMessage(t('statusAiBookmarked', { title }));
    },
    [addBookmark, locale, project.filters, catalog, t],
  );

  const handleExportMarkdown = useCallback(async () => {
    try {
      const { renderMarkdown, buildMarkdownFilename } = await import(
        './domain/markdownExport',
      );
      const doc = exportDoc;
      const filename = buildMarkdownFilename(
        project.filters.topic,
        catalog.subjects[project.filters.subject].name,
      );
      downloadTextFile(filename, renderMarkdown(doc));
      setStatusUrgent(false);
      setStatusMessage(t('statusMdDownloaded', { name: filename }));
    } catch {
      setStatusUrgent(true);
      setStatusMessage(t('statusExportFailed'));
    }
  }, [catalog, exportDoc, project.filters, t]);

  const handleExportOffice = useCallback(
    async (format: 'docx' | 'odt') => {
      try {
        const doc = exportDoc;
        const subjectName = catalog.subjects[project.filters.subject].name;
        if (format === 'docx') {
          const { renderDocx, buildDocxFilename, DOCX_CONTENT_TYPE } =
            await import('./domain/docxExport');
          const filename = buildDocxFilename(project.filters.topic, subjectName);
          downloadBinaryFile(filename, await renderDocx(doc), DOCX_CONTENT_TYPE);
          setStatusUrgent(false);
          setStatusMessage(t('statusDocxDownloaded', { name: filename }));
        } else {
          const { renderOdt, buildOdtFilename, ODT_CONTENT_TYPE } =
            await import('./domain/odtExport');
          const filename = buildOdtFilename(project.filters.topic, subjectName);
          downloadBinaryFile(filename, await renderOdt(doc), ODT_CONTENT_TYPE);
          setStatusUrgent(false);
          setStatusMessage(t('statusOdtDownloaded', { name: filename }));
        }
      } catch {
        setStatusUrgent(true);
        setStatusMessage(t('statusExportFailed'));
      }
    },
    [catalog, exportDoc, project.filters, t],
  );

  const handleUpdateBookmarkContext = useCallback(
    (id: string) => {
      const entry = project.bookmarks.find((b) => b.id === id);
      updateBookmark(id, {
        context: currentContext,
        contextLocale: locale,
        updatedAt: new Date().toISOString(),
      });
      setStatusUrgent(false);
      setStatusMessage(
        entry
          ? t('statusContextUpdated', { title: entry.title })
          : t('statusContextUpdatedGeneric'),
      );
    },
    [currentContext, locale, project.bookmarks, t, updateBookmark],
  );

  const handleDownloadFbgConfig = useCallback(
    (format: ExamFormat) => {
      const config = buildFeedbackbogenConfigV5(format, project.filters, catalog);
      const filename = buildFbgFilename(format, project.filters.topic);
      downloadTextFile(filename, JSON.stringify(config, null, 2) + '\n');
      setStatusUrgent(false);
      setStatusMessage(t('statusFbgDownload', { name: filename }));
    },
    [catalog, project.filters, t],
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
        {t('skipLink')}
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
              <span className="app-brand__tagline">{t('appTagline')}</span>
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
                <span>{t('howto')}</span>
              </button>
            )}
            <LanguageSwitch locale={locale} onChange={setLocale} label={t('language')} />
            <span className="app-local-badge">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>{t('localBadge')}</span>
            </span>
            <CreatorInfoMenu
              locale={locale}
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
                      {t(CONTENT_PAGE_LABEL_KEYS[route.slug])}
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
                      {t(CONTENT_PAGE_LABEL_KEYS[route.slug])}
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
              {t('introTitle')}
            </h1>
            <p className="intro-banner__lead">
              {t('introLead')}{' '}
              <a
                href="https://fbg.haak3.de/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('feedbackGeneratorLink')}
              </a>
              .
            </p>
            <ol className="intro-steps">
              <li>
                <strong>1.</strong> {t('introStep1')}
              </li>
              <li>
                <strong>2.</strong> {t('introStep2')}
              </li>
              <li>
                <strong>3.</strong> {t('introStep3')}
              </li>
              <li>
                <strong>4.</strong> {t('introStep4')}
              </li>
            </ol>
            <div className="button-row">
              <button
                type="button"
                className="primary-btn"
                onClick={handleStartExample}
              >
                <Sparkles size={17} aria-hidden="true" />
                <span>{t('startExample')}</span>
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => {
                  dismissIntro(false);
                  document.getElementById('pic-school-form')?.focus();
                }}
              >
                {t('startDirect')}
              </button>
            </div>
          </div>
        </section>
      )}

      <div className="status-slot">
        <CreatorStatus
          urgent={statusUrgent || catalogFallbackActive}
          className={`status-banner${statusUrgent || catalogFallbackActive ? ' status-banner--urgent' : ''}`}
        >
          {catalogFallbackActive ? catalogFallbackMessage : statusMessage}
        </CreatorStatus>
      </div>

      <main id="main-content" className="app-main">
        {activeContentPage ? (
          <Suspense
            fallback={
              <div className="content-shell" aria-busy="true">
                <p>{t('loading')}</p>
              </div>
            }
          >
            <ContentPageView
              page={activeContentPage}
              markdown={activeContentPage.markdown}
              headingRef={contentHeadingRef}
              onNavigateHome={() => navigate('/')}
              onCopyText={handleCopyText}
              onDownloadFile={handleDownloadFile}
            />
          </Suspense>
        ) : isUnknownRoute ? (
          <div className="content-shell">
            <h1 ref={contentHeadingRef} tabIndex={-1}>
              {t('notFoundTitle')}
            </h1>
            <p>
              {t('notFoundBody', { app: APP_CONFIG.appName })}
            </p>
            <a
              href="/"
              className="back-link"
              onClick={(event) => handleInternalLink(event, '/')}
            >
              {t('backHome')}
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
                {exportDoc.rahmenLabel} · {t('printStand')}{' '}
                {formatExportDate(exportDoc.meta.datum, locale)}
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
                <span>{t('filterButton')}</span>
              </button>
              <p className="filter-bar__counters">
                <span>{t('activeFilters', { n: activeFilterCount })}</span>
                <span>{t('matchingFormats', { n: scoredFormats.length })}</span>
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
                  {t('workspaceTitle')}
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

          <CreatorActionBar label={t('actionsLabel')} className="project-action-bar">
            <div className="action-group">
              <CreatorActionMenu
                label={t('projectMenu')}
                icon={<Folder size={18} aria-hidden="true" />}
                busy={isSaving}
                direction="up"
              >
                <button type="button" onClick={handleTriggerFileLoad}>
                  <Upload size={17} aria-hidden="true" />
                  <span>{t('loadProject')}</span>
                </button>
                <button type="button" onClick={handleOpenExamples}>
                  <BookOpen size={17} aria-hidden="true" />
                  <span>{t('loadExample')}</span>
                </button>
                <button
                  type="button"
                  aria-busy={isSaving || undefined}
                  onClick={handleSaveProjectFile}
                >
                  <Download size={17} aria-hidden="true" />
                  <span>{t('saveProject')}</span>
                </button>
                <hr className="menu-divider" />
                <button
                  type="button"
                  className="danger-item"
                  onClick={handleRequestReset}
                >
                  <Trash2 size={17} aria-hidden="true" />
                  <span>{t('reset')}</span>
                </button>
              </CreatorActionMenu>

              <button
                type="button"
                data-creator-icon-button=""
                aria-label={t('undo')}
                title={`${t('undo')} (${t('undoShortcut')})`}
                disabled={!canUndo}
                onClick={() => {
                  undo();
                  setStatusUrgent(false);
                  setStatusMessage(t('statusUndo'));
                }}
              >
                <Undo2 size={18} aria-hidden="true" />
              </button>

              <button
                type="button"
                data-creator-icon-button=""
                aria-label={t('redo')}
                title={`${t('redo')} (${t('redoShortcut')})`}
                disabled={!canRedo}
                onClick={() => {
                  redo();
                  setStatusUrgent(false);
                  setStatusMessage(t('statusRedo'));
                }}
              >
                <Redo2 size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="action-group">
              <CreatorActionMenu
                label={t('exportMenu')}
                icon={<Download size={18} aria-hidden="true" />}
                primary
                direction="up"
              >
                <button
                  type="button"
                  onClick={() => handlePrint('merkliste')}
                >
                  <Printer size={17} aria-hidden="true" />
                  <span>{t('printMerkliste')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePrint('gesamt')}
                >
                  <Printer size={17} aria-hidden="true" />
                  <span>{t('printGesamt')}</span>
                </button>
                <button type="button" onClick={handleExportMarkdown}>
                  <FileText size={17} aria-hidden="true" />
                  <span>{t('exportMd')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExportOffice('docx')}
                >
                  <FileDown size={17} aria-hidden="true" />
                  <span>{t('exportDocx')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExportOffice('odt')}
                >
                  <File size={17} aria-hidden="true" />
                  <span>{t('exportOdt')}</span>
                </button>
                <button type="button" onClick={handleSaveProjectFile}>
                  <FileJson size={17} aria-hidden="true" />
                  <span>{t('exportProject')}</span>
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
              ? t('dialogOverwriteTitle')
              : pendingDialog?.kind === 'examples'
                ? t('dialogExamplesTitle')
                : pendingDialog?.kind === 'overwrite-example'
                  ? t('dialogOverwriteExample')
                  : t('dialogResetTitle')
        }
        cancelLabel={
          pendingDialog?.kind === 'glossary' ? t('close') : t('cancel')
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
              <span>{t('showInGlossary')}</span>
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
                setStatusMessage(t('statusProjectLoaded', { name: filename }));
              }}
            >
              {t('replace')}
            </button>
          ) : pendingDialog?.kind === 'overwrite-example' ? (
            <button
              type="button"
              className="dialog-danger"
              onClick={() => applyExampleProject(pendingDialog.example)}
            >
              {t('replace')}
            </button>
          ) : pendingDialog?.kind === 'reset' ? (
            <button
              type="button"
              className="dialog-danger"
              onClick={() => {
                setPendingDialog(null);
                resetProject();
                setStatusUrgent(false);
                setStatusMessage(t('statusResetDone'));
              }}
            >
              {t('confirmReset')}
            </button>
          ) : null
        }
      >
        {pendingDialog?.kind === 'glossary' ? (
          <p>{pendingDialog.entry.definition}</p>
        ) : pendingDialog?.kind === 'examples' ? (
          <ul className="example-list">
            {catalog.examples.map((example) => (
              <li key={example.id} className="example-list__item">
                <div className="example-list__text">
                  <strong>{example.label}</strong>
                  <p>{example.description}</p>
                </div>
                <button
                  type="button"
                  className="secondary-btn"
                  aria-label={t('exampleLoadAria', { label: example.label })}
                  onClick={() => handleLoadExample(example)}
                >
                  {t('load')}
                </button>
              </li>
            ))}
          </ul>
        ) : pendingDialog?.kind === 'overwrite-example' ? (
          <p>
            {t('overwriteBodyExample', { name: pendingDialog.example.label })}
          </p>
        ) : pendingDialog?.kind === 'overwrite-import' ? (
          <p>
            {t('overwriteBodyFile', { name: pendingDialog.filename })}
          </p>
        ) : (
          <p>{t('resetBody')}</p>
        )}
      </CreatorDialog>

      <CreatorFooter
        locale={locale}
        navigationLabel={t('footerNavLabel')}
        className="app-footer"
        innerClassName="app-footer__inner"
        identity={
          <div className="footer-identity">
            <span>
              {t('footerProject')}{' '}
              <a
                href={APP_CONFIG.haak3Url}
                target="_blank"
                rel="noopener noreferrer"
              >
                haak3
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <span>{t('footerLocal')}</span>
          </div>
        }
        links={
          <a
            href="/unterstuetzung"
            className="footer-support-btn"
            onClick={(event) => handleInternalLink(event, '/unterstuetzung')}
          >
            <Coffee size={16} aria-hidden="true" />
            <span>{t('footerSupport')}</span>
          </a>
        }
        actions={
          APP_CONFIG.showPublicRepositoryLink ? (
            <a
              className="github-link"
              href={APP_CONFIG.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('repoLinkLabel', { app: APP_CONFIG.appName })}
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
                {t('repoLinkTooltip')}
              </span>
            </a>
          ) : null
        }
      />
      </>
  );
}
