import type { ReactNode } from 'react';
import { useLang } from '../i18n/LangProvider';
import type { Route } from '../router';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';
import { SESSION_ROUTES, Sidebar } from './Sidebar';
import { ThemeToggle } from './ThemeToggle';

interface AppShellProps {
  route: Route;
  navigate: (route: Route) => void;
  children: ReactNode;
}

export function AppShell({ route, navigate, children }: AppShellProps) {
  const { m } = useLang();

  const skipLink = (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-contrast"
    >
      {m.nav.skip}
    </a>
  );

  // Las rutas con panel lateral son una vista previa: no hay sesión real todavía.
  if (SESSION_ROUTES.includes(route)) {
    return (
      <div className="min-h-screen bg-bg">
        {skipLink}
        <div className="flex w-full flex-col lg:flex-row lg:items-start lg:gap-4 lg:pl-4 lg:pt-4">
          <Sidebar route={route} navigate={navigate} />
          <main id="main" className="w-full min-w-0 flex-1 px-4 py-6 lg:px-8 lg:py-4">
            {children}
          </main>
        </div>
      </div>
    );
  }

  const links: { route: Route; label: string }[] = [
    { route: 'help', label: m.nav.help },
    { route: 'academy', label: m.nav.academy },
    { route: 'news', label: m.nav.news },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      {skipLink}

      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => navigate('login')}
            className="flex items-center gap-2 rounded-lg px-1 py-1 text-brand"
          >
            <Logo />
            <span className="text-lg font-bold text-text">{m.app.name}</span>
          </button>

          <nav aria-label={m.app.name} className="ml-auto flex flex-wrap items-center gap-1">
            {links.map((link) => (
              <button
                key={link.route}
                type="button"
                onClick={() => navigate(link.route)}
                aria-current={route === link.route ? 'page' : undefined}
                className={route === link.route ? 'nav-link nav-link-active' : 'nav-link'}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <LanguageSwitcher />
          <ThemeToggle />

          {route !== 'login' && (
            <button
              type="button"
              className="nav-link flex items-center gap-1"
              onClick={() => navigate('login')}
              title={m.nav.logout}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
                <path d="m9 16-4-4 4-4" />
                <path d="M5 12h11" />
              </svg>
              <span className="hidden sm:inline">{m.nav.logout}</span>
            </button>
          )}
        </div>
      </header>

      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        {children}
      </main>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm text-muted">
          <span>{m.footer.note}</span>
          <span className="flex flex-wrap items-center gap-3">
            <button type="button" className="nav-link" onClick={() => navigate('admin')}>
              {m.nav.admin}
            </button>
            <span>{m.app.tagline}</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
