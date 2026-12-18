// Hilfsfunktion fuer hostabhaengige E2E-Aussagen.
//
// Die App gibt Sprachentwuerfe nur auf Pruef-Hosts frei (#39). Auf dem
// Produktions-Host bleibt nur Deutsch sichtbar, der Sprachumschalter wird
// gar nicht erst gerendert. Spezifikationen, die ein Sprachmenue brauchen,
// laufen deshalb nur auf Hosts mit freigegebenem Sprachsatz.

const REVIEW_HOSTS = ['stage.pic.haak3.de', 'localhost', '127.0.0.1', '[::1]'];

/** true, wenn der Host unter Pruefbedingungen alle fuenf Sprachen anbietet. */
export function hostOffersAllLocales(baseURL: string | undefined): boolean {
  if (!baseURL) return true;
  try {
    return REVIEW_HOSTS.includes(new URL(baseURL).hostname);
  } catch {
    return true;
  }
}
