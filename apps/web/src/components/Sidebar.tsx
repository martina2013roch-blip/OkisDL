import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, RefObject } from 'react';
import { useLang } from '../i18n/LangProvider';
import type { Route } from '../router';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

/** Rutas que se muestran dentro del panel lateral (vista previa sin cuentas reales). */
export const SESSION_ROUTES: Route[] = ['home', 'profile', 'friends', 'activity'];

type IconName =
  | 'home'
  | 'profile'
  | 'friends'
  | 'activity'
  | 'help'
  | 'academy'
  | 'news'
  | 'signout'
  | 'menu'
  | 'close'
  | 'chevron';

function Icon({ name }: { name: IconName }) {
  const common = {
    'aria-hidden': true,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-5 w-5 shrink-0',
  };

  switch (name) {
    case 'home':
      return (
        <svg {...common}>
          <path d="m4 10 8-7 8 7" />
          <path d="M6 9v11h12V9" />
          <path d="M10 20v-6h4v6" />
        </svg>
      );
    case 'profile':
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
      );
    case 'friends':
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3 20a6 6 0 0 1 12 0" />
          <path d="M16 5.5a3 3 0 0 1 0 5.8" />
          <path d="M17.5 14.2A5.5 5.5 0 0 1 21 19.5" />
        </svg>
      );
    case 'activity':
      return (
        <svg {...common}>
          <path d="M4 20V10" />
          <path d="M10 20V4" />
          <path d="M16 20v-7" />
          <path d="M22 20H2" />
        </svg>
      );
    case 'help':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 9a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.4v.3" />
          <path d="M12 17h.01" />
        </svg>
      );
    case 'academy':
      return (
        <svg {...common}>
          <path d="m3 8 9-4 9 4-9 4z" />
          <path d="M7 10.5V16c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-5.5" />
        </svg>
      );
    case 'news':
      return (
        <svg {...common}>
          <path d="M4 5h13v14H4z" />
          <path d="M17 8h3v9a2 2 0 0 1-2 2H6" />
          <path d="M7 9h6M7 13h6M7 17h4" />
        </svg>
      );
    case 'signout':
      return (
        <svg {...common}>
          <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
          <path d="m9 16-4-4 4-4" />
          <path d="M5 12h11" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case 'close':
      return (
        <svg {...common}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      );
    case 'chevron':
      return (
        <svg {...common}>
          <path d="m9 6 6 6-6 6" />
        </svg>
      );
  }
}

interface SidebarLinkProps {
  active: boolean;
  icon: IconName;
  label: string;
  onClick: () => void;
  tour?: string;
}

function SidebarLink({ active, icon, label, onClick, tour }: SidebarLinkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={active ? 'sidebar-link sidebar-link-active' : 'sidebar-link'}
      data-tour={tour}
    >
      <Icon name={icon} />
      <span className="truncate">{label}</span>
    </button>
  );
}

interface SidebarContentProps {
  route: Route;
  onNavigate: (route: Route) => void;
  onClose?: () => void;
  closeButtonRef?: RefObject<HTMLButtonElement>;
}

