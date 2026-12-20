import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { deCatalog } from '../data/catalog';
import {
  getSubjectsForSchoolForm,
  type SchoolFormId,
  type SubjectId,
} from '../data/curriculaNds';
import {
  createEmptyProject,
  parseProjectJson,
  serializeProject,
} from '../domain/projectCodec';
import {
  CORRUPT_BACKUP_KEY,
  CORRUPT_BACKUP_PREV_KEY,
  STORAGE_KEY,
  useProjectState,
} from './useProjectState';

/**
 * TestStorage in src/test/setup.ts ersetzt window.localStorage durch eine
 * Map-basierte Implementierung. Diese Helfer kapern gezielt einzelne
 * Schluessel, um Quota-Fehler zu simulieren, und lassen alle anderen
 * Schluessel unveraendert durch.
 */
function sabotageSetItem(failingKey: string) {
  const original = window.localStorage.setItem.bind(window.localStorage);
  const spy = vi
    .spyOn(window.localStorage, 'setItem')
    .mockImplementation((key: string, value: string) => {
      if (key === failingKey) {
        throw new DOMException('QuotaExceededError', 'QuotaExceededError');
      }
      original(key, value);
    });
  return spy;
}

function gradeRangeOfProject(project: { filters: { schoolForm: string; grade: number } }) {
  const schoolForm =
    deCatalog.schoolForms[project.filters.schoolForm as SchoolFormId];
  return schoolForm.gradeRange as readonly [number, number];
}

