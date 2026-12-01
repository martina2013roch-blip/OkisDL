/**
 * Catálogos y validación del wizard de bienvenida.
 *
 * Este archivo es la única fuente de verdad: la web y la API usan las mismas
 * listas y la misma validación para que no puedan contradecirse.
 */
export const UI_LANGUAGES = ['es', 'ca', 'en'] as const;
export type UiLanguage = (typeof UI_LANGUAGES)[number];

export const CONTENT_LANGUAGES = ['es', 'ca', 'en', 'original'] as const;
export type ContentLanguage = (typeof CONTENT_LANGUAGES)[number];

export const GENRES = [
  'accion',
  'comedia',
  'drama',
  'terror',
  'ciencia-ficcion',
  'fantasia',
  'romance',
  'animacion',
  'misterio',
  'aventura',
  'musical',
  'documental',
] as const;
export type Genre = (typeof GENRES)[number];

export const DOCUMENTARY_TOPICS = [
  'historia',
  'musica',
  'ciencia',
  'naturaleza',
  'tecnologia',
  'arte',
  'deporte',
  'viajes',
] as const;
export type DocumentaryTopic = (typeof DOCUMENTARY_TOPICS)[number];

export const WATCHING_WITH = ['sola', 'amigas', 'familia', 'varias'] as const;
export type WatchingWith = (typeof WATCHING_WITH)[number];

export const ONBOARDING_RULES = {
  ageMin: 10,
  ageMax: 120,
  genresMin: 1,
  genresMax: 6,
  documentariesMax: 8,
  companyMin: 1,
  companyMax: 4,
} as const;

export interface OnboardingAnswers {
  uiLanguage: UiLanguage;
  age: number;
  contentLanguage: ContentLanguage;
  genres: Genre[];
  documentaryTopics: DocumentaryTopic[];
  watchingWith: WatchingWith[];
}

export interface ValidationIssue {
  field: keyof OnboardingAnswers | 'body';
  code: string;
}

export type ValidationResult =
  | { ok: true; value: OnboardingAnswers }
  | { ok: false; issues: ValidationIssue[] };

function isOneOf<T extends string>(allowed: readonly T[], value: unknown): value is T {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value);
}

/** Devuelve la lista sin repetidos, o null si hay valores desconocidos o duplicados. */
function parseList<T extends string>(allowed: readonly T[], value: unknown): T[] | null {
  if (!Array.isArray(value)) {
    return null;
  }
  const result: T[] = [];
  for (const item of value) {
    if (!isOneOf(allowed, item) || result.includes(item)) {
      return null;
    }
    result.push(item);
  }
  return result;
}

export function validateOnboardingAnswers(input: unknown): ValidationResult {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return { ok: false, issues: [{ field: 'body', code: 'not_an_object' }] };
  }

  const raw = input as Record<string, unknown>;
  const issues: ValidationIssue[] = [];

  const uiLanguage = isOneOf(UI_LANGUAGES, raw.uiLanguage) ? raw.uiLanguage : null;
  if (!uiLanguage) {
    issues.push({ field: 'uiLanguage', code: 'invalid_value' });
  }

  const age = typeof raw.age === 'number' && Number.isInteger(raw.age) ? raw.age : null;
  if (age === null || age < ONBOARDING_RULES.ageMin || age > ONBOARDING_RULES.ageMax) {
    issues.push({ field: 'age', code: 'out_of_range' });
  }

  const contentLanguage = isOneOf(CONTENT_LANGUAGES, raw.contentLanguage)
    ? raw.contentLanguage
    : null;
  if (!contentLanguage) {
    issues.push({ field: 'contentLanguage', code: 'invalid_value' });
  }

  const genres = parseList(GENRES, raw.genres);
  if (
    !genres ||
    genres.length < ONBOARDING_RULES.genresMin ||
    genres.length > ONBOARDING_RULES.genresMax
  ) {
    issues.push({ field: 'genres', code: 'out_of_range' });
  }

  const documentaryTopics = parseList(DOCUMENTARY_TOPICS, raw.documentaryTopics);
  if (!documentaryTopics || documentaryTopics.length > ONBOARDING_RULES.documentariesMax) {
    issues.push({ field: 'documentaryTopics', code: 'invalid_value' });
  }

  const watchingWith = parseList(WATCHING_WITH, raw.watchingWith);
  if (
    !watchingWith ||
    watchingWith.length < ONBOARDING_RULES.companyMin ||
    watchingWith.length > ONBOARDING_RULES.companyMax
  ) {
    issues.push({ field: 'watchingWith', code: 'out_of_range' });
  }

  if (
    issues.length > 0 ||
    !uiLanguage ||
    age === null ||
    !contentLanguage ||
    !genres ||
    !documentaryTopics ||
    !watchingWith
  ) {
    return { ok: false, issues: issues.length > 0 ? issues : [{ field: 'body', code: 'invalid' }] };
  }

  return {
    ok: true,
    value: {
      uiLanguage,
      age,
      contentLanguage,
      genres,
      documentaryTopics,
      watchingWith,
    },
  };
}
