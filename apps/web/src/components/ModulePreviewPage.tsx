type ModuleIconName = 'profile' | 'friends' | 'activity';

function ModuleIcon({ name }: { name: ModuleIconName }) {
  const common = {
    'aria-hidden': true,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-7 w-7',
  };

  if (name === 'friends') {
    return (
      <svg {...common}>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3 20a6 6 0 0 1 12 0" />
        <path d="M16 5.5a3 3 0 0 1 0 5.8" />
        <path d="M17.5 14.2A5.5 5.5 0 0 1 21 19.5" />
      </svg>
    );
  }

  if (name === 'activity') {
    return (
      <svg {...common}>
        <path d="M4 20V10" />
        <path d="M10 20V4" />
        <path d="M16 20v-7" />
        <path d="M22 20H2" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}

interface ModulePreviewPageProps {
  icon: ModuleIconName;
  title: string;
  badge: string;
  body: string;
  tour: string;
}

/** Página de muestra para módulos que todavía no tienen datos ni permisos. */
export function ModulePreviewPage({ icon, title, badge, body, tour }: ModulePreviewPageProps) {
  return (
    <section className="card mx-auto max-w-2xl" data-tour={tour}>
      <div className="flex items-start gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-surface-2 text-brand">
          <ModuleIcon name={icon} />
        </span>
        <div className="min-w-0">
          <span className="badge">{badge}</span>
          <h1 className="mt-3">{title}</h1>
        </div>
      </div>
      <p className="mt-4 text-muted">{body}</p>
    </section>
  );
}
