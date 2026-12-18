import { useCallback, useEffect, useRef, useState } from 'react';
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

function readInitialState(catalog: Catalog): HistoryState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        past: [],
        present: createEmptyProject(),
        future: [],
        recoveredFromCorruptStorage: false,
        storageAvailable: true,
        quarantineRaw: null,
        storageWriteFailed: false,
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
        quarantineRaw: null,
        storageWriteFailed: false,
        migratedDroppedLabels: parsed.migration?.droppedCompetencyLabels ?? [],
      };
    }

    // Beschaedigt: erst sichern, sonst bleibt der Rohwert die einzige Kopie
    // und darf von STORAGE_KEY nicht ueberschrieben werden.
    const quarantined = tryQuarantineCorruptRaw(raw);

    return {
      past: [],
      present: createEmptyProject(),
      future: [],
      recoveredFromCorruptStorage: true,
      storageAvailable: quarantined,
      quarantineRaw: quarantined ? null : raw,
      storageWriteFailed: false,
      migratedDroppedLabels: [],
    };
  } catch {
    return {
      past: [],
      present: createEmptyProject(),
      future: [],
      recoveredFromCorruptStorage: false,
      storageAvailable: false,
      quarantineRaw: null,
      storageWriteFailed: false,
      migratedDroppedLabels: [],
    };
  }
}

export function useProjectState(catalog: Catalog = deCatalog) {
  const [state, setState] = useState<HistoryState>(() =>
    readInitialState(catalog),
  );

  // Ein frisch uebernommener storage-Fremdstand darf nicht zurueckgeschrieben
  // werden: der Persist-Effekt ueberspringt genau den naechsten Schreibvorgang
  // und setzt das Flag zurueck.
  const skipPersistRef = useRef(false);

  useEffect(() => {
    if (skipPersistRef.current) {
      skipPersistRef.current = false;
      return;
    }
    // Solange ein beschaedigter Rohwert nicht gesichert ist, darf STORAGE_KEY
    // nicht beschrieben werden: der Rohwert waere sonst unwiederbringlich weg.
    if (state.quarantineRaw !== null) {
      if (tryQuarantineCorruptRaw(state.quarantineRaw)) {
        // Guard verhindert Schleifen: gesetzt wird nur beim Wechsel null -> Wert.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState((current) =>
          current.quarantineRaw === null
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
    try {
      window.localStorage.setItem(STORAGE_KEY, serializeProject(state.present));
      if (state.storageWriteFailed) {
        // Guard verhindert Schleifen: Flag-Wechsel nur bei tatsaechlichem
        // Unterschied. eslint-disable-next-line react-hooks/set-state-in-effect
        setState((current) =>
          current.storageWriteFailed
            ? { ...current, storageWriteFailed: false }
            : current,
        );
      }
    } catch {
      // Blocked storage must not break in-memory editing; die UI warnt
      // dauerhaft ueber storageWriteFailed.
      if (!state.storageWriteFailed) {
        setState((current) =>
          current.storageWriteFailed
            ? current
            : { ...current, storageWriteFailed: true },
        );
      }
    }
  }, [state.present, state.quarantineRaw, state.storageAvailable, state.storageWriteFailed]);
  // Projektzustand ueber offene Tabs synchronisieren: Ein zweiter Tab kann
  // denselben lokalen Speicher schreiben oder leeren. Der uebernommene Stand
  // beginnt mit leerem Verlauf, damit kein Undo dieses Tabs einen veralteten
  // eigenen Stand ueber den fremderen Stand zurueckschreibt.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      setState((current) => {
        // Die Quarantaene des schreibenden Tabs bleibt zustaendig.
        if (current.quarantineRaw !== null) return current;
        if (event.newValue === null) {
          // Ein anderer Tab hat zurueckgesetzt.
          skipPersistRef.current = true;
          return {
            ...current,
            past: [],
            present: createEmptyProject(),
            future: [],
            recoveredFromCorruptStorage: false,
            migratedDroppedLabels: [],
          };
        }
        const parsed = parseProjectJson(event.newValue);
        // Ein ungueltiger fremder Stand wird ignoriert.
        if (!parsed.ok) return current;
        skipPersistRef.current = true;
        return {
          ...current,
          past: [],
          present: {
            ...parsed.project,
            filters: normalizeFilters(parsed.project.filters, catalog),
          },
          future: [],
          recoveredFromCorruptStorage: false,
          migratedDroppedLabels: parsed.migration?.droppedCompetencyLabels ?? [],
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
        return { ...current, ...commitProject(current, nextProject) };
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
    // Der Persist-Effekt darf das Leerprojekt nicht sofort zurueckschreiben:
    // der Reset entfernt den Schluessel und hinterlaesst keinen Eintrag.
    skipPersistRef.current = true;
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
    setState((current) => ({ ...current, ...undoProject(current) }));
  }, []);

  const redo = useCallback(() => {
    setState((current) => ({ ...current, ...redoProject(current) }));
  }, []);

  return {
    project: state.present,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    recoveredFromCorruptStorage: state.recoveredFromCorruptStorage,
    storageAvailable: state.storageAvailable,
    storageWriteFailed: state.storageWriteFailed,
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
