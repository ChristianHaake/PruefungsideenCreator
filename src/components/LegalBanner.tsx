import { useEffect, useRef } from 'react';
import { Scale } from 'lucide-react';
import type { SchoolFormId, SubjectId } from '../data/curriculaNds';
import type { GlossaryEntry } from '../data/remixAndGlossary';
import { useCatalog } from '../data/catalogHooks';
import { useT } from '../i18n/context';
import { GlossaryText } from './GlossaryText';

interface LegalBannerProps {
  schoolForm: SchoolFormId;
  subject: SubjectId;
  grade: number;
  onSelectGlossaryTerm: (entry: GlossaryEntry, trigger: HTMLElement) => void;
  /** Im Druckbild ist der Block aufgeklappt. */
  forceOpen?: boolean;
}

/**
 * Erlassrahmen als aufklappbarer Block. Er steht in Schritt 1 und gibt die
 * Kurzfassung im Summary preis; der vollstaendige Text folgt aufklappbar.
 */
export function LegalBanner({
  schoolForm,
  subject,
  grade,
  onSelectGlossaryTerm,
  forceOpen = false,
}: LegalBannerProps) {
  const t = useT();
  const catalog = useCatalog();
  const guidance = catalog.legal(schoolForm, subject);
  const sfName = catalog.schoolForms[schoolForm].name;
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
    <details ref={detailsRef} className="legal-banner">
      <summary className="legal-banner__summary-row">
        <span className="legal-banner__head">
          <Scale size={18} aria-hidden="true" />
          <span className="legal-banner__title">
            {t(schoolForm === 'allgemein' ? 'legalFrame' : 'legalDecreeFrame')}:{' '}
            {sfName}, {t('gradeShort', { n: grade })}
          </span>
        </span>
        <span className="legal-badge">{guidance.badge}</span>
      </summary>
      <div className="legal-banner__body">
        <p className="legal-banner__summary">
          <GlossaryText
            text={guidance.summary}
            onSelectTerm={onSelectGlossaryTerm}
          />
        </p>
        <p className="legal-banner__details">
          <GlossaryText
            text={guidance.details}
            onSelectTerm={onSelectGlossaryTerm}
          />
        </p>
        <p className="legal-banner__note">
          <GlossaryText
            text={guidance.generalNote}
            onSelectTerm={onSelectGlossaryTerm}
          />
        </p>
      </div>
    </details>
  );
}
