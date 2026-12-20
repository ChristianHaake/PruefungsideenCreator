import { useCallback, useEffect, useState } from 'react';
import { getSubjectsForSchoolForm } from '../data/curriculaNds';
import { deCatalog, type Catalog } from '../data/catalog';
import type { PlannerFilters, RemixDraftInput } from '../domain/plannerEngine';
import {
  FIELD_LIMITS,
  createEmptyProject,
  parseProjectJson,
  serializeProject,
  type BookmarkEntry,
  type ExamIdeaProject,
} from '../domain/projectCodec';
import {
  commitProject,
  redoProject,
  undoProject,
  type ProjectHistory,
} from './projectHistory';

export const STORAGE_KEY = 'pic.project.v1';
export const CORRUPT_BACKUP_KEY = 'pic.project.corrupt-backup.v1';
export const CORRUPT_BACKUP_PREV_KEY = 'pic.project.corrupt-backup.prev.v1';

/**
 * Sichert einen beschaedigten Rohwert, bevor STORAGE_KEY wieder beschrieben
 * werden darf. Rotiert ein vorhandenes Backup zuerst in den Prev-Slot, damit
 * zwei aufeinanderfolgende Quarantaenen beide erhalten bleiben. Liefert true
 * nur, wenn das Backup vollstaendig gelungen ist.
 */
