import { ClipboardCopy, Download } from 'lucide-react';
import { SKILLS } from '../content/skills';

interface SkillLibraryProps {
  onCopyText: (text: string, message: string) => void;
  onDownloadFile: (filename: string, content: string) => void;
}

export function SkillLibrary({
  onCopyText,
  onDownloadFile,
}: SkillLibraryProps) {
  return (
    <section className="skill-library" aria-labelledby="skill-library-heading">
      <h2 id="skill-library-heading">KI-Skills für deine Schul-KI</h2>
      <p className="skill-library__intro">
        Diese Skills sind statische Textdateien. PruefungsideenCreator sendet
        nichts an eine Schul-KI und ruft keine KI-Schnittstelle auf; Kopieren und
        Download funktionieren ohne Anmeldung und ohne Netzwerkverbindung.
      </p>
      <ol className="skill-steps">
        <li>
          <strong>Skill laden:</strong> Kopiere den gewünschten Skill oder lade
          die <code>.md</code>-Datei herunter und füge beides in deiner Schul-KI
          ein.
        </li>
        <li>
          <strong>Aufgabe erarbeiten:</strong> Nenne Schulform, Jahrgang, Fach,
          Thema, Zeitrahmen, KI-Rolle und Ansprache (<code>du</code>/
          <code>ihr</code> oder <code>Sie</code>). Die Schul-KI erarbeitet
          Aufgabe, Bewertungsraster und Kopplungs-Check.
        </li>
        <li>
          <strong>Projektdatei importieren (optional):</strong> Lade eine
          erzeugte <code>.pruefungsideen</code>-Datei über <code>Projekt</code> →{' '}
          <code>Projekt laden …</code> in PruefungsideenCreator.
        </li>
      </ol>

      <div className="skill-list">
        {SKILLS.map((skill) => (
          <article
            key={skill.id}
            className="skill-card"
            aria-labelledby={`skill-${skill.id}-title`}
          >
            <h3 id={`skill-${skill.id}-title`}>{skill.title}</h3>
            <p className="skill-card__purpose">{skill.purpose}</p>
            <p className="skill-card__file">
              Dateiname: <code>{skill.fileName}</code>
            </p>
            <div className="skill-card__actions">
              <button
                type="button"
                className="primary-btn"
                onClick={() =>
                  onCopyText(
                    skill.content,
                    `Skill „${skill.title}“ kopiert – in deiner Schul-KI einfügen (bitte keine personenbezogenen Schülerdaten eingeben).`,
                  )
                }
              >
                <ClipboardCopy size={17} aria-hidden="true" />
                <span>Kopieren</span>
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => onDownloadFile(skill.fileName, skill.content)}
              >
                <Download size={17} aria-hidden="true" />
                <span>Download (.md)</span>
              </button>
            </div>
            <details className="remix-box skill-preview">
              <summary>Vorschau: {skill.fileName}</summary>
              <pre
                className="skill-preview__content"
                tabIndex={0}
                aria-label={`Vollständiger Inhalt von ${skill.fileName}`}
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
