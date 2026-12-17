import type { CreatorLocale } from '../creator/creator-copy';
import configSkillDe from '../../skill/pruefungsideen-config/SKILL.md?raw';
import ausarbeitungSkillDe from '../../skill/pruefungsideen-ausarbeitung/SKILL.md?raw';

export interface SkillEntry {
  id: string;
  title: string;
  purpose: string;
  fileName: string;
  content: string;
}

type SkillId = 'pruefungsideen-ausarbeitung' | 'pruefungsideen-config';

const DE_META: Record<SkillId, { title: string; purpose: string }> = {
  'pruefungsideen-ausarbeitung': {
    title: 'Prüfungsaufgabe ausarbeiten (5×4)',
    purpose:
      'Remixt bestehende Aufgaben nach dem Aufgaben-Remix 5×4 oder formuliert neue Schüleraufgaben mit Stresstest, Kopplungs-Check und Bewertungsraster.',
  },
  'pruefungsideen-config': {
    title: 'Projektdatei erzeugen (Config)',
    purpose:
      'Erstellt oder prüft gültige .pruefungsideen-Projektdateien (Schema-Version 2), die du direkt in PruefungsideenCreator importierst.',
  },
};

const DE_CONTENT: Record<SkillId, string> = {
  'pruefungsideen-ausarbeitung': ausarbeitungSkillDe,
  'pruefungsideen-config': configSkillDe,
};

/** Titel und Zweck je Skill und Locale (kurze Anzeigetexte der Bibliothek). */
const LOCALE_META: Record<
  Exclude<CreatorLocale, 'de'>,
  Record<SkillId, { title: string; purpose: string }>
> = {
  en: {
    'pruefungsideen-ausarbeitung': {
      title: 'Develop an exam task (5×4)',
      purpose:
        'Remixes existing tasks with the task remix 5×4 or drafts new student tasks with stress test, coupling check and assessment grid.',
    },
    'pruefungsideen-config': {
      title: 'Create a project file (config)',
      purpose:
        'Creates or validates .pruefungsideen project files (schema version 2) that you can import directly into PruefungsideenCreator.',
    },
  },
  fr: {
    'pruefungsideen-ausarbeitung': {
      title: 'Élaborer une tâche d’examen (5×4)',
      purpose:
        'Remixe des tâches existantes selon le remix de tâches 5×4 ou rédige de nouvelles consignes avec test de résistance, contrôle de couplage et grille d’évaluation.',
    },
    'pruefungsideen-config': {
      title: 'Créer un fichier de projet (config)',
      purpose:
        'Crée ou vérifie des fichiers de projet .pruefungsideen (version de schéma 2) à importer directement dans PruefungsideenCreator.',
    },
  },
  es: {
    'pruefungsideen-ausarbeitung': {
      title: 'Elaborar una tarea de examen (5×4)',
      purpose:
        'Remixa tareas existentes según el remix de tareas 5×4 o redacta nuevas consignas con prueba de estrés, control de acoplamiento y rúbrica de evaluación.',
    },
    'pruefungsideen-config': {
      title: 'Crear un archivo de proyecto (config)',
      purpose:
        'Crea o valida archivos de proyecto .pruefungsideen (versión de esquema 2) que puedes importar directamente en PruefungsideenCreator.',
    },
  },
  nl: {
    'pruefungsideen-ausarbeitung': {
      title: 'Een examentaak uitwerken (5×4)',
      purpose:
        'Remixt bestaande opdrachten met de opdrachtremix 5×4 of formuleert nieuwe leerlingopdrachten met stresstest, koppelingscheck en beoordelingsraster.',
    },
    'pruefungsideen-config': {
      title: 'Projectbestand maken (config)',
      purpose:
        'Maakt of controleert geldige .pruefungsideen-projectbestanden (schemaversie 2) die je direct in PruefungsideenCreator importeert.',
    },
  },
};

/** Dynamische Inhalts-Loader: lokalisierte SKILL.md-Dateien als eigene Chunks. */
const LOCALIZED_CONTENT: Record<
  Exclude<CreatorLocale, 'de'>,
  Record<SkillId, () => Promise<string>>
> = {
  en: {
    'pruefungsideen-ausarbeitung': async () =>
      (await import('../../skill/pruefungsideen-ausarbeitung/locales/en/SKILL.md?raw')).default,
    'pruefungsideen-config': async () =>
      (await import('../../skill/pruefungsideen-config/locales/en/SKILL.md?raw')).default,
  },
  fr: {
    'pruefungsideen-ausarbeitung': async () =>
      (await import('../../skill/pruefungsideen-ausarbeitung/locales/fr/SKILL.md?raw')).default,
    'pruefungsideen-config': async () =>
      (await import('../../skill/pruefungsideen-config/locales/fr/SKILL.md?raw')).default,
  },
  es: {
    'pruefungsideen-ausarbeitung': async () =>
      (await import('../../skill/pruefungsideen-ausarbeitung/locales/es/SKILL.md?raw')).default,
    'pruefungsideen-config': async () =>
      (await import('../../skill/pruefungsideen-config/locales/es/SKILL.md?raw')).default,
  },
  nl: {
    'pruefungsideen-ausarbeitung': async () =>
      (await import('../../skill/pruefungsideen-ausarbeitung/locales/nl/SKILL.md?raw')).default,
    'pruefungsideen-config': async () =>
      (await import('../../skill/pruefungsideen-config/locales/nl/SKILL.md?raw')).default,
  },
};

export const SKILL_IDS: readonly SkillId[] = [
  'pruefungsideen-ausarbeitung',
  'pruefungsideen-config',
];

/** Deutscher Kanon-Stand der Skillbibliothek (synchron). */
export const SKILLS: readonly SkillEntry[] = SKILL_IDS.map((id) => ({
  id,
  title: DE_META[id].title,
  purpose: DE_META[id].purpose,
  fileName: `${id}-SKILL.md`,
  content: DE_CONTENT[id],
}));

export function getSkillById(id: string): SkillEntry | undefined {
  return SKILLS.find((skill) => skill.id === id);
}

function skillFileName(id: string, locale: CreatorLocale): string {
  return locale === 'de' ? `${id}-SKILL.md` : `${id}-${locale}-SKILL.md`;
}

/**
 * Laedt die Skillbibliothek in der gewuenschten Sprache (#36).
 * Deutsch steht synchron bereit; andere Locales laden ihre SKILL.md-Varianten
 * per dynamischem Import. Bei fehlgeschlagenem Import wirft die Funktion;
 * der Aufrufer faellt auf die deutsche Fassung zurueck.
 */
export async function loadSkills(locale: CreatorLocale): Promise<SkillEntry[]> {
  if (locale === 'de') return [...SKILLS];
  return Promise.all(
    SKILL_IDS.map(async (id) => {
      const content = await LOCALIZED_CONTENT[locale][id]();
      return {
        id,
        title: LOCALE_META[locale][id].title,
        purpose: LOCALE_META[locale][id].purpose,
        fileName: skillFileName(id, locale),
        content,
      };
    }),
  );
}
