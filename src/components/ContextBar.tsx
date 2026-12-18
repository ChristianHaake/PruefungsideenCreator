import type { ReactNode } from 'react';

interface ContextBarProps {
  /** Programmatischer Name der Kontextleiste. */
  label: string;
  /** Kontextzeile (Schulform, Fach, Jahrgang, Thema). */
  context: string;
  /** Trefferzahl, z. B. "20 von 33 passend". */
  hitCount: string;
  /** Beschriftung des Kontextlabels. */
  contextLabel: string;
  children: ReactNode;
}

/**
 * Mitlaufende Kontextleiste der Arbeitsflaeche. Sie ersetzt die Aktionsleiste
 * am Seitenende und bleibt an jedem Scrollstand sichtbar.
 */
export function ContextBar({
  label,
  context,
  hitCount,
  contextLabel,
  children,
}: ContextBarProps) {
  return (
    <section className="context-bar" aria-label={label}>
      <div className="context-bar__inner">
        <p className="context-bar__context">
          <span className="context-bar__label">{contextLabel}</span>
          <span className="context-bar__value">{context}</span>
        </p>
        <p className="context-bar__hits">{hitCount}</p>
        <div className="context-bar__actions">{children}</div>
      </div>
    </section>
  );
}
