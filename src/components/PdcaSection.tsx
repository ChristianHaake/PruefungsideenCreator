import { useEffect, useRef } from 'react';
import { useCatalog } from '../data/catalogHooks';
import { useT } from '../i18n/context';

/**
 * Schulentwicklung (PDCA) als aufklappbarer Info-Block in Schritt 4.
 * Der Inhalt wird nur bei Bedarf angezeigt und nicht in den Arbeitsfluss
 * eingestreut.
 */
export function PdcaSection({ forceOpen = false }: { forceOpen?: boolean }) {
  const t = useT();
  const catalog = useCatalog();
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = detailsRef.current;
    if (!forceOpen || !details || details.open) return;
    details.open = true;
    return () => {
      details.open = false;
    };
  }, [forceOpen]);

  return (
    <details ref={detailsRef} className="pdca-disclosure">
      <summary>{t('pdcaHeading')}</summary>
      <div className="pdca-disclosure__body">
        <p className="field-hint">{t('pdcaIntro')}</p>
        <ol className="pdca-grid">
          {catalog.pdcaSteps.map((step) => (
            <li key={step.phase} className="pdca-card">
              <strong>{step.phase}</strong>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </details>
  );
}
