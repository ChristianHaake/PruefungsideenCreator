import type { ExamplesOverlay } from '../overlayTypes';

/**
 * Beispielprojekte-Overlay fr (#35).
 * Bezeichnungen der Schulformen konsistent mit curricula.ts;
 * « Jg. n » wird zu « niveau n ».
 */
export const examplesOverlay: ExamplesOverlay = {
  'obs-de-8': {
    label: 'Collège allemand (ObS), niveau 8, allemand (nouvelles courtes)',
    description:
      'Lire des nouvelles courtes, présenter une position personnelle et vérifier l’affirmation sur le texte. L’IA sert de partenaire de réflexion.',
    topic: 'Nouvelles courtes',
  },
  'gs-de-3': {
    label: 'École primaire, niveau 3, allemand (description d’un processus)',
    description:
      'Décrire un processus avec son ordre, vérifier sa propre explication dans un échange et travailler sans IA.',
    topic: 'Description d’un processus',
  },
  'gym-ma-10': {
    label:
      'Lycée allemand à filière générale (Gymnasium), niveau 10, mathématiques (fonctions du second degré)',
    description:
      'Examiner la relation fonctionnelle, calculer de manière traçable et documenter le raisonnement.',
    topic: 'Fonctions du second degré',
  },
  'igs-en-9': {
    label: 'École polyvalente intégrée (IGS), niveau 9, anglais (nouvelles courtes)',
    description:
      'Lire une nouvelle courte, rédiger sa propre histoire et la présenter dans un échange.',
    topic: 'Nouvelles courtes',
  },
  'go-gesch-11': {
    label: 'Cycles terminaux (lycée), niveau 11, histoire (industrialisation)',
    description:
      'Exploiter des sources sur l’industrialisation, porter un jugement sur les conséquences et présenter les résultats de façon formelle.',
    topic: 'Industrialisation en Europe',
  },
};
