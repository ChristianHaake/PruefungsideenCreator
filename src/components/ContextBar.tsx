import { useEffect, useRef, type ReactNode } from 'react';

interface ContextBarProps {
  /** Programmatischer Name der Kontextleiste. */
  label: string;
  /** Kontextzeile (Schulform, Fach, Jahrgang, Thema). */
  context: string;
  /** Trefferzahl, z. B. "20 von 37 passend". */
  hitCount: string;
  /** Beschriftung des Kontextlabels. */
  contextLabel: string;
  children: ReactNode;
}

/**
 * Mitlaufende Kontextleiste der Arbeitsflaeche. Sie bleibt an jedem
 * Scrollstand im DOM und bedienbar; beim Runterscrollen blendet sie aus,
 * beim Hochscrollen und bei Fokus erscheint sie wieder. Die Ausblendung ist
 * rein visuell (transform), die Schaltflaechen bleiben erreichbar.
 */
export function ContextBar({
  label,
  context,
  hitCount,
  contextLabel,
  children,
}: ContextBarProps) {
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const bar = barRef.current;
      if (!bar) return;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const y = Math.max(0, Math.min(window.scrollY, maxScroll));
      if (y === lastY) return;
      bar.classList.toggle('is-hidden', y > lastY && y > bar.offsetHeight);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section ref={barRef} className="context-bar" aria-label={label}>
      <div className="context-bar__inner">
        <p className="context-bar__context">
          <span className="context-bar__label">{contextLabel}</span>
          <span className="context-bar__value" title={context}>{context}</span>
        </p>
        <p className="context-bar__hits">{hitCount}</p>
        <div className="context-bar__actions">{children}</div>
      </div>
    </section>
  );
}
