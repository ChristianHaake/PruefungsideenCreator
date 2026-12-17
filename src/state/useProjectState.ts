import { useCallback, useEffect, useState } from 'react';
import {
  getCompetenciesForSelection,
  getSubjectsForSchoolForm,
  SCHOOL_FORMS,
} from '../data/curriculaNds';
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
}

function normalizeFilters(filters: PlannerFilters): PlannerFilters {
  const sf = SCHOOL_FORMS[filters.schoolForm];
  const [minG, maxG] = sf.gradeRange;
  const clampedGrade = Math.min(maxG, Math.max(minG, filters.grade));
  const validSubjects = getSubjectsForSchoolForm(filters.schoolForm, clampedGrade);
  const nextSubject = validSubjects.some((s) => s.id === filters.subject)
    ? filters.subject
    : (validSubjects[0]?.id ?? 'de');

  const { competencies } = getCompetenciesForSelection(
    filters.schoolForm,
    nextSubject,
    clampedGrade,
  );
  const validLabels = new Set(competencies.map((c) => c.label));
  const filteredCompetencies = filters.selectedCompetencies.filter((label) =>
    validLabels.has(label),
  );

  return {
    ...filters,
    grade: clampedGrade,
    subject: nextSubject,
    selectedCompetencies: filteredCompetencies,
  };
}

function readInitialState(): HistoryState {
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
      };
    }

    const parsed = parseProjectJson(raw);
    if (parsed.ok) {
      return {
        past: [],
        present: {
          ...parsed.project,
          filters: normalizeFilters(parsed.project.filters),
        },
        future: [],
        recoveredFromCorruptStorage: false,
        storageAvailable: true,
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
    };
  } catch {
    return {
      past: [],
      present: createEmptyProject(),
      future: [],
      recoveredFromCorruptStorage: false,
      storageAvailable: false,
    };
  }
}

export function useProjectState() {
  const [state, setState] = useState<HistoryState>(readInitialState);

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
        filters: normalizeFilters({ ...present.filters, ...patch }),
      }));
    },
    [commitChange],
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
      patch: Partial<Pick<BookmarkEntry, 'context' | 'updatedAt' | 'text' | 'title'>>,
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

  const replaceProject = useCallback((project: ExamIdeaProject) => {
    setState((current) => ({
      ...current,
      past: [...current.past, current.present].slice(-MAX_HISTORY_STEPS),
      present: {
        ...project,
        filters: normalizeFilters(project.filters),
        updatedAt: new Date().toISOString(),
      },
      future: [],
      recoveredFromCorruptStorage: false,
    }));
  }, []);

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