function SidebarContent({ route, onNavigate, onClose, closeButtonRef }: SidebarContentProps) {
  const { m } = useLang();
  // La sección de ayuda empieza plegada para que el panel no ocupe toda la altura.
  const [supportOpen, setSupportOpen] = useState(false);
  const supportLinksId = useId();

  const menu: { route: Route; label: string; icon: IconName }[] = [
    { route: 'home', label: m.sidebar.home, icon: 'home' },
    { route: 'profile', label: m.sidebar.profile, icon: 'profile' },
    { route: 'friends', label: m.sidebar.friends, icon: 'friends' },
    { route: 'activity', label: m.sidebar.activity, icon: 'activity' },
  ];

  const support: { route: Route; label: string; icon: IconName }[] = [
    { route: 'help', label: m.nav.help, icon: 'help' },
    { route: 'academy', label: m.nav.academy, icon: 'academy' },
    { route: 'news', label: m.nav.news, icon: 'news' },
  ];

  return (
    <div className="flex h-full min-h-0 flex-col gap-5">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 rounded-lg px-1 py-1 text-brand"
        >
          <Logo />
          <span className="text-lg font-bold text-text">{m.app.name}</span>
        </button>
        {onClose && (
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="nav-link p-2"
            aria-label={m.sidebar.closeMenu}
          >
            <Icon name="close" />
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => onNavigate('profile')}
        aria-current={route === 'profile' ? 'page' : undefined}
        className="sidebar-profile"
        data-tour="sidebar-profile"
      >
        <span className="sidebar-avatar" aria-hidden="true">
          <Icon name="profile" />
        </span>
        <span className="min-w-0 flex-1 text-left">
          <span className="block truncate text-sm font-bold">{m.sidebar.profileName}</span>
          <span className="block truncate text-xs text-muted">{m.sidebar.profileRole}</span>
        </span>
        <span className="text-muted" aria-hidden="true">
          <Icon name="chevron" />
        </span>
      </button>

      <div>
        <p className="sidebar-section-title">{m.sidebar.menuLabel}</p>
        <nav aria-label={m.sidebar.menuLabel} className="mt-2 space-y-1" data-tour="sidebar-menu">
          {menu.map((item) => (
            <SidebarLink
              key={item.route}
              active={route === item.route}
              icon={item.icon}
              label={item.label}
              onClick={() => onNavigate(item.route)}
            />
          ))}
        </nav>
      </div>

      <div>
        <button
          type="button"
          onClick={() => setSupportOpen((value) => !value)}
          aria-expanded={supportOpen}
          aria-controls={supportLinksId}
          className="sidebar-section-toggle"
        >
          <span>{m.sidebar.supportLabel}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={supportOpen ? 'h-4 w-4 rotate-90 transition-transform' : 'h-4 w-4 transition-transform'}
          >
            <path d="m9 6 6 6-6 6" />
          </svg>
        </button>
        <div id={supportLinksId}>
          {supportOpen && (
            <nav aria-label={m.sidebar.supportLabel} className="mt-1 space-y-1">
              {support.map((item) => (
                <SidebarLink
                  key={item.route}
                  active={route === item.route}
                  icon={item.icon}
                  label={item.label}
                  onClick={() => onNavigate(item.route)}
                />
              ))}
            </nav>
          )}
        </div>
      </div>

      <div>
        <p className="sidebar-section-title">{m.sidebar.settingsLabel}</p>
        <div className="mt-2 space-y-2 px-1">
          <div className="text-sm">
            <LanguageSwitcher />
          </div>
          <ThemeToggle />
        </div>
      </div>

      <div className="mt-auto space-y-3 border-t border-border pt-4">
        <button
          type="button"
          onClick={() => onNavigate('login')}
          className="sidebar-link text-danger hover:bg-surface-2 hover:text-danger"
          data-tour="sidebar-signout"
        >
          <Icon name="signout" />
          <span>{m.sidebar.signOut}</span>
        </button>
        <p className="px-3 text-xs text-muted">{m.sidebar.previewNote}</p>
      </div>
    </div>
  );
}

interface SidebarProps {
  route: Route;
  navigate: (route: Route) => void;
}

export function Sidebar({ route, navigate }: SidebarProps) {
  const { m } = useLang();
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;

    closeButtonRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open]);

  function go(next: Route): void {
    navigate(next);
    setOpen(false);
  }

  function handlePanelKeyDown(event: ReactKeyboardEvent<HTMLDivElement>): void {
    if (event.key !== 'Tab' || !panelRef.current) {
      return;
    }

    const focusable = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), select, input, textarea, [tabindex]:not([tabindex="-1"])',
      ),
    );

    if (focusable.length === 0) {
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <>
      <div className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 lg:hidden">
        <button
          type="button"
          onClick={() => go('home')}
          className="flex items-center gap-2 text-brand"
        >
          <Logo />
          <span className="text-lg font-bold text-text">{m.app.name}</span>
        </button>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="nav-link flex items-center gap-2"
          aria-expanded={open}
          aria-controls={open ? 'app-sidebar' : undefined}
          aria-label={m.sidebar.openMenu}
        >
          <Icon name="menu" />
          <span className="hidden sm:inline">{m.sidebar.menuLabel}</span>
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-overlay" onClick={() => setOpen(false)} aria-hidden="true" />
          <div
            id="app-sidebar"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={m.sidebar.menuLabel}
            onKeyDown={handlePanelKeyDown}
            className="absolute bottom-3 left-3 top-3 z-10 w-[min(20rem,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl border border-border bg-surface p-4 shadow-card"
          >
            <SidebarContent
              route={route}
              onNavigate={go}
              onClose={() => setOpen(false)}
              closeButtonRef={closeButtonRef}
            />
          </div>
        </div>
      )}

      <aside className="sticky top-4 hidden h-[calc(100vh-2rem)] w-72 shrink-0 overflow-y-auto rounded-2xl border border-border bg-surface p-4 shadow-card lg:block">
        <SidebarContent route={route} onNavigate={navigate} />
      </aside>
    </>
  );
}
