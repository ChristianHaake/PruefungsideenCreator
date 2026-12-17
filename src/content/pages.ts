import type { CreatorLocale } from '../creator/creator-copy';
import type { UiKey } from '../i18n/ui';

export type ContentSlug =
  | 'hilfe'
  | 'ueber'
  | 'kontakt'
  | 'unterstuetzung'
  | 'agb'
  | 'datenschutz'
  | 'impressum';

export interface ContentPageMeta {
  slug: ContentSlug;
  path: `/${ContentSlug}`;
  group: 'info' | 'legal';
}

const files = import.meta.glob('../../content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function hasLocalePage(slug: ContentSlug, locale: CreatorLocale): boolean {
  if (locale === 'de') return files[`../../content/${slug}.md`] !== undefined;
  return files[`../../content/${locale}/${slug}.md`] !== undefined;
}

/**
 * Liefert die lokalisierte Seite (#20). Ohne Locale-Fassung gilt die
 * deutsche Seite als Fallback; Rechtstexte nennen sie als massgeblich.
 */
export function pageMarkdown(
  slug: ContentSlug,
  locale: CreatorLocale,
): string {
  const localized = files[`../../content/${locale}/${slug}.md`];
  if (localized !== undefined) return localized;
  return files[`../../content/${slug}.md`] ?? '';
}

export const CONTENT_PAGE_LABEL_KEYS: Record<ContentSlug, UiKey> = {
  hilfe: 'contentPageHilfe',
  ueber: 'contentPageUeber',
  kontakt: 'contentPageKontakt',
  unterstuetzung: 'contentPageUnterstuetzung',
  agb: 'contentPageAgb',
  datenschutz: 'contentPageDatenschutz',
  impressum: 'contentPageImpressum',
};

export const CONTENT_PAGES: readonly ContentPageMeta[] = [
  { slug: 'hilfe', path: '/hilfe', group: 'info' },
  { slug: 'ueber', path: '/ueber', group: 'info' },
  { slug: 'kontakt', path: '/kontakt', group: 'info' },
  { slug: 'unterstuetzung', path: '/unterstuetzung', group: 'info' },
  { slug: 'agb', path: '/agb', group: 'legal' },
  { slug: 'datenschutz', path: '/datenschutz', group: 'legal' },
  { slug: 'impressum', path: '/impressum', group: 'legal' },
] as const;

export interface ResolvedContentPage extends ContentPageMeta {
  markdown: string;
}

export function resolveRoute(
  pathname: string,
  locale: CreatorLocale = 'de',
): ResolvedContentPage | null {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/') return null;
  const page = CONTENT_PAGES.find((entry) => entry.path === normalized);
  if (!page) return null;
  return { ...page, markdown: pageMarkdown(page.slug, locale) };
}