describe('useProjectState Persistenz', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('persistiert Aenderungen unter ' + STORAGE_KEY, () => {
    const { result } = renderHook(() => useProjectState());

    act(() => {
      result.current.updateFilters({ grade: 9 });
    });

    const raw = window.localStorage.getItem(STORAGE_KEY);
    expect(raw).not.toBeNull();
    const parsed = JSON.parse(raw as string) as {
      schemaVersion: number;
      filters: { grade: number };
    };
    expect(parsed.schemaVersion).toBe(2);
    expect(parsed.filters.grade).toBe(9);
  });

  it('bewahrt importierte Einträge bei identischer neuer ID', () => {
    const { result } = renderHook(() => useProjectState());
    const entry = {
      id: 'format-rede', kind: 'ai-import', title: 'Titel', text: 'Original',
      context: '', locale: 'de', contextLocale: 'de',
    } as const;
    act(() => {
      result.current.addBookmark(entry);
      result.current.addBookmark({ ...entry, text: 'Neu' });
    });
    const parsed = parseProjectJson(serializeProject(result.current.project));
    expect(parsed.ok && parsed.project.bookmarks.map((item) => item.text)).toEqual(['Original', 'Neu']);
  });

  it('behält eine ungesicherte Kopie auch beim Zurücksetzen', () => {
    window.localStorage.setItem(STORAGE_KEY, 'defekt');
    sabotageSetItem(CORRUPT_BACKUP_KEY);
    const { result } = renderHook(() => useProjectState());
    act(() => result.current.resetProject());
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('defekt');
  });

  it('meldet einen fehlgeschlagenen Reset und behält die Datei', () => {
    const { result } = renderHook(() => useProjectState());
    act(() => result.current.updateFilters({ topic: 'Erhalten' }));
    vi.spyOn(window.localStorage, 'removeItem').mockImplementationOnce(() => {
      throw new DOMException('SecurityError');
    });
    act(() => result.current.resetProject());
    expect(result.current.storageWriteFailed).toBe(true);
    expect(window.localStorage.getItem(STORAGE_KEY)).toContain('Erhalten');
  });

  it('speichert eine lokale Änderung im selben Durchlauf wie einen Fremdstand', () => {
    const { result } = renderHook(() => useProjectState());
    act(() => {
      window.dispatchEvent(new StorageEvent('storage', {
        key: STORAGE_KEY, newValue: serializeProject(createEmptyProject()),
      }));
      result.current.updateFilters({ topic: 'Lokal' });
    });
    expect(window.localStorage.getItem(STORAGE_KEY)).toContain('Lokal');
  });

  it('quarantänisiert einen beschaedigten Speicherstand und startet leer', () => {
    const corrupt = '{ kein gueltiges Projekt-JSON';
    window.localStorage.setItem(STORAGE_KEY, corrupt);

    const { result } = renderHook(() => useProjectState());

    expect(window.localStorage.getItem(CORRUPT_BACKUP_KEY)).toBe(corrupt);
    // Nach erfolgreicher Quarantaene schreibt der Persist-Effekt das
    // Leerprojekt; entscheidend ist, dass der Rohwert nicht mehr in
    // STORAGE_KEY liegt.
    const persisted = window.localStorage.getItem(STORAGE_KEY);
    expect(persisted).not.toBe(corrupt);
    if (persisted !== null) {
      const parsed = JSON.parse(persisted) as { bookmarks: unknown[] };
      expect(parsed.bookmarks).toEqual([]);
    }
    expect(result.current.recoveredFromCorruptStorage).toBe(true);
    expect(result.current.project.bookmarks).toEqual([]);
  });

  it('ueberschreibt den Rohwert nicht, wenn das Backup an der Quota scheitert', () => {
    const corrupt = '{ defektes JSON mit dem einzigen Datenrest';
    window.localStorage.setItem(STORAGE_KEY, corrupt);
    sabotageSetItem(CORRUPT_BACKUP_KEY);

    const { result } = renderHook(() => useProjectState());

    // Der Rohwert bleibt unangetastet: kein Leerprojekt-Overwrite.
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe(corrupt);
    expect(result.current.recoveredFromCorruptStorage).toBe(true);

    // Auch nachfolgende Aenderungen duerfen den Rohwert nicht zerstoeren,
    // solange das Backup nicht gelungen ist.
    act(() => {
      result.current.updateFilters({ grade: 7 });
    });
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe(corrupt);
  });

  it('ueberschreibt den gespeicherten Stand nicht, wenn das Lesen scheitert', () => {
    const stored = serializeProject(createEmptyProject('2026-12-17T10:00:00.000Z'));
    window.localStorage.setItem(STORAGE_KEY, stored);
    vi.spyOn(window.localStorage, 'getItem').mockImplementationOnce(() => {
      throw new DOMException('SecurityError', 'SecurityError');
    });

    const { result } = renderHook(() => useProjectState());
    act(() => {
      result.current.updateFilters({ grade: 9 });
    });

    expect(result.current.storageAvailable).toBe(false);
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe(stored);
  });

  it('ueberschreibt das vorherige Backup nicht, wenn removeItem erst spaeter gelingt', () => {
    window.localStorage.setItem(CORRUPT_BACKUP_PREV_KEY, 'snap-1');
    const corrupt = '{ doppeltes Speicherversagen';
    window.localStorage.setItem(STORAGE_KEY, corrupt);
    const originalRemove = window.localStorage.removeItem.bind(window.localStorage);
    const spy = vi
      .spyOn(window.localStorage, 'removeItem')
      .mockImplementationOnce(() => {
        throw new DOMException('QuotaExceededError', 'QuotaExceededError');
      });

    const { result } = renderHook(() => useProjectState());

    // Backup gelang, aber der erste Remove-Versuch scheitert; der Retry
    // darf PREV nicht mit dem Rohwert ueberschreiben.
    expect(window.localStorage.getItem(CORRUPT_BACKUP_KEY)).toBe(corrupt);
    act(() => {
      spy.mockRestore();
      void originalRemove;
      result.current.updateFilters({ grade: 8 });
    });
    expect(window.localStorage.getItem(CORRUPT_BACKUP_PREV_KEY)).toBe('snap-1');
  });

  it('rotiert das vorherige Korruptions-Backup in einen zweiten Slot', () => {
    window.localStorage.setItem(CORRUPT_BACKUP_KEY, 'aelteres-backup');
    const corrupt = '{ zweites defektes JSON';
    window.localStorage.setItem(STORAGE_KEY, corrupt);

    renderHook(() => useProjectState());

    expect(window.localStorage.getItem(CORRUPT_BACKUP_KEY)).toBe(corrupt);
    expect(window.localStorage.getItem(CORRUPT_BACKUP_PREV_KEY)).toBe(
      'aelteres-backup',
    );
  });

  it('meldet gescheiterte Persistenz-Schreibvorgaenge als storageWriteFailed', () => {
    const { result } = renderHook(() => useProjectState());

    sabotageSetItem(STORAGE_KEY);
    act(() => {
      result.current.updateFilters({ grade: 8 });
    });

    expect(result.current.storageWriteFailed).toBe(true);
  });

  it('schützt ungesicherte Änderungen vor dem Leeren in einem anderen Tab', () => {
    const { result } = renderHook(() => useProjectState());
    sabotageSetItem(STORAGE_KEY);
    act(() => result.current.updateFilters({ topic: 'Noch nicht gesichert' }));
    act(() => window.dispatchEvent(new StorageEvent('storage', { key: null })));
    expect(result.current.project.filters.topic).toBe('Noch nicht gesichert');
    expect(result.current.storageWriteFailed).toBe(true);
    expect(result.current.canUndo).toBe(true);
  });

  it('setzt storageWriteFailed zurueck, sobald ein Schreiben wieder gelingt', () => {
    const { result } = renderHook(() => useProjectState());

    sabotageSetItem(STORAGE_KEY);
    act(() => {
      result.current.updateFilters({ grade: 8 });
    });
    expect(result.current.storageWriteFailed).toBe(true);

    act(() => {
      vi.restoreAllMocks();
      result.current.updateFilters({ grade: 9 });
    });
    expect(result.current.storageWriteFailed).toBe(false);
    const parsed = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) as string,
    ) as { filters: { grade: number } };
    expect(parsed.filters.grade).toBe(9);
  });

  it('hinterlaesst nach dem Reset keinen Eintrag und schreibt wieder danach', () => {
    const { result } = renderHook(() => useProjectState());
    act(() => {
      result.current.updateFilters({ grade: 9 });
    });
    expect(window.localStorage.getItem(STORAGE_KEY)).not.toBeNull();

    act(() => {
      result.current.resetProject();
    });
    // Der Persist-Effekt durfte das Leerprojekt nicht zurueckschreiben.
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();

    act(() => {
      result.current.updateFilters({ grade: 8 });
    });
    const raw = window.localStorage.getItem(STORAGE_KEY);
    expect(raw).not.toBeNull();
    const parsed = JSON.parse(raw as string) as {
      filters: { grade: number };
    };
    expect(parsed.filters.grade).toBe(8);
  });
});

