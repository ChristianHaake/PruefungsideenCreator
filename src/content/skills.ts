import configSkill from '../../skill/pruefungsideen-config/SKILL.md?raw';
import ausarbeitungSkill from '../../skill/pruefungsideen-ausarbeitung/SKILL.md?raw';

export interface SkillEntry {
  id: string;
  title: string;
  purpose: string;
  fileName: string;
  content: string;
}

export const SKILLS: readonly SkillEntry[] = [
  {
    id: 'pruefungsideen-ausarbeitung',
    title: 'Prüfungsaufgabe ausarbeiten (5×4)',
    purpose:
      'Remixt bestehende Aufgaben nach dem Aufgaben-Remix 5×4 oder formuliert neue Schüleraufgaben mit Stresstest, Kopplungs-Check und Bewertungsraster.',
    fileName: 'pruefungsideen-ausarbeitung-SKILL.md',
    content: ausarbeitungSkill,
  },
  {
    id: 'pruefungsideen-config',
    title: 'Projektdatei erzeugen (Config)',
    purpose:
      'Erstellt oder prüft gültige .pruefungsideen-Projektdateien (Schema-Version 1), die du direkt in PruefungsideenCreator importierst.',
    fileName: 'pruefungsideen-config-SKILL.md',
    content: configSkill,
  },
];

export function getSkillById(id: string): SkillEntry | undefined {
  return SKILLS.find((skill) => skill.id === id);
}
