import type { RefObject } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  ArrowLeft,
  Bug,
  Coffee,
  ExternalLink,
  Globe,
  Lightbulb,
  Mail,
} from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import type { ContentPageMeta } from '../content/pages';
import { SkillLibrary } from './SkillLibrary';

interface ContentPageViewProps {
  page: ContentPageMeta;
  markdown: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onNavigateHome: () => void;
  onCopyText: (text: string, message: string) => void;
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
        <span>Zurück zum Arbeitsbereich</span>
      </a>

      {page.slug === 'unterstuetzung' ? (
        <SupportPageArticle headingRef={headingRef} />
      ) : page.slug === 'kontakt' ? (
        <ContactPageArticle headingRef={headingRef} />
      ) : (
        <>
          <article className="markdown-page">
            <MarkdownContent markdown={markdown} headingRef={headingRef} />
          </article>
          {page.slug === 'hilfe' && (
            <SkillLibrary
              onCopyText={onCopyText}
              onDownloadFile={onDownloadFile}
            />
          )}
        </>
      )}
    </div>
  );
}

function MarkdownContent({
  markdown,
  headingRef,
}: {
  markdown: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
}) {
  return (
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
  );
}

function SupportPageArticle({
  headingRef,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>;
}) {
  return (
    <article className="markdown-page">
      <div className="support-hero">
        <h1 ref={headingRef} tabIndex={-1}>
          Unterstützen
        </h1>
        <h2>Wenn dir {APP_CONFIG.appName} hilft, spendier mir einen Kaffee</h2>
        <a
          className="coffee-cta"
          href={APP_CONFIG.coffeeUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Coffee size={20} aria-hidden="true" />
          <span>Kaffee spendieren</span>
          <ExternalLink size={16} aria-hidden="true" />
        </a>
        <p className="support-external-note">
          Der Link öffnet Buy Me a Coffee in einem neuen Tab. Erst beim Anklicken
          wird eine Verbindung zum Anbieter hergestellt. Es wird kein
          Spenden-Widget geladen.
        </p>
        <p>
          <code>{APP_CONFIG.appName}</code> bleibt kostenlos, werbefrei und ohne
          Benutzerkonto nutzbar. Freiwillige Beiträge unterstützen den Betrieb
          der Infrastruktur sowie die laufende Pflege, Barrierefreiheits- und
          Browserprüfung der haak3-Bildungsapps. Ein Beitrag schaltet keine
          zusätzlichen Funktionen frei.
        </p>
      </div>

      <section aria-labelledby="support-other-heading">
        <h2 id="support-other-heading">Auch ohne Geld helfen</h2>
        <p>
          Mit einem Fehlerbericht oder einer Idee aus der Unterrichtspraxis
          hilfst du ebenso bei der Weiterentwicklung. Die Formulare öffnen extern
          bei Atlassian — bitte sende keine personenbezogenen Daten oder
          vertraulichen Projektdateien mit.
        </p>
        <div className="pill-grid">
          <a
            className="pill-link"
            href={APP_CONFIG.feedbackForms.bugReport}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Bug size={18} aria-hidden="true" />
            <span>Fehler melden</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
          <a
            className="pill-link"
            href={APP_CONFIG.feedbackForms.featureRequest}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Lightbulb size={18} aria-hidden="true" />
            <span>Funktion vorschlagen</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
        <p>
          Für andere Fragen:{' '}
          <a href={`mailto:${APP_CONFIG.contactEmail}`}>
            {APP_CONFIG.contactEmail}
          </a>
        </p>
      </section>
    </article>
  );
}

function ContactPageArticle({
  headingRef,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>;
}) {
  return (
    <article className="markdown-page">
      <h1 ref={headingRef} tabIndex={-1}>
        Kontakt
      </h1>
      <p>
        <code>{APP_CONFIG.appName}</code> ist ein kostenloses Bildungsprojekt
        von <strong>haak3</strong>. Für Rückfragen, Fehlermeldungen oder
        Funktionsideen erreichst du Christian Haake über die folgenden Kanäle.
      </p>

      <h2>Allgemeine Anfragen und Datenschutz</h2>
      <div className="pill-grid">
        <a className="pill-link" href={`mailto:${APP_CONFIG.contactEmail}`}>
          <Mail size={18} aria-hidden="true" />
          <span>{APP_CONFIG.contactEmail}</span>
        </a>
      </div>
      <p>
        Da alle Inhalte lokal in deinem Browser verarbeitet werden, füge E-Mails
        bitte keine personenbezogenen Schülerdaten oder vertraulichen
        Prüfungsunterlagen bei.
      </p>

      <h2>Feedback zur Anwendung</h2>
      <p>
        Für Fehlermeldungen nenne nach Möglichkeit Browser, Gerät und die
        Schritte zur Reproduktion:
      </p>
      <div className="pill-grid">
        <a
          className="pill-link"
          href={APP_CONFIG.feedbackForms.bugReport}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Bug size={18} aria-hidden="true" />
          <span>Fehler melden</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
        <a
          className="pill-link"
          href={APP_CONFIG.feedbackForms.featureRequest}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Lightbulb size={18} aria-hidden="true" />
          <span>Funktion vorschlagen</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>

      <h2>Creator-Profile</h2>
      <p>
        Externe Profile öffnen in einem neuen Tab; es werden keine
        Social-Media-Embeds geladen:
      </p>
      <div className="pill-grid">
        {APP_CONFIG.socialProfiles.map((profile) => (
          <a
            key={profile.platform}
            className="pill-link"
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Globe size={18} aria-hidden="true" />
            <span>
              {profile.platform} ({profile.handle})
            </span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        ))}
      </div>
    </article>
  );
}
