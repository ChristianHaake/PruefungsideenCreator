import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../state/theme';

interface AppearanceSwitchProps {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
  /** Lokalisierter Gruppenname inklusive aktivem Modus, z. B. „Darstellung: Dunkel“. */
  groupLabel: string;
  lightLabel: string;
  darkLabel: string;
}

/**
 * Darstellungsumschalter im Burgermenue (Hell/Dunkel).
 * Zwei Schaltflaechen mit `aria-pressed`; die Gruppe traegt den Namen mit
 * dem aktiven Modus. Ein Klick schliesst das Menue nicht, damit ein Wechsel
 * in beide Richtungen ohne erneutes Oeffnen moeglich ist.
 */
export function AppearanceSwitch({
  mode,
  onChange,
  groupLabel,
  lightLabel,
  darkLabel,
}: AppearanceSwitchProps) {
  return (
    <div className="appearance-switch" role="group" aria-label={groupLabel}>
      <button
        type="button"
        aria-pressed={mode === 'light'}
        onClick={() => onChange('light')}
      >
        <Sun size={16} aria-hidden="true" />
        <span>{lightLabel}</span>
      </button>
      <button
        type="button"
        aria-pressed={mode === 'dark'}
        onClick={() => onChange('dark')}
      >
        <Moon size={16} aria-hidden="true" />
        <span>{darkLabel}</span>
      </button>
    </div>
  );
}