function tryQuarantineCorruptRaw(raw: string): boolean {
  try {
    const previous = window.localStorage.getItem(CORRUPT_BACKUP_KEY);
    // Rotiere nur echte Vorgaenger: haelt das Backup den Rohwert selbst
    // (Retry nach doppeltem Speicherfehler), darf PREV nicht ueberschrieben
    // werden.
    if (previous !== null && previous !== raw) {
      window.localStorage.setItem(CORRUPT_BACKUP_PREV_KEY, previous);
    }
    window.localStorage.setItem(CORRUPT_BACKUP_KEY, raw);
    window.localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

interface HistoryState extends ProjectHistory {
  persist: boolean;
  projectRevision: number;
  recoveredFromCorruptStorage: boolean;
  storageAvailable: boolean;
  /** Beschaedigter Rohwert, der erst ins Backup muss, bevor STORAGE_KEY neu geschrieben werden darf. */
  quarantineRaw: string | null;
  /** Letzter Persistenz-Versuch scheiterte (z. B. Quota); die UI muss dauerhaft warnen. */
  storageWriteFailed: boolean;
  /** Deutsche Labels aus der Migrierung des gespeicherten v1-Stands (#31). */
  migratedDroppedLabels: string[];
}

function normalizeFilters(
  filters: PlannerFilters,
  catalog: Catalog,
): PlannerFilters {
  const sf = catalog.schoolForms[filters.schoolForm];
  const [minG, maxG] = sf.gradeRange;
  const clampedGrade = Math.min(maxG, Math.max(minG, filters.grade));
  const validSubjects = getSubjectsForSchoolForm(filters.schoolForm, clampedGrade);
  const nextSubject = validSubjects.some((s) => s.id === filters.subject)
    ? filters.subject
    : (validSubjects[0]?.id ?? 'de');

  const { competencies } = catalog.competenciesForSelection(
    filters.schoolForm,
    nextSubject,
    clampedGrade,
  );
  const validIds = new Set(competencies.map((c) => c.id));
  const filteredCompetencyIds = filters.selectedCompetencyIds.filter((id) =>
    validIds.has(id),
  );

  return {
    ...filters,
    grade: clampedGrade,
    subject: nextSubject,
    selectedCompetencyIds: filteredCompetencyIds,
  };
}

function initialHistory(): HistoryState {
  return {
    past: [],
    present: createEmptyProject(),
    future: [],
    persist: true,
    projectRevision: 0,
    recoveredFromCorruptStorage: false,
    storageAvailable: true,
    quarantineRaw: null,
    storageWriteFailed: false,
    migratedDroppedLabels: [],
  };
}

function readInitialState(catalog: Catalog): HistoryState {
  const state = initialHistory();
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return { ...state, storageAvailable: false };
  }
  if (raw === null) return state;

  const parsed = parseProjectJson(raw);
  if (!parsed.ok) {
    // Erst der Effekt darf den Speicher ändern. React kann den Initialisierer mehrfach aufrufen.
    return { ...state, recoveredFromCorruptStorage: true, storageAvailable: false, quarantineRaw: raw };
  }
  return {
    ...state,
    present: {
      ...parsed.project,
      filters: normalizeFilters(parsed.project.filters, catalog),
    },
    migratedDroppedLabels: parsed.migration?.droppedCompetencyLabels ?? [],
  };
}

export function useProjectState(catalog: Catalog = deCatalog) {
  const [state, setState] = useState<HistoryState>(() =>
    readInitialState(catalog),
  );

  useEffect(() => {
    if (!state.persist) return;
    // Solange ein beschaedigter Rohwert nicht gesichert ist, darf STORAGE_KEY
    // nicht beschrieben werden: der Rohwert waere sonst unwiederbringlich weg.
    if (state.quarantineRaw !== null) {
      if (tryQuarantineCorruptRaw(state.quarantineRaw)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState((current) =>
          current.quarantineRaw !== state.quarantineRaw
            ? current
            : { ...current, quarantineRaw: null, storageAvailable: true },
        );
      }
      return;
    }
    // Lesen ist gescheitert: der Inhalt von STORAGE_KEY ist unbekannt. Ein
    // Schreiben wuerde ein vorhandenes Projekt mit dem Leerprojekt
    // ueberschreiben, ohne dass eine Sicherung existiert.
    if (!state.storageAvailable) return;
    let failed = false;
    try {
      window.localStorage.setItem(STORAGE_KEY, serializeProject(state.present));
    } catch {
      failed = true;
    }
    setState((current) =>
      current.present !== state.present || current.storageWriteFailed === failed
        ? current
        : { ...current, storageWriteFailed: failed },
    );
  }, [state.persist, state.present, state.quarantineRaw, state.storageAvailable]);

  // Projektzustand ueber offene Tabs synchronisieren: Ein zweiter Tab kann
  // denselben lokalen Speicher schreiben oder leeren. Der uebernommene Stand
  // beginnt mit leerem Verlauf, damit kein Undo dieses Tabs einen veralteten
  // eigenen Stand ueber den fremderen Stand zurueckschreibt.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      if (event.storageArea && event.storageArea !== window.localStorage) return;
      const parsed = event.newValue === null ? null : parseProjectJson(event.newValue);
      if (parsed && !parsed.ok) return;
      const present = parsed
        ? { ...parsed.project, filters: normalizeFilters(parsed.project.filters, catalog) }
        : createEmptyProject();
      setState((current) => {
        // Ein anderer Tab darf ungesicherte lokale Änderungen nicht verwerfen.
        if (!current.storageAvailable || current.storageWriteFailed) return current;
        return {
          ...current,
          past: [],
          present,
          future: [],
          persist: false,
          storageWriteFailed: false,
          projectRevision: current.projectRevision + (parsed ? 0 : 1),
          recoveredFromCorruptStorage: false,
          migratedDroppedLabels: parsed?.migration?.droppedCompetencyLabels ?? [],
        };
      });
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [catalog]);


  const commitChange = useCallback(
    (updater: (current: ExamIdeaProject) => ExamIdeaProject) => {
      setState((current) => {
        const nextProject = updater(current.present);
        if (nextProject === current.present) return current;
        return { ...current, ...commitProject(current, nextProject), persist: true };
      });
    },
    [],
  );

  const updateFilters = useCallback(
    (patch: Partial<PlannerFilters>) => {
      commitChange((present) => ({
        ...present,
        filters: normalizeFilters({ ...present.filters, ...patch }, catalog),
      }));
    },
    [commitChange, catalog],
  );

  const updateRemix = useCallback(
    (patch: Partial<RemixDraftInput>) => {
      commitChange((present) => ({
        ...present,
        remix: { ...present.remix, ...patch },
      }));
    },
    [commitChange],
  );

  const addBookmark = useCallback(
    (entry: Omit<BookmarkEntry, 'savedAt'>) => {
      const savedAt = new Date().toISOString();
      commitChange((present) => {
        if (present.bookmarks.length >= FIELD_LIMITS.maxBookmarks) return present;
        // Auch importierte IDs dürfen keinen vorhandenen Eintrag ersetzen.
        let id = entry.id;
        let suffix = 0;
        while (present.bookmarks.some((item) => item.id === id)) {
          id = `${entry.id.slice(0, 75)}-${++suffix}`;
        }
        return {
          ...present,
          bookmarks: [...present.bookmarks, { ...entry, id, savedAt }],
        };
      });
    },
    [commitChange],
  );

  const removeBookmark = useCallback(
    (id: string) => {
      commitChange((present) => ({
        ...present,
        bookmarks: present.bookmarks.filter((b) => b.id !== id),
      }));
    },
    [commitChange],
  );

  const updateBookmark = useCallback(
    (
      id: string,
      patch: Partial<
        Pick<
          BookmarkEntry,
          'context' | 'contextLocale' | 'updatedAt' | 'text' | 'title' | 'locale'
        >
      >,
    ) => {
      commitChange((present) => ({
        ...present,
        bookmarks: present.bookmarks.map((b) =>
          b.id === id ? { ...b, ...patch } : b,
        ),
      }));
    },
    [commitChange],
  );

  const replaceProject = useCallback(
    (project: ExamIdeaProject) => {
      setState((current) => ({
        ...current,
        persist: true,
        projectRevision: current.projectRevision + 1,
        ...commitProject(current, {
          ...project,
          filters: normalizeFilters(project.filters, catalog),
        }),
        recoveredFromCorruptStorage: false,
        migratedDroppedLabels: [],
      }));
    },
    [catalog],
  );

  const resetProject = useCallback(() => {
    // Bei fehlender Sicherung oder Lesefehler bleibt der einzige Rohwert erhalten.
    let failed = false;
    if (state.storageAvailable) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        failed = true;
      }
    }
    setState((current) => ({
      ...current,
      past: [],
      present: createEmptyProject(),
      future: [],
      persist: false,
      storageWriteFailed: failed,
      projectRevision: current.projectRevision + 1,
      recoveredFromCorruptStorage: false,
      migratedDroppedLabels: [],
    }));
    return state.storageAvailable && !failed;
  }, [state.storageAvailable]);

  const undo = useCallback(() => {
    setState((current) => current.past.length
      ? { ...current, ...undoProject(current), persist: true }
      : current);
  }, []);

  const redo = useCallback(() => {
    setState((current) => current.future.length
      ? { ...current, ...redoProject(current), persist: true }
      : current);
  }, []);

  return {
    project: state.present,
    projectRevision: state.projectRevision,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    recoveredFromCorruptStorage: state.recoveredFromCorruptStorage,
    backupPending: state.quarantineRaw !== null,
    storageAvailable: state.storageAvailable,
    storageWriteFailed: state.storageWriteFailed,
    migratedDroppedLabels: state.migratedDroppedLabels,
    updateFilters,
    updateRemix,
    addBookmark,
    updateBookmark,
    removeBookmark,
    replaceProject,
    resetProject,
    undo,
    redo,
  };
}