describe('useProjectState Verlauf und Normalisierung', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('begrenzt den Undo-Verlauf auf 40 Schritte', () => {
    const { result } = renderHook(() => useProjectState());

    act(() => {
      for (let grade = 5; grade < 50; grade += 1) {
        result.current.updateFilters({ grade: grade % 13 });
      }
    });
    expect(result.current.canUndo).toBe(true);

    act(() => {
      for (let i = 0; i < 40; i += 1) {
        result.current.undo();
      }
    });
    expect(result.current.canUndo).toBe(false);
  });

  it('zwingt Noten in die Jahrgangsspanne der Schulform und Faecher in gueltige Auswahl', () => {
    const { result } = renderHook(() => useProjectState());

    act(() => {
      // Bewusst invalider Fach-Id (Typpruefung absichtlich umgangen): der
      // Normalizer muss auf ein gueltiges Fach zurueckfallen.
      result.current.updateFilters({
        grade: 99,
        subject: 'existiert-nicht' as SubjectId,
      });
    });

    const [minG, maxG] = gradeRangeOfProject(result.current.project);
    expect(result.current.project.filters.grade).toBeGreaterThanOrEqual(minG);
    expect(result.current.project.filters.grade).toBeLessThanOrEqual(maxG);
    const validSubjects = getSubjectsForSchoolForm(
      result.current.project.filters.schoolForm,
      result.current.project.filters.grade,
    );
    expect(
      validSubjects.some((s) => s.id === result.current.project.filters.subject),
    ).toBe(true);
  });

  it('unterstuetzt Undo und Redo ueberschriebener Aenderungen', () => {
    const { result } = renderHook(() => useProjectState());
    const [minG, maxG] = deCatalog.schoolForms[
      result.current.project.filters.schoolForm
    ].gradeRange as readonly [number, number];
    const g1 = Math.min(minG + 1, maxG);
    const g2 = Math.min(minG + 2, maxG);

    act(() => {
      result.current.updateFilters({ grade: g1 });
    });
    act(() => {
      result.current.updateFilters({ grade: g2 });
    });
    expect(result.current.project.filters.grade).toBe(g2);

    act(() => {
      result.current.undo();
    });
    expect(result.current.project.filters.grade).toBe(g1);
    expect(result.current.canRedo).toBe(true);

    act(() => {
      result.current.redo();
    });
    expect(result.current.project.filters.grade).toBe(g2);
    expect(result.current.canRedo).toBe(false);
  });
});

