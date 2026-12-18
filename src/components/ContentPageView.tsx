import { useEffect, type RefObject } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft } from 'lucide-react';
import type { ContentPageMeta } from '../content/pages';
import { useT } from '../i18n/context';
import type { StatusDescriptor } from '../i18n/ui';
import { SkillLibrary } from './SkillLibrary';

interface ContentPageViewProps {
  page: ContentPageMeta;
  markdown: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onNavigateHome: () => void;
  onCopyText: (text: string, message: StatusDescriptor) => void;
  onDownloadFile: (filename: string, content: string) => void;
}

export function ContentPageView({
  page,
  markdown,
  headingRef,
  onNavigateHome,
  onCopyText,
  onDownloadFile,
}: ContentPageViewProps) {
  const t = useT();

  useEffect(() => {
    // Die Seite traegt den Fokus auf ihrer Ueberschrift, sobald sie
    // montiert ist; das deckt auch den nachgeladenen Lazy-Chunk ab.
    headingRef.current?.focus();
  }, [headingRef, page.slug]);

  return (
    <div className="content-shell">
      <a
        href="/"
        className="back-link"
        onClick={(event) => {
          if (
            event.button === 0 &&
            !event.metaKey &&
            !event.ctrlKey &&
            !event.shiftKey &&
            !event.altKey
          ) {
            event.preventDefault();
            onNavigateHome();
          }
        }}
      >
        <ArrowLeft size={18} aria-hidden="true" />
        <span>{t('backHome')}</span>
      </a>

      <article className="markdown-page">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => (
              <h1 ref={headingRef} tabIndex={-1}>
                {children}
              </h1>
            ),
            a: ({ href, children }) => {
              const isExternal =
                typeof href === 'string' && /^https?:\/\//i.test(href);
              return (
                <a
                  href={href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                >
                  {children}
                </a>
              );
            },
          }}
        >
          {markdown}
        </ReactMarkdown>
      </article>
      {page.slug === 'hilfe' && (
        <SkillLibrary
          onCopyText={onCopyText}
          onDownloadFile={onDownloadFile}
        />
      )}
    </div>
  );
}
