import type { ExamplesOverlay } from '../overlayTypes';

/**
 * Beispielprojekte-Overlay en (#35): Label, Beschreibung und Thema der
 * fuenf kuratierten Beispielprojekte. Schulformbezeichnungen konsistent
 * mit dem Formats-Overlay ('secondary school (ObS)', 'primary school',
 * 'grammar school (Gymnasium)', 'integrated comprehensive school (IGS)',
 * 'senior secondary level').
 */
export const examplesOverlay: ExamplesOverlay = {
  'obs-de-8': {
    label: 'secondary school (ObS), grade 8, German (short stories)',
    description:
      'Learners read short stories, present their own position and check the claim against the text. AI serves as a sparring partner.',
    topic: 'Short stories',
  },
  'gs-de-3': {
    label: 'primary school, grade 3, German (describing a process)',
    description:
      'Describes a process in the right order, checks the explanation in conversation and works without AI.',
    topic: 'Describing a process',
  },
  'gym-ma-10': {
    label: 'grammar school (Gymnasium), grade 10, Mathematics (quadratic functions)',
    description:
      'Investigates the functional relationship, calculates in a traceable way and documents the working steps.',
    topic: 'Quadratic functions',
  },
  'igs-en-9': {
    label: 'integrated comprehensive school (IGS), grade 9, English (short stories)',
    description:
      'Reads a short story, writes a narrative of their own and presents it in conversation.',
    topic: 'Short stories',
  },
  'go-gesch-11': {
    label: 'senior secondary level, grade 11, history (industrialisation)',
    description:
      'Evaluates sources on industrialisation, reaches a judgement on its consequences and presents the results in formal style.',
    topic: 'Industrialisation in Europe',
  },
};
