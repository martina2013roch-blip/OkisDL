import { LANGUAGE_NAMES } from '../i18n/messages';
import type { Lang } from '../i18n/messages';
import { useLang } from '../i18n/LangProvider';

const OPTIONS: Lang[] = ['es', 'ca', 'en'];

interface LanguageSwitcherProps {
  /** «login» usa los colores configurables de la pantalla de entrada. */
  variant?: 'default' | 'login';
}

export function LanguageSwitcher({ variant = 'default' }: LanguageSwitcherProps) {
  const { lang, setLang, m } = useLang();
  const isLogin = variant === 'login';

  return (
    <label
      className={
        isLogin ? 'login-language' : 'flex items-center gap-2 text-sm font-semibold text-muted'
      }
    >
      <span className="sr-only">{m.language.label}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="h-5 w-5"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
      </svg>
      <select
        className={
          isLogin
            ? 'login-language-select'
            : 'rounded-lg border border-border bg-surface px-2 py-1 text-text'
        }
        value={lang}
        onChange={(event) => setLang(event.target.value as Lang)}
        aria-label={m.language.label}
      >
        {OPTIONS.map((option) => (
          <option key={option} value={option}>
            {LANGUAGE_NAMES[option]}
          </option>
        ))}
      </select>
    </label>
  );
}
