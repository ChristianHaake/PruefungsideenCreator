import type { ExamplesOverlay } from '../overlayTypes';

/**
 * Beispielprojekte-Overlay es (#35): Label, Beschreibung und Thema der
 * fuenf kuratierten Beispielprojekte. Schulformbezeichnungen konsistent
 * mit dem Curricula-Overlay ('escuela secundaria alemana (ObS)',
 * 'escuela primaria', 'escuela secundaria alemana de vía académica
 * (Gymnasium)', 'escuela integral alemana (IGS)', 'bachillerato alemán').
 */
export const examplesOverlay: ExamplesOverlay = {
  'obs-de-8': {
    label: 'escuela secundaria alemana (ObS), curso 8, Alemán (relatos cortos)',
    description:
      'Lee relatos cortos, presenta una posición propia y contrasta el planteamiento con el texto. La IA sirve como compañera de contraste.',
    topic: 'Relatos cortos',
  },
  'gs-de-3': {
    label: 'escuela primaria, curso 3, Alemán (descripción de un proceso)',
    description:
      'Describe un proceso en su orden correcto, comprueba la propia explicación en el diálogo y trabaja sin IA.',
    topic: 'Descripción de un proceso',
  },
  'gym-ma-10': {
    label: 'escuela secundaria alemana de vía académica (Gymnasium), curso 10, Matemáticas (funciones cuadráticas)',
    description:
      'Investiga la relación funcional, calcula de forma comprensible y documenta el procedimiento de cálculo.',
    topic: 'Funciones cuadráticas',
  },
  'igs-en-9': {
    label: 'escuela integral alemana (IGS), curso 9, Inglés (relatos cortos)',
    description:
      'Lee un relato corto, redacta una narración propia y lo presenta en el diálogo.',
    topic: 'Relatos cortos',
  },
  'go-gesch-11': {
    label: 'bachillerato alemán, curso 11, Historia (industrialización)',
    description:
      'Analiza fuentes sobre la industrialización, emite un juicio sobre sus consecuencias y presenta los resultados de forma formal.',
    topic: 'La industrialización en Europa',
  },
};
