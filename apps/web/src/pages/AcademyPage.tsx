import { useLang } from '../i18n/LangProvider';

export function AcademyPage() {
  const { m } = useLang();

  return (
    <div className="space-y-6">
      <header>
        <h1>{m.academy.title}</h1>
        <p className="mt-2 text-muted">{m.academy.intro}</p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {m.academy.lessons.map((lesson) => (
          <article key={lesson.id} className="card">
            <h2>{lesson.title}</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {lesson.body.map((paragraph) => (
                <li key={paragraph}>{paragraph}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="rounded-xl border border-border bg-surface p-4 text-sm text-muted">
        {m.academy.anchorNote}
      </p>
    </div>
  );
}
