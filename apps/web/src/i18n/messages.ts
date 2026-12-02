import type {
  ContentLanguage,
  DocumentaryTopic,
  Genre,
  WatchingWith,
} from '@okisdl/types';

export type Lang = 'es' | 'ca' | 'en';

/** Pasos del wizard, en orden. */
export type StepKey =
  | 'language'
  | 'age'
  | 'contentLanguage'
  | 'genres'
  | 'documentaries'
  | 'company';

export interface Lesson {
  id: string;
  title: string;
  body: string[];
}

export interface NewsItem {
  id: string;
  date: string;
  tag: 'nuevo' | 'mejora' | 'correccion';
  title: string;
  body: string;
  route: string;
}

/**
 * Todas las cadenas visibles de la aplicación.
 * Al estar tipadas, si falta una traducción el proyecto no compila.
 */
export interface Messages {
  app: { name: string; tagline: string };
  nav: { skip: string; help: string; academy: string; news: string; logout: string; admin: string };
  common: {
    back: string;
    next: string;
    finish: string;
    step: (current: number, total: number) => string;
    optional: string;
    save: string;
    saving: string;
  };
  language: { label: string };
  theme: { label: string; light: string; dark: string; system: string };
  login: {
    title: string;
    subtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    remember: string;
    forgot: string;
    submit: string;
    noAccount: string;
    signUp: string;
    overlayDefault: string;
    previewBadge: string;
    noticeTitle: string;
    noticeBody: string;
    previewCta: string;
  };
  admin: {
    title: string;
    intro: string;
    notice: string;
    keyTitle: string;
    keyLabel: string;
    keyPlaceholder: string;
    keySubmit: string;
    keyChecking: string;
    keyError: string;
    loadError: string;
    colorsTitle: string;
    colorsHelp: string;
    primaryColor: string;
    backgroundColor: string;
    cardColor: string;
    textColor: string;
    resetColors: string;
    overlayTitle: string;
    overlayHelp: string;
    overlayPlaceholder: string;
    imageTitle: string;
    imageHelp: string;
    imageChoose: string;
    imageCurrent: string;
    imageRemove: string;
    imageEmpty: string;
    imageTooBig: string;
    imageWrongType: string;
    imageError: string;
    saved: string;
    saveError: string;
    previewTitle: string;
    openLogin: string;
  };
  wizard: {
    title: string;
    intro: string;
    steps: Record<StepKey, { title: string; help: string }>;
    agePlaceholder: string;
    summaryTitle: string;
    summaryIntro: string;
    save: string;
    saving: string;
    savedTitle: string;
    savedBody: string;
    goHome: string;
    errors: {
      age: string;
      genres: string;
      company: string;
      contentLanguage: string;
      save: string;
    };
    labels: {
      language: string;
      age: string;
      contentLanguage: string;
      genres: string;
      documentaries: string;
      company: string;
      empty: string;
    };
  };
  options: {
    contentLanguage: Record<ContentLanguage, string>;
    genres: Record<Genre, string>;
    documentaries: Record<DocumentaryTopic, string>;
    company: Record<WatchingWith, string>;
  };
  home: {
    title: string;
    subtitle: string;
    searchLabel: string;
    searchPlaceholder: string;
    categories: { movies: string; series: string; documentaries: string; books: string };
    previewNote: string;
    comingSoon: string;
  };
  sidebar: {
    profileName: string;
    profileRole: string;
    menuLabel: string;
    home: string;
    profile: string;
    friends: string;
    activity: string;
    settingsLabel: string;
    supportLabel: string;
    signOut: string;
    openMenu: string;
    closeMenu: string;
    previewNote: string;
  };
  modules: {
    badge: string;
    profile: { title: string; body: string };
    friends: { title: string; body: string };
    activity: { title: string; body: string };
  };
  academy: {
    title: string;
    intro: string;
    lessons: Lesson[];
    anchorNote: string;
  };
  news: {
    title: string;
    intro: string;
    tags: { nuevo: string; mejora: string; correccion: string };
    items: NewsItem[];
  };
  help: {
    title: string;
    intro: string;
    steps: string[];
    adultNote: string;
  };
  notFound: { title: string; body: string; cta: string };
  footer: { note: string };
}

/** Los nombres de los idiomas se muestran siempre en su propio idioma. */
export const LANGUAGE_NAMES: Record<Lang, string> = {
  es: 'Castellano',
  ca: 'Català',
  en: 'English',
};
