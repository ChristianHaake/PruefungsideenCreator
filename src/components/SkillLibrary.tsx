import { ClipboardCopy, Download } from 'lucide-react';
import { useCatalog } from '../data/catalogHooks';
import { useT } from '../i18n/context';
import type { StatusDescriptor } from '../i18n/ui';

interface SkillLibraryProps {
  onCopyText: (text: string, message: StatusDescriptor) => void;
  onDownloadFile: (filename: string, content: string) => void;
}

export function SkillLibrary({
  onCopyText,
  onDownloadFile,
}: SkillLibraryProps) {
  const t = useT();
  const catalog = useCatalog();
  return (
    <section className="skill-library" aria-labelledby="skill-library-heading">
      <h2 id="skill-library-heading">{t('skillLibraryTitle')}</h2>
      <p className="skill-library__intro">{t('skillLibraryIntro')}</p>
      <ol className="skill-steps">
        <li>
          <strong>{t('skillStep1Label')}</strong> {t('skillStep1Text')}
        </li>
        <li>
          <strong>{t('skillStep2Label')}</strong> {t('skillStep2Text')}
        </li>
        <li>
          <strong>{t('skillStep3Label')}</strong> {t('skillStep3Text')}
        </li>
      </ol>

      <div className="skill-list">
        {catalog.skills.map((skill) => (
          <article
            key={skill.id}
            className="skill-card"
            aria-labelledby={`skill-${skill.id}-title`}
          >
            <h3 id={`skill-${skill.id}-title`}>{skill.title}</h3>
            <p className="skill-card__purpose">{skill.purpose}</p>
            <p className="skill-card__file">
              {t('skillFileNameLabel')} <code>{skill.fileName}</code>
            </p>
            <div className="skill-card__actions">
              <button
                type="button"
                className="primary-btn"
                onClick={() =>
                  onCopyText(skill.content, {
                    key: 'skillCopyStatus',
                    vars: { title: skill.title },
                  })
                }
              >
                <ClipboardCopy size={17} aria-hidden="true" />
                <span>{t('skillCopyButton')}</span>
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => onDownloadFile(skill.fileName, skill.content)}
              >
                <Download size={17} aria-hidden="true" />
                <span>{t('skillDownloadButton')}</span>
              </button>
            </div>
            <details className="remix-box skill-preview">
              <summary>
                {t('skillPreviewSummary', { name: skill.fileName })}
              </summary>
              <pre
                className="skill-preview__content"
                tabIndex={0}
                aria-label={t('skillPreviewAria', { name: skill.fileName })}
              >
                {skill.content}
              </pre>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
