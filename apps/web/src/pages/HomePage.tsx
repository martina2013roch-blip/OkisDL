import { useLang } from '../i18n/LangProvider';

function CategoryIcon({ type }: { type: 'movies' | 'series' | 'documentaries' | 'books' }) {
  const common = {
    'aria-hidden': true,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-6 w-6',
  };

  if (type === 'movies') {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4" />
      </svg>
    );
  }
  if (type === 'series') {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    );
  }
  if (type === 'documentaries') {
    return (
      <svg {...common}>
        <rect x="3" y="6" width="13" height="12" rx="2" />
        <path d="m16 10 5-3v10l-5-3z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v18H6.5A2.5 2.5 0 0 1 4 18.5z" />
      <path d="M8 3v18" />
    </svg>
  );
}

export function HomePage() {
  const { m } = useLang();

  const categories: { key: 'movies' | 'series' | 'documentaries' | 'books'; label: string }[] = [
    { key: 'movies', label: m.home.categories.movies },
    { key: 'series', label: m.home.categories.series },
    { key: 'documentaries', label: m.home.categories.documentaries },
    { key: 'books', label: m.home.categories.books },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1>{m.home.title}</h1>
        <p className="mt-2 text-muted">{m.home.subtitle}</p>
      </header>

      <div data-tour="home-search">
        <label className="field-label" htmlFor="home-search">
          {m.home.searchLabel}
        </label>
        <input
          id="home-search"
          className="input"
          type="search"
          placeholder={m.home.searchPlaceholder}
          disabled
          aria-describedby="home-note"
        />
      </div>

      <div>
        <div data-tour="home-categories" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <div key={category.key} className="card flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2 text-brand">
                <CategoryIcon type={category.key} />
              </span>
              <span>
                <span className="block font-semibold">{category.label}</span>
                <span className="block text-sm text-muted">0 · {m.home.comingSoon}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <p id="home-note" className="rounded-xl border border-border bg-surface p-4 text-sm text-muted">
        {m.home.previewNote}
      </p>
    </div>
  );
}
