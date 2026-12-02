import { useCallback, useEffect, useState } from 'react';

export type Route =
  | 'login'
  | 'wizard'
  | 'home'
  | 'profile'
  | 'friends'
  | 'activity'
  | 'academy'
  | 'news'
  | 'help'
  | 'admin'
  | 'notFound';

const PATH_TO_ROUTE: Record<string, Route> = {
  '/': 'login',
  '/bienvenida': 'wizard',
  '/inicio': 'home',
  '/perfil': 'profile',
  '/amigos': 'friends',
  '/actividad': 'activity',
  '/academia': 'academy',
  '/novedades': 'news',
  '/ayuda': 'help',
  '/admin': 'admin',
};

const ROUTE_TO_PATH: Record<Route, string> = {
  login: '/',
  wizard: '/bienvenida',
  home: '/inicio',
  profile: '/perfil',
  friends: '/amigos',
  activity: '/actividad',
  academy: '/academia',
  news: '/novedades',
  help: '/ayuda',
  admin: '/admin',
  notFound: '/',
};

function normalizeHash(hash: string): string {
  const value = hash.replace(/^#/, '').trim();
  if (value === '') {
    return '/';
  }
  return value.endsWith('/') && value.length > 1 ? value.slice(0, -1) : value;
}

/**
 * Navegación muy sencilla basada en el hash de la URL (#/inicio).
 * No necesita librerías y permite recargar la página sin perder la pantalla.
 */
export function useRoute(): [Route, (route: Route) => void] {
  const [path, setPath] = useState<string>(() => normalizeHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => setPath(normalizeHash(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((route: Route) => {
    window.location.hash = ROUTE_TO_PATH[route];
  }, []);

  return [PATH_TO_ROUTE[path] ?? 'notFound', navigate];
}
