import hilfeMd from '../../content/hilfe.md?raw';
import ueberMd from '../../content/ueber.md?raw';
import kontaktMd from '../../content/kontakt.md?raw';
import unterstuetzungMd from '../../content/unterstuetzung.md?raw';
import agbMd from '../../content/agb.md?raw';
import datenschutzMd from '../../content/datenschutz.md?raw';
import impressumMd from '../../content/impressum.md?raw';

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
  markdown: string;
}

export const CONTENT_PAGES: readonly ContentPageMeta[] = [
  {
    slug: 'hilfe',
    path: '/hilfe',
    label: 'Hilfe',
    group: 'info',
    markdown: hilfeMd,
  },
  {
    slug: 'ueber',
    path: '/ueber',
    label: 'Über die App',
    group: 'info',
    markdown: ueberMd,
  },
  {
    slug: 'kontakt',
    path: '/kontakt',
    label: 'Kontakt',
    group: 'info',
    markdown: kontaktMd,
  },
  {
    slug: 'unterstuetzung',
    path: '/unterstuetzung',
    label: 'Unterstützen',
    group: 'info',
    markdown: unterstuetzungMd,
  },
  {
    slug: 'agb',
    path: '/agb',
    label: 'AGB',
    group: 'legal',
    markdown: agbMd,
  },
  {
    slug: 'datenschutz',
    path: '/datenschutz',
    label: 'Datenschutz',
    group: 'legal',
    markdown: datenschutzMd,
  },
  {
    slug: 'impressum',
    path: '/impressum',
    label: 'Impressum',
    group: 'legal',
    markdown: impressumMd,
  },
] as const;

export function resolveRoute(pathname: string): ContentPageMeta | null {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/') return null;
  return CONTENT_PAGES.find((page) => page.path === normalized) ?? null;
}
