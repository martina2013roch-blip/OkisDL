import { useLang } from '../i18n/LangProvider';
import type { Route } from '../router';

export function HelpPage({ navigate }: { navigate: (route: Route) => void }) {
  const { m } = useLang();

  return (
    <div className="space-y-6">
      <header>
        <h1>{m.help.title}</h1>
        <p className="mt-2 text-muted">{m.help.intro}</p>
      </header>

      <ol className="card space-y-3">
        {m.help.steps.map((step, index) => (
          <li key={step} className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-2 text-sm font-bold text-brand-strong">
              {index + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <p className="rounded-xl border border-border bg-surface p-4 text-sm text-muted">
        {m.help.adultNote}
      </p>

      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={() => navigate('academy')}>
          {m.nav.academy}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => navigate('news')}>
          {m.nav.news}
        </button>
      </div>
    </div>
  );
}
