import { useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { useLang } from './i18n/LangProvider';
import { AcademyPage } from './pages/AcademyPage';
import { ActivityPage } from './pages/ActivityPage';
import { AdminPage } from './pages/AdminPage';
import { FriendsPage } from './pages/FriendsPage';
import { HelpPage } from './pages/HelpPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { NewsPage } from './pages/NewsPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { ProfilePage } from './pages/ProfilePage';
import { useRoute } from './router';
import type { Route } from './router';

function NotFoundPage({ navigate }: { navigate: (route: Route) => void }) {
  const { m } = useLang();
  return (
    <section className="card mx-auto max-w-xl text-center">
      <h1>{m.notFound.title}</h1>
      <p className="mt-2 text-muted">{m.notFound.body}</p>
      <button type="button" className="btn btn-primary mt-6" onClick={() => navigate('login')}>
        {m.notFound.cta}
      </button>
    </section>
  );
}

export function App() {
  const [route, navigate] = useRoute();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [route]);

  return (
    <AppShell route={route} navigate={navigate}>
      {route === 'login' && <LoginPage navigate={navigate} />}
      {route === 'wizard' && <OnboardingPage navigate={navigate} />}
      {route === 'home' && <HomePage />}
      {route === 'profile' && <ProfilePage />}
      {route === 'friends' && <FriendsPage />}
      {route === 'activity' && <ActivityPage />}
      {route === 'academy' && <AcademyPage />}
      {route === 'news' && <NewsPage />}
      {route === 'help' && <HelpPage navigate={navigate} />}
      {route === 'admin' && <AdminPage navigate={navigate} />}
      {route === 'notFound' && <NotFoundPage navigate={navigate} />}
    </AppShell>
  );
}
