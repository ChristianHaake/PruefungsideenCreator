import { useCallback, useMemo, useState } from 'react';
import {
  applyTheme,
  persistTheme,
  resolveInitialTheme,
  type ThemeMode,
} from './theme';

interface UseThemeResult {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
}

/**
 * Darstellungszustand der App.
 * Beim Start wird nichts geschrieben: ohne manuelle Wahl folgt die App
 * weiterhin der Systemvorgabe, auch wenn sie sich spaeter aendert.
 */
export function useTheme(): UseThemeResult {
  const [mode, setModeState] = useState<ThemeMode>(resolveInitialTheme);

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    applyTheme(next);
    persistTheme(next);
  }, []);

  return useMemo(() => ({ mode, setMode }), [mode, setMode]);
}
