import { Globe } from 'lucide-react';
import type { CreatorLocale } from '../creator/creator-copy';
import { LOCALES } from './locales';

interface LanguageSwitchProps {
  locale: CreatorLocale;
  onChange: (locale: CreatorLocale) => void;
  label: string;
}

/** Standardkonformer Sprachumschalter im Header (#19). */
export function LanguageSwitch({ locale, onChange, label }: LanguageSwitchProps) {
  return (
    <label className="lang-switch">
      <Globe size={15} aria-hidden="true" />
      <span className="lang-switch__label">{label}</span>
      <select
        aria-label={label}
        value={locale}
        onChange={(event) => onChange(event.target.value as CreatorLocale)}
      >
        {LOCALES.map((meta) => (
          <option
            key={meta.code}
            value={meta.code}
            lang={meta.htmlLang}
            aria-label={meta.label}
          >
            {meta.flag}
          </option>
        ))}
      </select>
    </label>
  );
}
