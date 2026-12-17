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
}

export function LegalBanner({
  schoolForm,
  subject,
  grade,
  onSelectGlossaryTerm,
}: LegalBannerProps) {
  const t = useT();
  const catalog = useCatalog();
  const guidance = catalog.legal(schoolForm, subject);
  const sfName = catalog.schoolForms[schoolForm].name;

  return (
    <section className="legal-banner" aria-labelledby="legal-banner-heading">
      <div className="legal-banner__head">
        <Scale size={18} aria-hidden="true" />
        <h2 id="legal-banner-heading">
          {t(schoolForm === 'allgemein' ? 'legalFrame' : 'legalDecreeFrame')}:{' '}
          {sfName}, {t('gradeShort', { n: grade })}
        </h2>
      </div>
      <p className="legal-banner__badge-row">
        <span className="legal-badge">{guidance.badge}</span>
      </p>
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
    </section>
  );
}
