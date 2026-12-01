import { useLang } from '../i18n/LangProvider';

export function NewsPage() {
  const { m } = useLang();

  return (
    <div className="space-y-6">
      <header>
        <h1>{m.news.title}</h1>
        <p className="mt-2 text-muted">{m.news.intro}</p>
      </header>

      <ul className="space-y-4">
        {m.news.items.map((item) => (
          <li key={item.id} className="card">
            <div className="flex flex-wrap items-center gap-3">
              <span className="badge">{m.news.tags[item.tag]}</span>
              <time className="text-sm text-muted" dateTime={item.date}>
                {item.date}
              </time>
              <span className="text-sm text-muted">{item.route}</span>
            </div>
            <h2 className="mt-3">{item.title}</h2>
            <p className="mt-2 text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
