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
} from 'lucide-react';
import { CreatorFooter } from './creator/CreatorFooter';
import {
  CreatorActionMenu,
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
  countSetFilters,
  describeActiveConditions,
  scoreFormats,
  type ScoredFormat,
} from './domain/plannerEngine';
import type { LocalRemixOutput } from './domain/remixEngine';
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
import { useTheme } from './state/useTheme';

const INTRO_STORAGE_KEY = 'pic.intro-seen.v1';
const STEP_PARAM = 'schritt';
const STEP_IDS: readonly StepId[] = ['rahmen', 'formate', 'remix', 'merkliste'];

function readStepFromUrl(): StepId {
  const value = new URLSearchParams(window.location.search).get(STEP_PARAM);
  return value && (STEP_IDS as readonly string[]).includes(value)
    ? (value as StepId)
    : 'rahmen';
}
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

function downloadFile(filename: string, data: string | Uint8Array, mimeType: string) {
  // fflate-Bytes sind zur Laufzeit ArrayBuffer-gestuetzt; der Cast brueckt
  // nur die BlobPart-Typ-Schere (Uint8Array<ArrayBufferLike>).
  const blob = new Blob([data as BlobPart], { type: mimeType });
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

const textMimeType = (filename: string) =>
  filename.toLowerCase().endsWith('.md')
    ? 'text/markdown;charset=utf-8'
    : 'application/json';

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
    canUndo,
    canRedo,
    recoveredFromCorruptStorage,
    storageAvailable,
    storageWriteFailed,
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
  const [step, setStep] = useState<StepId>(() => readStepFromUrl());
  const [introOpen, setIntroOpen] = useState(readInitialIntroOpen);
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
    | null = recoveredFromCorruptStorage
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
  const [isSaving, setIsSaving] = useState(false);
  const [pendingDialog, setPendingDialog] = useState<PendingDialog>(null);
  const [printMode, setPrintMode] = useState<PrintMode>('gesamt');
  const [printTick, setPrintTick] = useState(0);
  const [printRequested, setPrintRequested] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const workspaceHeadingRef = useRef<HTMLHeadingElement>(null);
  const contentHeadingRef = useRef<HTMLHeadingElement>(null);
  const dialogReturnRef = useRef<HTMLElement | null>(null);
  const glossaryTriggerRef = useRef<HTMLButtonElement>(null);
  const stepHeadingRefs = useRef(new Map<StepId, HTMLHeadingElement>());

  const activeContentPage = resolveRoute(pathname, locale);
  const isUnknownRoute =
    (pathname.replace(/\/+$/, '') || '/') !== '/' && !activeContentPage;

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

  const activeConditions = useMemo(
    () => describeActiveConditions(project.filters, catalog),
    [project.filters, catalog],
  );

  // Dauerhafte Speicher-Warnung: gewinnt gegen transiente Aktionsmeldungen,
  // damit ein Quota-/Speicherfehler nicht unbemerkt Daten verlieren laesst.
  const storageWarningMessage =
    storageWriteFailed || !storageAvailable
      ? t(storageWriteFailed ? 'statusStorageWriteFailed' : 'statusNoStorage')
      : '';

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

  // Der aktive Schritt steht in der URL und reagiert auf Vor und Zurueck.
  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
      setStep(readStepFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (nextPath: string) => {
      if (window.location.pathname !== nextPath) {
        window.history.pushState(null, '', nextPath);
      }
      setPathname(nextPath);
      // `/` und die unbekannte Route rendern synchron; ein Fokusversuch im
      // naechsten Frame genuegt. Inhaltsseiten fokussiert `ContentPageView`
      // selbst nach dem Mount ihres Lazy-Chunks; ein Timer waere ein
      // Wettlauf gegen das Nachladen.
      const isContentRoute =
        nextPath !== '/' && Boolean(resolveRoute(nextPath, locale));
      if (isContentRoute) return;
      requestAnimationFrame(() => {
        if (window.location.pathname !== nextPath) return;
        // Ohne Intro fehlt die h1; dann traegt die Ueberschrift des
        // sichtbaren Schritts den Fokus.
        (nextPath === '/'
          ? (workspaceHeadingRef.current ??
            document.querySelector<HTMLElement>(
              '.step-panel:not([hidden]) .step-heading',
            ))
          : contentHeadingRef.current
        )?.focus();
      });
    },
    [locale],
  );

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
      replaceProject(example.project);
      setPendingDialog(null);
      setStatusUrgent(false);
      setStatusDescriptor({ key: 'statusExampleLoaded', vars: { label: example.label } });
      // Der aktive Schritt ist sichtbar und fokussierbar; die Deck-Ueberschrift
      // liegt im Schritt "formate" und waere in anderen Schritten verborgen.
      requestAnimationFrame(() => {
        stepHeadingRefs.current.get(step)?.focus({ preventScroll: true });
      });
    },
    [replaceProject, step],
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
    if (isProjectNonEmpty(project)) {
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
  }, [applyExampleProject, catalog.examples, dismissIntro, findProjectTrigger, project]);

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
      downloadFile(filename, serialized, textMimeType(filename));
      setStatusUrgent(false);
      setStatusDescriptor({ key: 'statusProjectSaved', vars: { name: filename } });
    } finally {
      setIsSaving(false);
    }
  }, [catalog, project]);

  const handleDownloadFile = useCallback(
    (filename: string, content: string) => {
      downloadFile(filename, content, textMimeType(filename));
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

  const handleFileSelected = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = '';
      if (!file) return;

      if (file.size > 2 * 1024 * 1024) {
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
      setStatusDescriptor(
        dropped.length > 0
          ? { key: 'statusMigrationDropped', vars: { n: dropped.length } }
          : { key: 'statusProjectLoaded', vars: { name: file.name } },
      );
    },
    [locale, project, replaceProject, catalog],
  );

  const handleRequestReset = useCallback(() => {
    const trigger = findProjectTrigger();
    dialogReturnRef.current =
      trigger ??
      (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    if (!isProjectNonEmpty(project)) {
      resetProject();
      setStatusUrgent(false);
      setStatusDescriptor({ key: 'statusAlreadyReset' });
      return;
    }
    setPendingDialog({ kind: 'reset' });
  }, [findProjectTrigger, project, resetProject]);

  // window.print() erst nach dem naechsten Render aufrufen, damit
  // data-print-mode und die Druck-Kopfzeile im Druckbild stehen.
  useEffect(() => {
    if (printTick === 0) return;
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    window.print();
    window.scrollTo(scrollX, scrollY);
  }, [printTick]);

  // Nach dem Druckdialog die Druckhalterung wieder loesen.
  useEffect(() => {
    if (!printRequested) return;
    const onAfterPrint = () => setPrintRequested(false);
    window.addEventListener('afterprint', onAfterPrint);
    return () => window.removeEventListener('afterprint', onAfterPrint);
  }, [printRequested]);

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
      setStatusDescriptor(
        alreadySaved
          ? { key: 'bookmarkRemoved', vars: { title: format.title } }
          : { key: 'bookmarkAdded', vars: { title: format.title } },
      );
    },
    [locale, project.bookmarks, project.filters, toggleFormatBookmark, catalog],
  );

  const handleSaveRemixBookmark = useCallback(
    (remixResult: LocalRemixOutput) => {
      addBookmark({
        id: nextBookmarkId('remix'),
        kind: 'remix',
        title: remixResult.title,
        locale,
        contextLocale: locale,
        context: buildContextLabel(project.filters, catalog),
        text: remixResult.summaryText,
      });
      setStatusUrgent(false);
      setStatusDescriptor({ key: 'statusRemixBookmarked' });
    },
    [addBookmark, locale, nextBookmarkId, project.filters, catalog],
  );

  const handleSaveAiImportBookmark = useCallback(
    (title: string, text: string) => {
      addBookmark({
        id: nextBookmarkId('ai'),
        kind: 'ai-import',
        title,
        locale,
        contextLocale: locale,
        context: buildContextLabel(project.filters, catalog),
        text,
      });
      setStatusUrgent(false);
      setStatusDescriptor({ key: 'statusAiBookmarked', vars: { title } });
    },
    [addBookmark, locale, nextBookmarkId, project.filters, catalog],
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
      downloadFile(filename, renderMarkdown(doc), textMimeType(filename));
      setStatusUrgent(false);
      setStatusDescriptor({ key: 'statusMdDownloaded', vars: { name: filename } });
    } catch {
      setStatusUrgent(true);
      setStatusDescriptor({ key: 'statusExportFailed' });
    }
  }, [catalog, exportDoc, project.filters]);

  const handleExportOffice = useCallback(
    async (format: 'docx' | 'odt') => {
      try {
        const doc = exportDoc;
        const subjectName = catalog.subjects[project.filters.subject].name;
        if (format === 'docx') {
          const { renderDocx, buildDocxFilename, DOCX_CONTENT_TYPE } =
            await import('./domain/docxExport');
          const filename = buildDocxFilename(project.filters.topic, subjectName);
          downloadFile(filename, await renderDocx(doc), DOCX_CONTENT_TYPE);
          setStatusUrgent(false);
          setStatusDescriptor({ key: 'statusDocxDownloaded', vars: { name: filename } });
        } else {
          const { renderOdt, buildOdtFilename, ODT_CONTENT_TYPE } =
            await import('./domain/odtExport');
          const filename = buildOdtFilename(project.filters.topic, subjectName);
          downloadFile(filename, await renderOdt(doc), ODT_CONTENT_TYPE);
          setStatusUrgent(false);
          setStatusDescriptor({ key: 'statusOdtDownloaded', vars: { name: filename } });
        }
      } catch {
        setStatusUrgent(true);
        setStatusDescriptor({ key: 'statusExportFailed' });
      }
    },
    [catalog, exportDoc, project.filters],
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
      setStatusDescriptor(
        entry
          ? { key: 'statusContextUpdated', vars: { title: entry.title } }
          : { key: 'statusContextUpdatedGeneric' },
      );
    },
    [currentContext, locale, project.bookmarks, updateBookmark],
  );

  const handleDownloadFbgConfig = useCallback(
    (format: ExamFormat) => {
      const config = buildFeedbackbogenConfigV5(format, project.filters, catalog);
      const filename = buildFbgFilename(format, project.filters.topic);
      downloadFile(
        filename,
        JSON.stringify(config, null, 2) + '\n',
        textMimeType(filename),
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

  // Das Glossar-Panel oeffnet am gewaehlten Begriff; die Definition selbst
  // bleibt im Dialog, damit der Textfluss nicht unterbrochen wird.
  const openGlossaryAt = useCallback((entryId: string | null) => {
    setGlossaryTargetId(entryId);
    setPendingDialog(null);
    requestAnimationFrame(() => {
      setGlossaryOpen(true);
    });
  }, []);

  const handleToggleGlossary = useCallback(() => {
    if (glossaryOpen) {
      setGlossaryOpen(false);
      return;
    }
    if (document.activeElement instanceof HTMLElement) {
      dialogReturnRef.current = document.activeElement;
    }
    // Genau ein modaler Dialog: ein offener Definitionsdialog weicht.
    setPendingDialog(null);
    setGlossaryTargetId(null);
    setGlossaryOpen(true);
  }, [glossaryOpen]);

  const handleStepSelect = useCallback(
    (next: StepId, source: 'keyboard' | 'pointer') => {
      if (next === step) return;
      setStep(next);
      const url = new URL(window.location.href);
      url.searchParams.set(STEP_PARAM, next);
      window.history.pushState(null, '', url.toString());
      if (source === 'pointer') {
        requestAnimationFrame(() => {
          stepHeadingRefs.current.get(next)?.focus();
        });
      }
    },
    [step],
  );

  const infoRoutes = CONTENT_PAGES.filter((page) => page.group === 'info');
  const legalRoutes = CONTENT_PAGES.filter((page) => page.group === 'legal');

  const steps = useMemo(
    () => [
      {
        id: 'rahmen' as StepId,
        label: t('stepFrame'),
        status: t('stepStatusFrame', { n: setFilterCount }),
      },
      {
        id: 'formate' as StepId,
        label: t('stepFormats'),
        status: t('stepStatusFormats', {
          n: scoredFormats.length,
          total: catalog.formats.length,
        }),
      },
      {
        id: 'remix' as StepId,
        label: t('stepRemix'),
        status: project.remix.originalTask.trim()
          ? t('stepStatusRemixSet')
          : t('stepStatusRemixEmpty'),
      },
      {
        id: 'merkliste' as StepId,
        label: t('stepBookmarks'),
        status:
          project.bookmarks.length > 0
            ? t('stepStatusBookmarks', { n: project.bookmarks.length })
            : t('stepStatusBookmarksEmpty'),
      },
    ],
    [
      setFilterCount,
      catalog.formats.length,
      project.bookmarks.length,
      project.remix.originalTask,
      scoredFormats.length,
      t,
    ],
  );

  const stepHeading = (id: StepId, label: string) => (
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
                <span className="header-howto-btn__label">{t('howto')}</span>
              </button>
            )}
            {!activeContentPage && !isUnknownRoute && (
              <button
                ref={glossaryTriggerRef}
                type="button"
                className="header-howto-btn"
                aria-label={t('glossaryOpen')}
                title={t('glossaryOpen')}
                aria-expanded={glossaryOpen}
                onClick={handleToggleGlossary}
              >
                <BookOpen size={17} aria-hidden="true" />
                <span className="header-howto-btn__label">{t('glossaryOpen')}</span>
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
                  handleStepSelect('rahmen', 'pointer');
                  // Der Button verschwindet; ohne Fokusuebergabe landet der
                  // Fokus auf dem Body.
                  requestAnimationFrame(() => {
                    stepHeadingRefs.current.get('rahmen')?.focus();
                  });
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
          urgent={statusUrgent || catalogFallbackActive || storageWarningMessage !== ''}
          className={`status-banner${statusUrgent || catalogFallbackActive || storageWarningMessage !== '' ? ' status-banner--urgent' : ''}`}
        >
          {catalogFallbackActive
            ? catalogFallbackMessage
            : storageWarningMessage ||
              (statusDescriptor !== null
                ? renderStatusDescriptor(statusDescriptor, locale, t)
                : '') ||
              initialStatusMessage}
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
              <p className="print-header__title">{exportDoc.meta.titel}</p>
              <p className="print-header__meta">
                {exportDoc.rahmenLabel} · {t('printStand')}{' '}
                {formatExportDate(exportDoc.meta.datum, locale)}
              </p>
            </div>

            <ContextBar
              label={t('contextBarLabel')}
              contextLabel={t('contextLabel')}
              context={currentContext}
              hitCount={t('contextFormats', {
                n: scoredFormats.length,
                total: catalog.formats.length,
              })}
              conditions={activeConditions}
              conditionsLabel={t('contextConditionsLabel')}
              conditionsAria={t('contextConditionsAria')}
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
              {stepHeading('rahmen', t('stepFrame'))}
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
                nextLabel={t('stepNextRemix')}
                nextStatus={
                  project.remix.originalTask.trim()
                    ? t('stepStatusRemixSet')
                    : t('stepStatusRemixEmpty')
                }
                onNext={() => handleStepSelect('remix', 'pointer')}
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
                nextStatus={
                  project.bookmarks.length > 0
                    ? t('stepStatusBookmarks', { n: project.bookmarks.length })
                    : t('stepStatusBookmarksEmpty')
                }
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
        returnFocus={glossaryTriggerRef}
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
              onClick={() => {
                const { nextProject, filename } = pendingDialog;
                setPendingDialog(null);
                replaceProject(nextProject);
                setStatusUrgent(false);
                setStatusDescriptor({ key: 'statusProjectLoaded', vars: { name: filename } });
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
                setStatusDescriptor({ key: 'statusResetDone' });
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
