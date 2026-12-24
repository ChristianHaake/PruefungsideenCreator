import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
} from 'react';
import {
  BookOpen,
  Coffee,
  Download,
  File,
  FileDown,
  FileText,
  Folder,
  HelpCircle,
  Printer,
  Redo2,
  ShieldCheck,
  Sparkles,
  Trash2,
  Undo2,
  Upload,
  X,
} from 'lucide-react';
import { CreatorFooter } from './creator/CreatorFooter';
import {
  CreatorActionMenu,
  CreatorHeader,
  CreatorInfoMenu,
  CreatorStatus,
} from './creator/CreatorShell';
import { downloadDocument, downloadFile, type DocumentFormat } from './downloads';
import { APP_CONFIG } from './config/appConfig';
import {
  CONTENT_PAGES,
  CONTENT_PAGE_LABEL_KEYS,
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
  exportTitle,
} from './domain/exportDocument';
import {
  buildContextLabel,
  buildFormatSummaryText,
  countSetFilters,
  scoreFormats,
  type ScoredFormat,
} from './domain/plannerEngine';
import type { LocalRemixOutput } from './domain/remixEngine';
import {
  FIELD_LIMITS,
  MAX_IMPORT_BYTES,
  buildProjectFilename,
  isProjectNonEmpty,
  parseProjectJson,
  serializeProject,
  type ExamIdeaProject,
} from './domain/projectCodec';
import { LanguageSwitch } from './i18n/LanguageSwitch';
import { LocaleProvider } from './i18n/LocaleContext';
import { LOCALES, isAutoDetectedLocale } from './i18n/locales';
import { useLocaleContext } from './i18n/context';
import type { CreatorLocale } from './creator/creator-copy';
import type { StatusDescriptor, UiKey } from './i18n/ui';
import { useLocale } from './i18n/useLocale';
import { AppDialog } from './components/AppDialog';
import { AppearanceSwitch } from './components/AppearanceSwitch';
import { BookmarkSection } from './components/BookmarkSection';
import { ContextBar } from './components/ContextBar';
import { FormatDeck } from './components/FormatDeck';
import { GlossaryPanel } from './components/GlossaryPanel';
import { LegalBanner } from './components/LegalBanner';
import { PdcaSection } from './components/PdcaSection';
import { PlannerSidebar } from './components/PlannerSidebar';
import { RemixWorkshop } from './components/RemixWorkshop';
import { StepFooter } from './components/StepFooter';
import { StepNav, type StepId } from './components/StepNav';
import { useProjectState } from './state/useProjectState';
import { useWorkspaceNavigation } from './state/useWorkspaceNavigation';
import { useTheme } from './state/useTheme';

const INTRO_STORAGE_KEY = 'pic.intro-seen.v1';
// react-markdown laedt erst beim Besuch einer Inhaltsseite (#22).
const ContentPageView = lazy(() =>
  import('./components/ContentPageView').then((module) => ({
    default: module.ContentPageView,
  })),
);

interface ProjectImport {
  nextProject: ExamIdeaProject;
  filename: string;
  droppedCount: number;
}

type PendingDialog =
  | { kind: 'reset' }
  | ({ kind: 'overwrite-import' } & ProjectImport)
  | { kind: 'glossary'; entry: GlossaryEntry }
  | { kind: 'examples' }
  | { kind: 'overwrite-example'; example: ExampleProject }
  | null;

/** Uebersetzt einen Statusdeskriptor in der aktiven Sprache. */
function renderStatusDescriptor(
  descriptor: StatusDescriptor,
  locale: CreatorLocale,
  t: (key: UiKey, vars?: Record<string, string | number>) => string,
): string {
  if ('key' in descriptor) return t(descriptor.key, descriptor.vars);
  // Der Text einer fremden Quelle ist an seine Sprache gebunden; nach
  // einem Sprachwechsel bleibt die Meldung leer.
  return descriptor.textLocale === locale ? descriptor.text : '';
}

