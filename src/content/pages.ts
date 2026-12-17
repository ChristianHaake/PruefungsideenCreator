import type { CreatorLocale } from '../creator/creator-copy';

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
  label: string;
  group: 'info' | 'legal';
}

const files = import.meta.glob('../../content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/**
 * Liefert die lokalisierte Seite (#20). Ohne locale-Fassung gilt die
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

export const CONTENT_PAGES: readonly ContentPageMeta[] = [
  { slug: 'hilfe', path: '/hilfe', label: 'Hilfe', group: 'info' },
  { slug: 'ueber', path: '/ueber', label: 'Über die App', group: 'info' },
  { slug: 'kontakt', path: '/kontakt', label: 'Kontakt', group: 'info' },
  {
    slug: 'unterstuetzung',
    path: '/unterstuetzung',
    label: 'Unterstützen',
    group: 'info',
  },
  { slug: 'agb', path: '/agb', label: 'AGB', group: 'legal' },
  {
    slug: 'datenschutz',
    path: '/datenschutz',
    label: 'Datenschutz',
    group: 'legal',
  },
  {
    slug: 'impressum',
    path: '/impressum',
    label: 'Impressum',
    group: 'legal',
  },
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