describe('useProjectState Tab-Synchronisierung', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('uebernimmt einen gueltigen Fremdstand aus einem storage-Ereignis', () => {
    const { result } = renderHook(() => useProjectState());

    const foreign = createEmptyProject();
    foreign.filters.grade = 9;
    foreign.filters.topic = 'Aus dem anderen Tab';
    const raw = serializeProject(foreign);

    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', { key: STORAGE_KEY, newValue: raw }),
      );
    });

    expect(result.current.project.filters.topic).toBe('Aus dem anderen Tab');
    // Der Verlauf beginnt neu: ein Undo dieses Tabs darf keinen veralteten
    // eigenen Stand ueber den neueren Fremdstand schreiben.
    expect(result.current.canUndo).toBe(false);
    expect(result.current.canRedo).toBe(false);
  });

  it('uebernimmt den Fremdstand, ohne ihn zurueckzuschreiben', () => {
    const { result } = renderHook(() => useProjectState());
    act(() => {
      result.current.updateFilters({ grade: 9 });
    });
    // Der eigene letzte Schreibstand bleibt im Speicher; das synthetische
    // Ereignis schreibt selbst nichts.
    const ownRaw = window.localStorage.getItem(STORAGE_KEY);

    const foreign = createEmptyProject();
    foreign.filters.topic = 'Fremdstand';
    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: STORAGE_KEY,
          newValue: serializeProject(foreign),
        }),
      );
    });

    expect(result.current.project.filters.topic).toBe('Fremdstand');
    // Der Persist-Effekt ueberspringt den Schreibvorgang: der Speicher
    // behaelt den Stand vor der Uebernahme.
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe(ownRaw);
    expect(window.localStorage.getItem(STORAGE_KEY)).not.toBe(
      serializeProject(result.current.project),
    );
  });

  it('setzt auf das Leerprojekt, wenn ein anderer Tab den Schluessel loescht', () => {
    const { result } = renderHook(() => useProjectState());
    act(() => {
      result.current.updateFilters({ grade: 9 });
    });
    const ownRaw = window.localStorage.getItem(STORAGE_KEY);

    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', { key: STORAGE_KEY, newValue: null }),
      );
    });

    expect(result.current.project.bookmarks).toEqual([]);
    expect(result.current.canUndo).toBe(false);
    // Der Effekt ueberspringt den Schreibvorgang: der Speicher behaelt den
    // Stand vor der Uebernahme, statt das Leerprojekt sofort neu zu schreiben.
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe(ownRaw);
  });

  it('ignoriert ein ungueltiges Fremd-Ereignis und behaelt den eigenen Stand', () => {
    const { result } = renderHook(() => useProjectState());
    act(() => {
      result.current.updateFilters({ grade: 9 });
    });

    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: STORAGE_KEY,
          newValue: '{ kein Projekt-JSON',
        }),
      );
    });

    expect(result.current.project.filters.grade).toBe(9);
    expect(result.current.canUndo).toBe(true);
  });
});

