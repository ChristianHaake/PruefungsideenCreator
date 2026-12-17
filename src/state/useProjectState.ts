import { useCallback, useEffect, useState } from 'react';
import { getSubjectsForSchoolForm } from '../data/curriculaNds';
import { deCatalog, type Catalog } from '../data/catalog';
import type { PlannerFilters, RemixDraftInput } from '../domain/plannerEngine';
import {
  createEmptyProject,
  parseProjectJson,
  serializeProject,
  type BookmarkEntry,
  type ExamIdeaProject,
} from '../domain/projectCodec';

export const STORAGE_KEY = 'pic.project.v1';
export const CORRUPT_BACKUP_KEY = 'pic.project.corrupt-backup.v1';
const MAX_HISTORY_STEPS = 40;

interface HistoryState {
  past: ExamIdeaProject[];
  present: ExamIdeaProject;
  future: ExamIdeaProject[];
  recoveredFromCorruptStorage: boolean;
  storageAvailable: boolean;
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

function readInitialState(catalog: Catalog): HistoryState {
  let storageAvailable = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        past: [],
        present: createEmptyProject(),
        future: [],
        recoveredFromCorruptStorage: false,
        storageAvailable: true,
        migratedDroppedLabels: [],
      };
    }

    const parsed = parseProjectJson(raw);
    if (parsed.ok) {
      return {
        past: [],
        present: {
          ...parsed.project,
          filters: normalizeFilters(parsed.project.filters, catalog),
        },
        future: [],
        recoveredFromCorruptStorage: false,
        storageAvailable: true,
        migratedDroppedLabels: parsed.migration?.droppedCompetencyLabels ?? [],
      };
    }

    try {
      window.localStorage.setItem(CORRUPT_BACKUP_KEY, raw);
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      storageAvailable = false;
    }

    return {
      past: [],
      present: createEmptyProject(),
      future: [],
      recoveredFromCorruptStorage: true,
      storageAvailable,
      migratedDroppedLabels: [],
    };
  } catch {
    return {
      past: [],
      present: createEmptyProject(),
      future: [],
      recoveredFromCorruptStorage: false,
      storageAvailable: false,
      migratedDroppedLabels: [],
    };
  }
}

export function useProjectState(catalog: Catalog = deCatalog) {
  const [state, setState] = useState<HistoryState>(() =>
    readInitialState(catalog),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, serializeProject(state.present));
    } catch {
      // Blocked storage must not break in-memory editing.
    }
  }, [state.present]);

  const commitChange = useCallback(
    (updater: (current: ExamIdeaProject) => ExamIdeaProject) => {
      setState((current) => {
        const nextProject = updater(current.present);
        if (nextProject === current.present) return current;
        return {
          ...current,
          past: [...current.past, current.present].slice(-MAX_HISTORY_STEPS),
          present: {
            ...nextProject,
            updatedAt: new Date().toISOString(),
          },
          future: [],
        };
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

  const toggleFormatBookmark = useCallback(
    (entry: Omit<BookmarkEntry, 'savedAt'>) => {
      commitChange((present) => {
        const exists = present.bookmarks.some(
          (b) => b.kind === 'format' && b.formatId === entry.formatId,
        );
        const bookmarks = exists
          ? present.bookmarks.filter(
              (b) => !(b.kind === 'format' && b.formatId === entry.formatId),
            )
          : [
              ...present.bookmarks,
              { ...entry, savedAt: new Date().toISOString() },
            ];
        return { ...present, bookmarks };
      });
    },
    [commitChange],
  );

  const addBookmark = useCallback(
    (entry: Omit<BookmarkEntry, 'savedAt'>) => {
      commitChange((present) => {
        const filtered = present.bookmarks.filter((b) => b.id !== entry.id);
        return {
          ...present,
          bookmarks: [
            ...filtered,
            { ...entry, savedAt: new Date().toISOString() },
          ],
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
        past: [...current.past, current.present].slice(-MAX_HISTORY_STEPS),
        present: {
          ...project,
          filters: normalizeFilters(project.filters, catalog),
          updatedAt: new Date().toISOString(),
        },
        future: [],
        recoveredFromCorruptStorage: false,
        migratedDroppedLabels: [],
      }));
    },
    [catalog],
  );

  const resetProject = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore blocked storage.
    }
    setState((current) => ({
      ...current,
      past: [],
      present: createEmptyProject(),
      future: [],
      recoveredFromCorruptStorage: false,
      migratedDroppedLabels: [],
    }));
  }, []);

  const undo = useCallback(() => {
    setState((current) => {
      const previous = current.past[current.past.length - 1];
      if (!previous) return current;
      return {
        ...current,
        past: current.past.slice(0, -1),
        present: previous,
        future: [current.present, ...current.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setState((current) => {
      const [next, ...remainingFuture] = current.future;
      if (!next) return current;
      return {
        ...current,
        past: [...current.past, current.present].slice(-MAX_HISTORY_STEPS),
        present: next,
        future: remainingFuture,
      };
    });
  }, []);

  return {
    project: state.present,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    recoveredFromCorruptStorage: state.recoveredFromCorruptStorage,
    storageAvailable: state.storageAvailable,
    migratedDroppedLabels: state.migratedDroppedLabels,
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
  };
}