const downloadStatus = {
  md: 'statusMdDownloaded',
  docx: 'statusDocxDownloaded',
  odt: 'statusOdtDownloaded',
} as const;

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
  const { mode: themeMode, setMode: setThemeMode } = useTheme();
  const { catalog, status: catalogStatus } = useCatalogContext();
  const {
    project,
    projectRevision,
    canUndo,
    canRedo,
    recoveredFromCorruptStorage,
    backupPending,
    storageAvailable,
    storageWriteFailed,
    migratedDroppedLabels,
    updateFilters,
    updateRemix,
    addBookmark,
    updateBookmark,
    removeBookmark,
    replaceProject,
    resetProject,
    undo,
    redo,
  } = useProjectState(catalog);

  const {
    step, activeContentPage, isUnknownRoute, navigate, handleInternalLink,
    focusStep, handleStepSelect, workspaceHeadingRef, contentHeadingRef, stepHeadingRefs,
  } = useWorkspaceNavigation();
  // Der nicht gespeicherte KI-Text bleibt beim Besuch einer Inhaltsseite erhalten.
  const [aiPasteText, setAiPasteText] = useState('');
  const hasWork = isProjectNonEmpty(project) || aiPasteText.trim() !== '';
  const hasWorkRef = useRef(hasWork);
  useLayoutEffect(() => {
    hasWorkRef.current = hasWork;
  }, [hasWork]);

  const [introOpen, setIntroOpen] = useState(readInitialIntroOpen);
  // Der Sprachhinweis erscheint nur bei automatisch erkannter Sprache.
  const [localeHintVisible, setLocaleHintVisible] = useState(
    () => locale !== 'de' && isAutoDetectedLocale(),
  );
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [glossaryTargetId, setGlossaryTargetId] = useState<string | null>(null);
  const [statusDescriptor, setStatusDescriptor] = useState<StatusDescriptor | null>(null);

  // Dauerhafte Initial-Meldungen (Korruption, Migration) werden bei jedem
  // Render in der aktiven Sprache abgeleitet; der Sprachwechsel uebersetzt
  // sie sofort. Transiente Aktionsmeldungen setzen einen Statusdeskriptor und
  // gewinnen damit gegen die Initial-Meldung.
  const initialStatusKey:
    | 'statusCorruptStorage'
    | 'statusMigrationDropped'
    | null = recoveredFromCorruptStorage && !backupPending
    ? 'statusCorruptStorage'
    : migratedDroppedLabels.length > 0
      ? 'statusMigrationDropped'
      : null;
  const initialStatusMessage =
    initialStatusKey === null
      ? ''
      : initialStatusKey === 'statusMigrationDropped'
        ? t('statusMigrationDropped', { n: migratedDroppedLabels.length })
        : t(initialStatusKey);

  // Kollisionsfreie Merklisten-IDs: Zeitstempel plus Monotonic-Zaehler,
  // damit Doppelklick im selben Millisekunden-Tick nicht still ersetzt.
  const bookmarkIdSeqRef = useRef(0);
  const nextBookmarkId = useCallback((prefix: string) => {
    bookmarkIdSeqRef.current += 1;
    return `${prefix}-${Date.now().toString(36)}-${bookmarkIdSeqRef.current
      .toString(36)
      .padStart(2, '0')}`;
  }, []);
  const [statusUrgent, setStatusUrgent] = useState(recoveredFromCorruptStorage);
  const [isExporting, setIsExporting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [pendingDialog, setPendingDialog] = useState<PendingDialog>(null);
  const [printMode, setPrintMode] = useState<PrintMode>('gesamt');
  const [printTick, setPrintTick] = useState(0);
  const [printRequested, setPrintRequested] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const dialogReturnRef = useRef<HTMLElement | null>(null);
  const glossaryReturnRef = useRef<HTMLElement | null>(null);
  const scoredFormats = useMemo(
    () => scoreFormats(project.filters, catalog),
    [project.filters, catalog],
  );

  const setFilterCount = useMemo(
    () => countSetFilters(project.filters),
    [project.filters],
  );

  const recommendedCount = useMemo(
    () => scoredFormats.filter((item) => item.isRecommended).length,
    [scoredFormats],
  );

  const storageWarningMessage =
    storageWriteFailed || !storageAvailable
      ? t(storageWriteFailed ? 'statusStorageWriteFailed' : 'statusNoStorage')
      : '';

  const currentContext = useMemo(
    () => buildContextLabel(project.filters, catalog),
    [project.filters, catalog],
  );

  // Katalog-Fallback: schlug das Nachladen fehl, weist die angezeigte
  // Statusmeldung auf die deutschen Inhalte hin (abgeleitet, ohne Effekt).
  const catalogFallbackActive = catalogStatus === 'error';
  const localeLabel =
    LOCALES.find((meta) => meta.code === locale)?.label ?? locale;

  const catalogFallbackMessage = catalogFallbackActive
    ? t('statusCatalogFallback', {
        language: localeLabel,
      })
    : '';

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
      // Hinter einem offenen Dialog darf kein Undo/Redo das Projekt aendern.
      if (document.querySelector('dialog[open]')) return;
      const mod = event.metaKey || event.ctrlKey;
      if (!mod || event.altKey) return;
      if (event.key.toLowerCase() === 'z' && !event.shiftKey) {
        if (canUndo) {
          event.preventDefault();
          undo();
          setStatusUrgent(false);
          setStatusDescriptor({ key: 'statusUndo' });
        }
      } else if (
        (event.key.toLowerCase() === 'z' && event.shiftKey) ||
        event.key.toLowerCase() === 'y'
      ) {
        if (canRedo) {
          event.preventDefault();
          redo();
          setStatusUrgent(false);
          setStatusDescriptor({ key: 'statusRedo' });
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
      setAiPasteText('');
      replaceProject(example.project);
      setPendingDialog(null);
      setStatusUrgent(false);
      setStatusDescriptor({ key: 'statusExampleLoaded', vars: { label: example.label } });
      // Der aktive Schritt ist sichtbar und fokussierbar; die Deck-Ueberschrift
      // liegt im Schritt "formate" und waere in anderen Schritten verborgen.
      focusStep(step, { preventScroll: true });
    },
    [replaceProject, step, focusStep],
  );

  // Der Menuepunkt "Beispiel laden ..." verschwindet beim Oeffnen des Dialogs.
  // Als Fokusrueckgabe dient daher der stabile Ausloeser des Projektmenues.
  const findProjectTrigger = useCallback((): HTMLElement | null => {
    const trigger = Array.from(
      document.querySelectorAll<HTMLElement>('[data-creator-action-trigger]'),
    ).find((element) => element.getAttribute('aria-label') === t('projectMenu'));
    return trigger ?? null;
  }, [t]);

  const handleStartExample = useCallback(() => {
    const example = catalog.examples[0];
    if (!example) return;
    // Eine bestehende Planung wird nicht ohne Rueckfrage ueberschrieben.
    if (hasWork) {
      const trigger = findProjectTrigger();
      if (trigger) {
        dialogReturnRef.current = trigger;
      } else if (document.activeElement instanceof HTMLElement) {
        dialogReturnRef.current = document.activeElement;
      }
      setPendingDialog({ kind: 'overwrite-example', example });
      return;
    }
    applyExampleProject(example);
    dismissIntro(false);
  }, [applyExampleProject, catalog.examples, dismissIntro, findProjectTrigger, hasWork]);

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
      if (hasWork) {
        const trigger = findProjectTrigger();
        if (trigger) {
          dialogReturnRef.current = trigger;
        }
        setPendingDialog({ kind: 'overwrite-example', example });
        return;
      }
      applyExampleProject(example);
    },
    [applyExampleProject, findProjectTrigger, hasWork],
  );

  const handleSaveProjectFile = useCallback(() => {
    setIsSaving(true);
    try {
      const serialized = serializeProject(project);
      const filename = buildProjectFilename(
        project.filters.topic,
        catalog.subjects[project.filters.subject].name,
      );
      downloadFile(filename, serialized);
      setStatusUrgent(false);
      setStatusDescriptor({ key: 'statusProjectSaved', vars: { name: filename } });
    } catch {
      setStatusUrgent(true);
      setStatusDescriptor({ key: 'statusExportFailed' });
    } finally {
      setIsSaving(false);
    }
  }, [catalog, project]);

  const handleDownloadFile = useCallback(
    (filename: string, content: string) => {
      downloadFile(filename, content);
      setStatusUrgent(false);
      setStatusDescriptor({ key: 'statusFileDownloaded', vars: { name: filename } });
    },
    [],
  );

  const handleTriggerFileLoad = useCallback(() => {
    // Der Menuepunkt verschwindet beim Oeffnen; Fokusrueckgabe braucht den
    // stabilen Ausloeser des Projektmenues.
    const trigger = findProjectTrigger();
    dialogReturnRef.current =
      trigger ??
      (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    fileInputRef.current?.click();
  }, [findProjectTrigger]);

  const applyImport = useCallback(
    ({ nextProject, filename, droppedCount }: ProjectImport) => {
      setPendingDialog(null);
      setAiPasteText('');
      replaceProject(nextProject);
      setStatusUrgent(false);
      setStatusDescriptor(droppedCount
        ? { key: 'statusMigrationDropped', vars: { n: droppedCount } }
        : { key: 'statusProjectLoaded', vars: { name: filename } });
    },
    [replaceProject],
  );

  const handleFileSelected = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = '';
      if (!file) return;

      if (file.size > MAX_IMPORT_BYTES) {
        setStatusUrgent(true);
        setStatusDescriptor({ key: 'statusImportTooLarge' });
        return;
      }

      let rawText: string;
      try {
        rawText = await file.text();
      } catch {
        setStatusUrgent(true);
        setStatusDescriptor({ key: 'statusFileReadFailed' });
        return;
      }
      const validation = parseProjectJson(rawText, file.size, catalog.texts.codec);
      if (!validation.ok) {
        setStatusUrgent(true);
        setStatusDescriptor({ text: validation.error, textLocale: locale });
        return;
      }

      const incoming = {
        nextProject: validation.project,
        filename: file.name,
        droppedCount: validation.migration?.droppedCompetencyLabels.length ?? 0,
      };
      // Während file.text() kann sich die Planung ändern.
      if (hasWorkRef.current) {
        setPendingDialog({ kind: 'overwrite-import', ...incoming });
      } else {
        applyImport(incoming);
      }
    },
    [locale, applyImport, catalog],
  );

  const handleRequestReset = useCallback(() => {
    const trigger = findProjectTrigger();
    dialogReturnRef.current =
      trigger ??
      (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    if (!hasWork) {
      const cleared = resetProject();
      setStatusUrgent(false);
      setStatusDescriptor(cleared ? { key: 'statusAlreadyReset' } : null);
      return;
    }
    setPendingDialog({ kind: 'reset' });
  }, [findProjectTrigger, hasWork, resetProject]);

  // window.print() erst nach dem naechsten Render aufrufen, damit
  // data-print-mode und die Druck-Kopfzeile im Druckbild stehen.
  useEffect(() => {
    if (printTick === 0) return;
    const { scrollX, scrollY } = window;
    const onAfterPrint = () => setPrintRequested(false);
    window.addEventListener('afterprint', onAfterPrint, { once: true });
    window.print();
    window.scrollTo(scrollX, scrollY);
    return () => window.removeEventListener('afterprint', onAfterPrint);
  }, [printTick]);

  const handlePrint = useCallback((mode: PrintMode) => {
    setPrintMode(mode);
    setPrintRequested(true);
    setPrintTick((tick) => tick + 1);
    setStatusUrgent(false);
    setStatusDescriptor({ key: 'statusPrintStarted' });
  }, []);

  const handleCopyText = useCallback(
    async (text: string, message: StatusDescriptor) => {
      try {
        await navigator.clipboard.writeText(text);
        setStatusUrgent(false);
        setStatusDescriptor(message);
      } catch {
        setStatusUrgent(true);
        setStatusDescriptor({ key: 'statusCopyFail' });
      }
    },
    [],
  );

  const canAddBookmark = useCallback(() => {
    if (project.bookmarks.length < FIELD_LIMITS.maxBookmarks) return true;
    setStatusUrgent(true);
    setStatusDescriptor({ key: 'statusBookmarksFull', vars: { n: FIELD_LIMITS.maxBookmarks } });
    return false;
  }, [project.bookmarks.length]);

  const handleToggleFormatBookmark = useCallback(
    (scored: ScoredFormat) => {
      const { format } = scored;
      const saved = project.bookmarks.find(
        (b) => b.kind === 'format' && b.formatId === format.id,
      );
      if (saved) {
        removeBookmark(saved.id);
      } else {
        if (!canAddBookmark()) return;
        addBookmark({
          id: `format-${format.id}`,
          kind: 'format',
          formatId: format.id,
          title: format.title,
          locale: catalog.locale,
          contextLocale: catalog.locale,
          context: currentContext,
          text: buildFormatSummaryText(scored, project.filters, catalog),
        });
      }
      setStatusUrgent(false);
      setStatusDescriptor({
        key: saved ? 'bookmarkRemoved' : 'bookmarkAdded',
        vars: { title: format.title },
      });
    },
    [addBookmark, canAddBookmark, currentContext, project.bookmarks, project.filters, removeBookmark, catalog],
  );

  const handleSaveRemixBookmark = useCallback(
    (remixResult: LocalRemixOutput) => {
      if (!canAddBookmark()) return;
      addBookmark({
        id: nextBookmarkId('remix'),
        kind: 'remix',
        title: remixResult.title,
        locale: catalog.locale,
        contextLocale: catalog.locale,
        context: currentContext,
        text: remixResult.summaryText,
      });
      setStatusUrgent(false);
      setStatusDescriptor({ key: 'statusRemixBookmarked' });
    },
    [addBookmark, canAddBookmark, currentContext, nextBookmarkId, catalog.locale],
  );

  const handleSaveAiImportBookmark = useCallback(
    (title: string, text: string) => {
      if (!canAddBookmark()) return false;
      addBookmark({
        id: nextBookmarkId('ai'),
        kind: 'ai-import',
        title,
        locale,
        contextLocale: catalog.locale,
        context: currentContext,
        text,
      });
      setStatusUrgent(false);
      setStatusDescriptor({ key: 'statusAiBookmarked', vars: { title } });
      return true;
    },
    [addBookmark, canAddBookmark, currentContext, locale, nextBookmarkId, catalog.locale],
  );

  const handleExport = async (format: DocumentFormat) => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const filename = await downloadDocument(format, buildExportDocument(project, catalog));
      setStatusUrgent(false);
      setStatusDescriptor({ key: downloadStatus[format], vars: { name: filename } });
    } catch {
      setStatusUrgent(true);
      setStatusDescriptor({ key: 'statusExportFailed' });
    } finally {
      setIsExporting(false);
    }
  };

  const handleUpdateBookmarkContext = useCallback(
    (id: string) => {
      const entry = project.bookmarks.find((b) => b.id === id);
      updateBookmark(id, {
        context: currentContext,
        contextLocale: catalog.locale,
        updatedAt: new Date().toISOString(),
      });
      setStatusUrgent(false);
      setStatusDescriptor(
        entry
          ? { key: 'statusContextUpdated', vars: { title: entry.title } }
          : { key: 'statusContextUpdatedGeneric' },
      );
    },
    [currentContext, catalog.locale, project.bookmarks, updateBookmark],
  );

  const handleDownloadFbgConfig = useCallback(
    (format: ExamFormat) => {
      const config = buildFeedbackbogenConfigV5(format, project.filters, catalog);
      const filename = buildFbgFilename(format, project.filters.topic);
      downloadFile(
        filename,
        JSON.stringify(config, null, 2) + '\n',
      );
      setStatusUrgent(false);
      setStatusDescriptor({ key: 'statusFbgDownload', vars: { name: filename } });
    },
    [catalog, project.filters],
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
      // Genau ein modaler Dialog: ein offenes Glossar-Panel weicht.
      setGlossaryOpen(false);
      setPendingDialog({ kind: 'glossary', entry });
    },
    [],
  );

  // Der Ausloeser im Burgermenue verschwindet mit dem Panel; der Menueknopf
  // bleibt bestehen und nimmt den Fokus nach dem Schliessen wieder auf.
  const rememberGlossaryReturn = useCallback(() => {
    glossaryReturnRef.current = document.querySelector<HTMLElement>(
      '[data-creator-menu-trigger]',
    );
  }, []);

  const handleOpenGlossary = (event: React.MouseEvent<HTMLButtonElement>) => {
    // WebKit fokussiert Schaltflächen bei einem Klick nicht automatisch.
    // Der Fokuswechsel zum Dialog schließt das Menü über dessen onBlur.
    event.currentTarget.focus({ preventScroll: true });
    rememberGlossaryReturn();
    // Genau ein modaler Dialog: ein offener Definitionsdialog weicht.
    setPendingDialog(null);
    setGlossaryTargetId(null);
    setGlossaryOpen(true);
  };

  // Das Glossar-Panel oeffnet am gewaehlten Begriff; die Definition selbst
  // bleibt im Dialog, damit der Textfluss nicht unterbrochen wird.
  const openGlossaryAt = useCallback((entryId: string | null) => {
    rememberGlossaryReturn();
    setGlossaryTargetId(entryId);
    setPendingDialog(null);
    requestAnimationFrame(() => {
      setGlossaryOpen(true);
    });
  }, [rememberGlossaryReturn]);

  const infoRoutes = CONTENT_PAGES.filter((page) => page.group === 'info');
  const legalRoutes = CONTENT_PAGES.filter((page) => page.group === 'legal');

  const bookmarkCount = project.bookmarks.length;
  const bookmarkStatus = bookmarkCount === 0
    ? t('stepStatusBookmarksEmpty')
    : bookmarkCount === 1
      ? t('stepStatusBookmarkOne')
      : t('stepStatusBookmarks', { n: bookmarkCount });

  const steps = useMemo(
    () => [
      {
        id: 'rahmen' as StepId,
        stepNumber: 1,
        kind: 'step' as const,
        label: t('stepFrame'),
        status: t('stepPurposeFrame'),
      },
      {
        id: 'formate' as StepId,
        stepNumber: 2,
        kind: 'step' as const,
        label: t('stepFormats'),
        status: t('stepStatusFormats', {
          n: recommendedCount,
          total: catalog.formats.length,
        }),
      },
      {
        id: 'merkliste' as StepId,
        stepNumber: 3,
        kind: 'step' as const,
        label: t('stepBookmarks'),
        status: bookmarkStatus,
      },
      {
        id: 'remix' as StepId,
        kind: 'tool' as const,
        badge: t('stepToolBadge'),
        label: t('stepRemix'),
        status: project.remix.originalTask.trim()
          ? t('stepStatusRemixSet')
          : t('stepStatusRemixEmpty'),
      },
    ],
    [
      catalog.formats.length,
      bookmarkStatus,
      project.remix.originalTask,
      recommendedCount,
      t,
    ],
  );

  const stepHeading = (id: StepId, label: string, status?: string) => (
    <>
      <h2
        id={`panel-${id}-heading`}
        className="step-heading"
        tabIndex={-1}
        ref={(node) => {
          if (node) stepHeadingRefs.current.set(id, node);
          else stepHeadingRefs.current.delete(id);
        }}
      >
        {label}
      </h2>
      {status && <p className="step-heading__status">{status}</p>}
    </>
  );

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
                aria-label={t('howto')}
                title={t('howto')}
                aria-expanded={introOpen}
                aria-controls={introOpen ? 'pic-intro' : undefined}
                onClick={() => dismissIntro(!introOpen)}
              >
                <HelpCircle size={17} aria-hidden="true" />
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
            >
              <hr className="menu-divider" />
              <button type="button" onClick={handleOpenGlossary}>
                <BookOpen size={17} aria-hidden="true" />
                <span>{t('glossaryOpen')}</span>
              </button>
              <hr className="menu-divider" />
              <AppearanceSwitch
                mode={themeMode}
                onChange={setThemeMode}
                groupLabel={t('appearanceGroup', {
                  mode:
                    themeMode === 'dark'
                      ? t('appearanceDark')
                      : t('appearanceLight'),
                })}
                lightLabel={t('appearanceLight')}
                darkLabel={t('appearanceDark')}
              />
            </CreatorInfoMenu>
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
            <p className="intro-banner__benefit">{t('introBenefit')}</p>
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
                  handleStepSelect('rahmen', 'pointer');
                  // Der Button verschwindet; ohne Fokusuebergabe landet der
                  // Fokus auf dem Body.
                  focusStep(step);
                }}
              >
                {t('startDirect')}
              </button>
            </div>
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
          </div>
        </section>
      )}

      <div className="status-slot">
        {localeHintVisible && (
          <div className="status-banner status-banner--hint">
            <span>{t('statusLocaleDetected', { language: localeLabel })}</span>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                setLocale('de');
                setLocaleHintVisible(false);
              }}
            >
              {t('localeSwitchToGerman')}
            </button>
            <button
              type="button"
              className="secondary-btn"
              aria-label={t('close')}
              title={t('close')}
              onClick={() => setLocaleHintVisible(false)}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        )}
        {(storageWarningMessage || catalogFallbackMessage) && (
          <CreatorStatus urgent className="status-banner status-banner--urgent">
            {[storageWarningMessage, catalogFallbackMessage].filter(Boolean).join(' ')}
          </CreatorStatus>
        )}
        <CreatorStatus
          urgent={statusUrgent}
          className={statusUrgent ? 'status-banner status-banner--urgent' : 'status-banner'}
        >
          {(statusDescriptor && renderStatusDescriptor(statusDescriptor, locale, t)) || initialStatusMessage}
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
            <div className="print-header" aria-hidden="true">
              <p className="print-header__title">{exportTitle(project.filters, catalog)}</p>
              <p className="print-header__meta">
                {currentContext} · {t('printStand')}{' '}
                {formatExportDate(new Date().toISOString(), locale)}
              </p>
            </div>

            <ContextBar
              label={t('contextBarLabel')}
              contextLabel={t('contextLabel')}
              context={currentContext}
              hitCount={t('contextFormats', {
                n: recommendedCount,
                total: catalog.formats.length,
              })}
            >
              <button
                type="button"
                data-creator-icon-button=""
                aria-label={t('undo')}
                title={`${t('undo')} (${t('undoShortcut')})`}
                disabled={!canUndo}
                onClick={() => {
                  undo();
                  setStatusUrgent(false);
                  setStatusDescriptor({ key: 'statusUndo' });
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
                  setStatusDescriptor({ key: 'statusRedo' });
                }}
              >
                <Redo2 size={18} aria-hidden="true" />
              </button>

              <CreatorActionMenu
                label={t('projectMenu')}
                icon={<Folder size={18} aria-hidden="true" />}
                busy={isSaving}
                direction="down"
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

              <CreatorActionMenu
                label={t('exportMenu')}
                busy={isExporting}
                disabled={isExporting}
                icon={<Download size={18} aria-hidden="true" />}
                primary
                direction="down"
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
                <button type="button" onClick={() => handleExport('md')}>
                  <FileText size={17} aria-hidden="true" />
                  <span>{t('exportMd')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExport('docx')}
                >
                  <FileDown size={17} aria-hidden="true" />
                  <span>{t('exportDocx')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExport('odt')}
                >
                  <File size={17} aria-hidden="true" />
                  <span>{t('exportOdt')}</span>
                </button>
              </CreatorActionMenu>
            </ContextBar>

            <StepNav
              steps={steps}
              activeId={step}
              onSelect={handleStepSelect}
              label={t('stepNavLabel')}
            />

            <section
              id="panel-rahmen"
              className="step-panel"
              role="tabpanel"
              aria-labelledby="tab-rahmen"
              hidden={step !== 'rahmen'}
              tabIndex={-1}
            >
              {stepHeading(
                'rahmen',
                t('stepFrame'),
                t('stepStatusFrame', { n: setFilterCount }),
              )}
              <LegalBanner
                schoolForm={project.filters.schoolForm}
                subject={project.filters.subject}
                grade={project.filters.grade}
                onSelectGlossaryTerm={handleSelectGlossaryTerm}
                forceOpen={printRequested}
              />
              <PlannerSidebar
                filters={project.filters}
                onUpdateFilters={updateFilters}
                onSelectGlossaryTerm={handleSelectGlossaryTerm}
                onStatus={(message) => {
                  setStatusUrgent(false);
                  setStatusDescriptor(message);
                }}
              />
              <StepFooter
                nextLabel={t('stepNextFormats')}
                nextStatus={t('stepNextFormatsStatus', { n: recommendedCount })}
                onNext={() => handleStepSelect('formate', 'pointer')}
              />
            </section>

            <section
              id="panel-formate"
              className="step-panel"
              role="tabpanel"
              aria-labelledby="tab-formate"
              hidden={step !== 'formate'}
              tabIndex={-1}
            >
              {stepHeading('formate', t('stepFormats'))}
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
              <StepFooter
                nextLabel={t('stepNextBookmarks')}
                nextStatus={bookmarkStatus}
                onNext={() => handleStepSelect('merkliste', 'pointer')}
              />
            </section>

            <section
              id="panel-remix"
              className="step-panel"
              role="tabpanel"
              aria-labelledby="tab-remix"
              hidden={step !== 'remix'}
              tabIndex={-1}
            >
              {stepHeading('remix', t('stepRemix'))}
              <RemixWorkshop
                key={projectRevision}
                aiPasteText={aiPasteText}
                onAiPasteChange={setAiPasteText}
                filters={project.filters}
                remix={project.remix}
                onUpdateRemix={updateRemix}
                onSetAiRole={handleSetAiRole}
                onSaveRemixBookmark={handleSaveRemixBookmark}
                onSaveAiImportBookmark={handleSaveAiImportBookmark}
                onCopyText={handleCopyText}
                onSelectGlossaryTerm={handleSelectGlossaryTerm}
                onStatus={(message) => {
                  setStatusUrgent(false);
                  setStatusDescriptor(message);
                }}
              />
              <StepFooter
                nextLabel={t('stepNextBookmarks')}
                nextStatus={bookmarkStatus}
                onNext={() => handleStepSelect('merkliste', 'pointer')}
              />
            </section>

            <section
              id="panel-merkliste"
              className="step-panel"
              role="tabpanel"
              aria-labelledby="tab-merkliste"
              hidden={step !== 'merkliste'}
              tabIndex={-1}
            >
              {stepHeading('merkliste', t('stepBookmarks'))}
              <BookmarkSection
                bookmarks={project.bookmarks}
                currentContext={currentContext}
                onRemoveBookmark={removeBookmark}
                onUpdateBookmark={handleUpdateBookmarkContext}
                onCopyText={handleCopyText}
              />
              <PdcaSection forceOpen={printRequested} />
            </section>
          </div>
        )}
      </main>

      {!activeContentPage && !isUnknownRoute && (
        <input
          ref={fileInputRef}
          type="file"
          accept=".pruefungsideen,.json,application/json"
          hidden
          onChange={handleFileSelected}
        />
      )}

      <GlossaryPanel
        open={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
        targetEntryId={glossaryTargetId}
        returnFocus={glossaryReturnRef}
      />

      {/* key: ein Wechsel der Dialogart (Beispiele -> Ueberschreiben) muss den
          Dialog neu aufbauen, sonst verliert der Fokus sein Ziel. */}
      <AppDialog
        key={pendingDialog?.kind ?? 'closed'}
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
              onClick={() => openGlossaryAt(pendingDialog.entry.id)}
            >
              <BookOpen size={16} aria-hidden="true" />
              <span>{t('showInGlossary')}</span>
            </button>
          ) : pendingDialog?.kind === 'overwrite-import' ? (
            <button
              type="button"
              className="dialog-danger"
              onClick={() => applyImport(pendingDialog)}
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
                setAiPasteText('');
                const cleared = resetProject();
                setStatusUrgent(false);
                setStatusDescriptor(cleared ? { key: 'statusResetDone' } : null);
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
      </AppDialog>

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
