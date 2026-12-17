import { Globe } from 'lucide-react';
import type { CreatorLocale } from '../creator/creator-copy';
import { APPROVED_LOCALES, availableLocales } from './locales';

const DRAFT_LABEL: Record<CreatorLocale, string> = {
  de: 'Entwurf',
  en: 'Draft',
  fr: 'Brouillon',
  es: 'Borrador',
  nl: 'Concept',
};

interface LanguageSwitchProps {
  locale: CreatorLocale;
  onChange: (locale: CreatorLocale) => void;
  label: string;
}

/** Standardkonformer Sprachumschalter im Header (#19). */
export function LanguageSwitch({ locale, onChange, label }: LanguageSwitchProps) {
  const locales = availableLocales();
  if (locales.length === 1) return null;

  return (
    <label className="lang-switch">
      <Globe size={15} aria-hidden="true" />
      <span className="lang-switch__label">{label}</span>
      <select
        aria-label={label}
        value={locale}
        onChange={(event) => onChange(event.target.value as CreatorLocale)}
      >
        {locales.map((meta) => (
          <option
            key={meta.code}
            value={meta.code}
            lang={meta.htmlLang}
            aria-label={APPROVED_LOCALES.includes(meta.code) ? meta.label : `${meta.label} (${DRAFT_LABEL[meta.code]})`}
          >
            {meta.flag}{APPROVED_LOCALES.includes(meta.code) ? '' : ' *'}
          </option>
        ))}
      </select>
    </label>
  );
}
