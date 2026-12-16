import {
  getCompetenciesForSelection,
  getLegalGuidance,
  SCHOOL_FORMS,
  SUBJECTS,
} from '../data/curriculaNds';
import { EXAM_FORMATS, type ExamFormat } from '../data/formatsCatalog';
import {
  AGILE_METHODS,
  AI_ROLE_OPTIONS,
  K4_LABELS,
  REMIX_DIMENSIONS,
  SOCIAL_OPTIONS,
  TECH_OPTIONS,
  TIME_OPTIONS,
} from '../data/remixAndGlossary';
import {
  describeActiveSliders,
  evaluateCouplingCheck,
  type PlannerFilters,
  type RemixDraftInput,
} from './plannerEngine';

function buildSharedContextBlock(filters: PlannerFilters): string {
  const sf = SCHOOL_FORMS[filters.schoolForm];
  const sub = SUBJECTS[filters.subject];
  const { competencies } = getCompetenciesForSelection(
    filters.schoolForm,
    filters.subject,
    filters.grade,
  );
  const legal = getLegalGuidance(filters.schoolForm, filters.subject);
  const timeLabel =
    TIME_OPTIONS.find((t) => t.id === filters.timeFrame)?.label ?? '';
  const socialLabel =
    SOCIAL_OPTIONS.find((s) => s.id === filters.socialForm)?.label ?? '';
  const techLabel =
    TECH_OPTIONS.find((t) => t.id === filters.techLevel)?.label ?? '';
  const aiLabel =
    AI_ROLE_OPTIONS.find((k) => k.id === filters.aiRole)?.label ?? '';
  const k4List = filters.selectedK4.map((k) => K4_LABELS[k]).join(', ');
  const sliderNotes = describeActiveSliders(filters.sliders);
  const agileNotes = filters.agileMethods
    .map((id) => AGILE_METHODS[id].label)
    .join(', ');
  const addressRule =
    filters.studentAddress === 'sie'
      ? 'Formuliere die Aufgabenstellung direkt an die Lernenden in der Sie-Form.'
      : 'Formuliere die Aufgabenstellung direkt an die Lernenden in der du/ihr-Form.';

  const regionHint = filters.schoolForm === 'allgemein' ? 'überregional – Bundesland offen' : 'Niedersachsen';
  return `Kontext (${regionHint}):
- Schulform: ${sf.name}
- Jahrgang: ${filters.grade}
- Fach: ${sub.name}
- Thema: ${filters.topic.trim() || 'noch offen – wähle ein typisches Thema dieses Jahrgangs laut Kerncurriculum und benenne es ausdrücklich'}
- Zu prüfende KC-Kompetenzbereiche: ${filters.selectedCompetencies.join('; ') || 'nicht vorgegeben – wähle passende aus: ' + competencies.map((c) => c.label).join('; ')}
- Zukunftskompetenzen (4K): ${k4List || 'keine Vorgabe'}
- Bedingungen: Zeitrahmen ${timeLabel}; Sozialform ${socialLabel}; Technik ${techLabel}
- Rolle der KI (Setzung nach Aufgaben-Remix 5×4): ${aiLabel}
- Rechtsrahmen (Kurzfassung): ${legal.summary} ${legal.details}
- Ausprägung laut Schieberegler-Modell: ${sliderNotes.join('; ') || 'ausgewogen'}
- Agile Arbeitsweise: ${agileNotes || 'keine Vorgabe'}

Regeln:
- Antworte auf Deutsch, konkret, kollegial und unmittelbar unterrichtstauglich.
- ${addressRule}
- Nenne Werkzeuge ausschließlich als Werkzeugtypen (z. B. „Audioschnitt-Programm“), keine kommerziellen Markennamen.
- Erfinde keine Erlassnummern oder Webadressen.
- Gib keine personenbezogenen Schülerdaten ein (Datenschutzhinweis).`;
}

