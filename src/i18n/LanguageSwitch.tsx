import { Globe } from 'lucide-react';
import type { CreatorLocale } from '../creator/creator-copy';
import { LOCALES } from './locales';

interface LanguageSwitchProps {
  locale: CreatorLocale;
  onChange: (locale: CreatorLocale) => void;
  label: string;
}

/** Sprachumschalter im Header (Stufe 1 der Migration #19). */
export function LanguageSwitch({ locale, onChange, label }: LanguageSwitchProps) {
  return (
    <span className="lang-switch">
      <Globe size={15} aria-hidden="true" />
      <select
        aria-label={label}
        value={locale}
        onChange={(event) => onChange(event.target.value as CreatorLocale)}
      >
        {LOCALES.map((meta) => (
          <option key={meta.code} value={meta.code}>
            {meta.label}
          </option>
        ))}
      </select>
    </span>
  );
}
