import type { ExamplesOverlay } from '../overlayTypes';

/**
 * Beispielprojekte-Overlay nl (#35). Schulformbezeichnungen konsistent mit
 * dem Curricula-Overlay; 'Jg.' wird zu 'jaargang'.
 */
export const examplesOverlay: ExamplesOverlay = {
  'obs-de-8': {
    label: 'Duitse middelbare school (ObS), jaargang 8, Duits (korte verhalen)',
    description:
      'Leest korte verhalen, neemt een eigen standpunt in en toetst de stelling aan de tekst. AI dient als sparringpartner.',
    topic: 'Korte verhalen',
  },
  'gs-de-3': {
    label: 'Basisschool, jaargang 3, Duits (procesbeschrijving)',
    description:
      'Beschrijft een proces in de juiste volgorde, toetst de eigen uitleg in gesprek en werkt zonder AI.',
    topic: 'Procesbeschrijving',
  },
  'gym-ma-10': {
    label:
      'Duitse middelbare school met academische route (Gymnasium), jaargang 10, Wiskunde (kwadratische functies)',
    description:
      'Onderzoekt het functionele verband, rekent navolgbaar door en documenteert de rekenweg.',
    topic: 'Kwadratische functies',
  },
  'igs-en-9': {
    label:
      'Duitse ge\u00efntegreerde middelbare school (IGS), jaargang 9, Engels (short stories)',
    description:
      'Leest een short story, schrijft een eigen vertelling en draagt die in een gesprek voor.',
    topic: 'Short stories',
  },
  'go-gesch-11': {
    label: 'Duitse bovenbouw, jaargang 11, Geschiedenis (industrialisering)',
    description:
      'Analyseert bronnen over de industrialisering, oordeelt over de gevolgen en presenteert de resultaten conform de vormeisen.',
    topic: 'Industrialisering in Europa',
  },
};