export function buildFormatElaborationPrompt(
  format: ExamFormat,
  filters: PlannerFilters,
): string {
  const coupling = evaluateCouplingCheck(
    format,
    filters.aiRole,
    filters.schoolForm,
    filters.subject,
  );

  const roleScope = filters.schoolForm === 'allgemein' ? 'in der jeweiligen Region deines Bundeslandes (NDS nur als Referenz)' : 'in Niedersachsen';
  return `Du bist erfahrene Fachdidaktikerin bzw. Fachdidaktiker für zukunftsorientierte Prüfungsformate ${roleScope}.
Arbeite das Prüfungsformat „${format.title}“ als alternativen Leistungsnachweis aus – gegliedert in:
1. Was ist es? (2–3 Sätze)
2. Wie funktioniert es? (konkreter Unterrichtsablauf mit Phasen und Zeitbedarf)
3. Aufgabenstellung für die Lerngruppe (80–150 Wörter, altersgerecht, mit klarem Produkt- und Prozessauftrag)
4. Differenzierung & Unterstützung
5. Woran wird die Eigenleistung sichtbar? (passend zur KI-Setzung)
6. Bewertung nach dem Bewertungsbaukasten (Allgemein, Produktebene, Sachebene, ggf. Sprachgebrauch, Präsentation/Darstellung/Reflexion, Prozessdokumentation, optional Peer-Feedback)
7. Kurzer Hinweis zum rechtlichen Rahmen

Basisdaten des Formats:
- Beschreibung: ${format.shortDescription}
- Ablauf-Grundgerüst: ${format.steps.join(' -> ')}
- Praxisbeispiel: ${format.example}
- Produktspezifische Kriterien: ${format.productCriteria.join('; ')}
- Evidenz & Kopplungs-Check: ${coupling.evidenceSummary} (${coupling.message})

${buildSharedContextBlock(filters)}`;
}

export function buildRemixPrompt(
  input: RemixDraftInput,
  filters: PlannerFilters,
): string {
  const bzOverview = REMIX_DIMENSIONS.map(
    (d) =>
      `${d.title}: ${d.moves.map((m) => `${m.code} ${m.name} (${m.description})`).join('; ')}`,
  ).join('\n');

  const roleOption = AI_ROLE_OPTIONS.find((a) => a.id === filters.aiRole);
  const catalogNames = EXAM_FORMATS.map((f) => f.title).join('; ');

  return `Arbeite nach dem Modell „Aufgaben-Remix 5×4“ (Hauke Pölert, v2.2, CC BY-SA 4.0, nach Manuel Flick).
Ebene 1 (didaktischer Kern): WOZU, WAS, WIE.
Ebene 2 (KI-Schicht): WOMIT als verpflichtende Setzung der KI-Rolle und WORAN als Evidenz der Eigenleistung.
Konstanten: Kriterientransparenz vorab, Quellen-/KI-Transparenz im Prozess, gesicherte Eigenleistung mit passender Evidenz.
Planungsregel: Eine Setzung (WOMIT), ein Zug im Kern, ein Zug in WORAN sowie ein Kopplungs-Check (je offener KI, desto verbindlicher die Evidenz; K 01 ohne beaufsichtigtes Setting ist nur eine Bitte).

Bausteine:
${bzOverview}

Bisherige Aufgabe im Wortlaut:
${input.originalTask.trim() || '[Bitte hier deine bisherige Aufgabenstellung einfügen]'}

Kernleistung (was Lernende selbst können müssen): ${input.corePerformance.trim() || 'noch nicht benannt – schlage einen klaren Satz vor'}
Vorgegebene Setzung (WOMIT): ${roleOption ? `${roleOption.code} ${roleOption.label}` : 'frei'}
Gewählter Zug im Kern: ${input.coreMoveCode || 'wähle selbst den passendsten Zug aus WOZU, WAS oder WIE'}
Gewählter Zug in WORAN: ${input.evidenceMoveCode || 'wähle selbst den passendsten Evidenzzug'}
Formatkatalog zur Einordnung (nenne 1–3 passende Formate aus dieser Liste): ${catalogNames}

${buildSharedContextBlock(filters)}

Gliedere deine Antwort in:
1. Stresstest (KI-Anfälligkeit hoch/mittel/gering + wie ein Sprachmodell die bisherige Aufgabe lösen würde)
2. Kernleistung in einem Satz
3. Aufgaben-Remix (Setzung, Zug im Kern, Zug in WORAN + Kopplungs-Check)
4. Neu formulierte Aufgabenstellung für die Lerngruppe (inkl. der drei Konstanten)
5. Passende Formate und Bewertungskriterien`;
}

export function buildNewIdeasPrompt(filters: PlannerFilters): string {
  const known = EXAM_FORMATS.map((f) => f.title).join(', ');
  return `Entwickle drei unterschiedliche, praxisnahe alternative Prüfungsformate, die in diesem Kontext eine Klassenarbeit ersetzen oder als fachspezifische Leistung dienen könnten.
Mindestens eine Idee soll über klassische Formate wie Referat oder Plakat hinausgehen.
Nutze die Systematik: Zielüberlegung -> Produktdimension (Text, Foto, Audio, Video, Projekt, Präsentation) -> Ausprägung -> Aufgabenformulierung -> Bewertung nach Bewertungsbaukasten -> Evidenz der Eigenleistung.

Schlage keine der bereits im Katalog enthaltenen Formate vor: ${known}.

${buildSharedContextBlock(filters)}

Gib je Idee an: Titel, Produktdimension, kurze Beschreibung, konkreter Aufgabenimpuls, Bezug zum Kerncurriculum, zentrale Bewertungskriterien sowie woran die Eigenleistung sichtbar wird.`;
}
