import { useLang } from '../i18n/LangProvider';
import { useTheme } from '../theme/ThemeProvider';
import type { ThemeMode } from '../theme/ThemeProvider';

const MODES: ThemeMode[] = ['light', 'dark', 'system'];

function ThemeIcon({ mode }: { mode: ThemeMode }) {
  if (mode === 'light') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-5 w-5">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    );
  }
  if (mode === 'dark') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

export function ThemeToggle() {
  const { m } = useLang();
  const { mode, setMode } = useTheme();

  const labels: Record<ThemeMode, string> = {
    light: m.theme.light,
    dark: m.theme.dark,
    system: m.theme.system,
  };

  return (
    <div role="group" aria-label={m.theme.label} className="flex items-center gap-1 rounded-lg border border-border bg-surface p-1">
      {MODES.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setMode(option)}
          aria-pressed={mode === option}
          aria-label={labels[option]}
          title={labels[option]}
          className={
            mode === option
              ? 'rounded-md bg-brand p-1.5 text-brand-contrast'
              : 'rounded-md p-1.5 text-muted hover:bg-surface-2 hover:text-text'
          }
        >
          <ThemeIcon mode={option} />
        </button>
      ))}
    </div>
  );
}
