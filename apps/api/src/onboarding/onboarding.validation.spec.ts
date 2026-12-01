import { validateOnboardingAnswers } from '@okisdl/types';

const validAnswers = {
  uiLanguage: 'es',
  age: 13,
  contentLanguage: 'es',
  genres: ['comedia', 'aventura'],
  documentaryTopics: ['ciencia'],
  watchingWith: ['amigas'],
};

describe('validateOnboardingAnswers', () => {
  it('acepta respuestas correctas', () => {
    const result = validateOnboardingAnswers(validAnswers);
    expect(result.ok).toBe(true);
  });

  it('acepta documentales vacíos porque la pregunta es opcional', () => {
    const result = validateOnboardingAnswers({ ...validAnswers, documentaryTopics: [] });
    expect(result.ok).toBe(true);
  });

  it('rechaza una edad fuera de rango', () => {
    expect(validateOnboardingAnswers({ ...validAnswers, age: 3 }).ok).toBe(false);
    expect(validateOnboardingAnswers({ ...validAnswers, age: 999 }).ok).toBe(false);
  });

  it('rechaza una edad que no es un número entero', () => {
    expect(validateOnboardingAnswers({ ...validAnswers, age: '13' }).ok).toBe(false);
    expect(validateOnboardingAnswers({ ...validAnswers, age: 13.5 }).ok).toBe(false);
  });

  it('rechaza listas vacías u obligatorias sin valor', () => {
    expect(validateOnboardingAnswers({ ...validAnswers, genres: [] }).ok).toBe(false);
    expect(validateOnboardingAnswers({ ...validAnswers, watchingWith: [] }).ok).toBe(false);
  });

  it('rechaza valores desconocidos y repetidos', () => {
    expect(validateOnboardingAnswers({ ...validAnswers, genres: ['otro'] }).ok).toBe(false);
    expect(
      validateOnboardingAnswers({ ...validAnswers, genres: ['comedia', 'comedia'] }).ok,
    ).toBe(false);
  });

  it('rechaza un cuerpo que no es un objeto', () => {
    expect(validateOnboardingAnswers(null).ok).toBe(false);
    expect(validateOnboardingAnswers([]).ok).toBe(false);
    expect(validateOnboardingAnswers('texto').ok).toBe(false);
  });
});
