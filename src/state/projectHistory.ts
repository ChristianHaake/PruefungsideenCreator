import type { ExamIdeaProject } from '../domain/projectCodec';

/** Tiefe des Undo-Verlaufs; aeltere Eintraege fallen hinten heraus. */
export const MAX_HISTORY_STEPS = 40;

/**
 * Reiner Undo/Redo-Verlauf des Projekts (ohne Persistenz- und
 * Quarantaene-Zustand, die im Hook bleiben).
 */
export interface ProjectHistory {
  past: ExamIdeaProject[];
  present: ExamIdeaProject;
  future: ExamIdeaProject[];
}

/** Neue Gegenwart committen: Zukunft verwerfen, Vergangenheit begrenzen. */
export function commitProject(
  history: ProjectHistory,
  nextProject: ExamIdeaProject,
): ProjectHistory {
  return {
    past: [...history.past, history.present].slice(-MAX_HISTORY_STEPS),
    present: { ...nextProject, updatedAt: new Date().toISOString() },
    future: [],
  };
}

/** Einen Schritt zurueck; ohne Vergangenheit unverändert. */
export function undoProject(history: ProjectHistory): ProjectHistory {
  const previous = history.past[history.past.length - 1];
  if (!previous) return history;
  return {
    past: history.past.slice(0, -1),
    present: previous,
    future: [history.present, ...history.future],
  };
}

/** Einen Schritt vor; ohne Zukunft unverändert. */
export function redoProject(history: ProjectHistory): ProjectHistory {
  const [next, ...remainingFuture] = history.future;
  if (!next) return history;
  return {
    past: [...history.past, history.present].slice(-MAX_HISTORY_STEPS),
    present: next,
    future: remainingFuture,
  };
}
