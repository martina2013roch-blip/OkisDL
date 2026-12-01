import { useState } from 'react';
import {
  CONTENT_LANGUAGES,
  DOCUMENTARY_TOPICS,
  GENRES,
  ONBOARDING_RULES,
  UI_LANGUAGES,
  WATCHING_WITH,
  validateOnboardingAnswers,
} from '@okisdl/types';
import type {
  ContentLanguage,
  DocumentaryTopic,
  Genre,
  UiLanguage,
  WatchingWith,
} from '@okisdl/types';
import { createOnboardingDraft } from '../api/client';
import { ChipGroup } from '../components/ChipGroup';
import { useLang } from '../i18n/LangProvider';
import { LANGUAGE_NAMES } from '../i18n/messages';
import type { StepKey } from '../i18n/messages';
import type { Route } from '../router';

const STEPS: StepKey[] = [
  'language',
  'age',
  'contentLanguage',
  'genres',
  'documentaries',
  'company',
];

interface AnswersDraft {
  uiLanguage: UiLanguage;
  age: string;
  contentLanguage: ContentLanguage | null;
  genres: Genre[];
  documentaryTopics: DocumentaryTopic[];
  watchingWith: WatchingWith[];
}

function toggleInList<T extends string>(list: T[], value: T, max: number): T[] {
  if (list.includes(value)) {
    return list.filter((item) => item !== value);
  }
  if (list.length >= max) {
    return list;
  }
  return [...list, value];
}

export function OnboardingPage({ navigate }: { navigate: (route: Route) => void }) {
  const { m, lang } = useLang();
  const [view, setView] = useState<'steps' | 'summary' | 'saved'>('steps');
  const [stepIndex, setStepIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [answers, setAnswers] = useState<AnswersDraft>(() => ({
    uiLanguage: lang,
    age: '',
    contentLanguage: null,
    genres: [],
    documentaryTopics: [],
    watchingWith: [],
  }));

  function update<K extends keyof AnswersDraft>(key: K, value: AnswersDraft[K]): void {
    setAnswers((previous) => ({ ...previous, [key]: value }));
    setError(null);
  }

  function validateCurrentStep(): string | null {
    const key = STEPS[stepIndex];
    if (key === 'contentLanguage' && !answers.contentLanguage) {
      return m.wizard.errors.contentLanguage;
    }
    if (key === 'age') {
      const age = Number(answers.age);
      if (
        !answers.age.trim() ||
        !Number.isInteger(age) ||
        age < ONBOARDING_RULES.ageMin ||
        age > ONBOARDING_RULES.ageMax
      ) {
        return m.wizard.errors.age;
      }
    }
    if (key === 'genres' && answers.genres.length < ONBOARDING_RULES.genresMin) {
      return m.wizard.errors.genres;
    }
    if (key === 'company' && answers.watchingWith.length < ONBOARDING_RULES.companyMin) {
      return m.wizard.errors.company;
    }
    return null;
  }

  function goNext(): void {
    const problem = validateCurrentStep();
    if (problem) {
      setError(problem);
      return;
    }
    if (stepIndex === STEPS.length - 1) {
      setView('summary');
      setError(null);
      return;
    }
    setStepIndex((index) => index + 1);
    setError(null);
  }

  function goBack(): void {
    setError(null);
    if (view === 'summary') {
      setView('steps');
      return;
    }
    if (stepIndex === 0) {
      navigate('login');
      return;
    }
    setStepIndex((index) => index - 1);
  }

  async function save(): Promise<void> {
    if (!answers.contentLanguage) {
      setSaveError(m.wizard.errors.contentLanguage);
      return;
    }

    const candidate = {
      uiLanguage: answers.uiLanguage,
      age: Number(answers.age),
      contentLanguage: answers.contentLanguage,
      genres: answers.genres,
      documentaryTopics: answers.documentaryTopics,
      watchingWith: answers.watchingWith,
    };

    const checked = validateOnboardingAnswers(candidate);
    if (!checked.ok) {
      setSaveError(m.wizard.errors.save);
      return;
    }

    setSaving(true);
    setSaveError(null);
    try {
      await createOnboardingDraft(checked.value);
      setView('saved');
    } catch {
      setSaveError(m.wizard.errors.save);
    } finally {
      setSaving(false);
    }
  }

  const genreOptions = GENRES.map((id) => ({ id, label: m.options.genres[id] }));
  const documentaryOptions = DOCUMENTARY_TOPICS.map((id) => ({
    id,
    label: m.options.documentaries[id],
  }));
  const companyOptions = WATCHING_WITH.map((id) => ({ id, label: m.options.company[id] }));
  const contentLanguageOptions = CONTENT_LANGUAGES.map((id) => ({
    id,
    label: m.options.contentLanguage[id],
  }));

  if (view === 'saved') {
    return (
      <section className="card mx-auto max-w-xl text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface-2 text-success">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8"
          >
            <path d="m4 12.5 5 5L20 6.5" />
          </svg>
        </div>
        <h1 className="mt-4">{m.wizard.savedTitle}</h1>
        <p className="mt-2 text-muted">{m.wizard.savedBody}</p>
        <button type="button" className="btn btn-primary mt-6" onClick={() => navigate('home')}>
          {m.wizard.goHome}
        </button>
      </section>
    );
  }

  if (view === 'summary') {
    const rows = [
      { label: m.wizard.labels.language, value: LANGUAGE_NAMES[answers.uiLanguage] },
      { label: m.wizard.labels.age, value: answers.age },
      {
        label: m.wizard.labels.contentLanguage,
        value: answers.contentLanguage
          ? m.options.contentLanguage[answers.contentLanguage]
          : m.wizard.labels.empty,
      },
      {
        label: m.wizard.labels.genres,
        value: answers.genres.length
          ? answers.genres.map((genre) => m.options.genres[genre]).join(', ')
          : m.wizard.labels.empty,
      },
      {
        label: m.wizard.labels.documentaries,
        value: answers.documentaryTopics.length
          ? answers.documentaryTopics.map((topic) => m.options.documentaries[topic]).join(', ')
          : m.wizard.labels.empty,
      },
      {
        label: m.wizard.labels.company,
        value: answers.watchingWith.length
          ? answers.watchingWith.map((who) => m.options.company[who]).join(', ')
          : m.wizard.labels.empty,
      },
    ];

    return (
      <section className="card mx-auto max-w-2xl">
        <h1>{m.wizard.summaryTitle}</h1>
        <p className="mt-2 text-muted">{m.wizard.summaryIntro}</p>

        <dl className="mt-6 divide-y divide-border rounded-xl border border-border">
          {rows.map((row) => (
            <div key={row.label} className="flex flex-wrap items-baseline gap-2 px-4 py-3">
              <dt className="text-sm font-semibold text-muted">{row.label}</dt>
              <dd className="ml-auto text-right font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>

        {saveError && (
          <p role="alert" className="mt-4 rounded-xl border border-border bg-surface-2 p-3 text-sm text-danger">
            {saveError}
          </p>
        )}

        <div className="mt-6 flex flex-wrap justify-between gap-3">
          <button type="button" className="btn btn-secondary" onClick={goBack}>
            {m.common.back}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => void save()}
            disabled={saving}
          >
            {saving ? m.wizard.saving : m.wizard.save}
          </button>
        </div>
      </section>
    );
  }

  const currentStep = STEPS[stepIndex];
  const stepText = m.wizard.steps[currentStep];

  return (
    <section className="card mx-auto max-w-2xl">
      <h1>{m.wizard.title}</h1>
      <p className="mt-2 text-muted">{m.wizard.intro}</p>

      <div className="mt-6" data-tour="wizard-progress">
        <p className="text-sm font-semibold text-muted">
          {m.common.step(stepIndex + 1, STEPS.length)}
        </p>
        <div
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-valuenow={stepIndex + 1}
          aria-label={m.common.step(stepIndex + 1, STEPS.length)}
          className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface-2"
        >
          <div
            className="h-full rounded-full bg-brand transition-all"
            style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="mt-6" data-tour="wizard-options">
        <h2>{stepText.title}</h2>
        <p className="mt-1 text-sm text-muted">{stepText.help}</p>

        <div className="mt-4">
          {currentStep === 'language' && (
            <ChipGroup
              label={stepText.title}
              options={UI_LANGUAGES.map((id) => ({ id, label: LANGUAGE_NAMES[id] }))}
              selected={[answers.uiLanguage]}
              onToggle={(id) => update('uiLanguage', id as UiLanguage)}
            />
          )}

          {currentStep === 'age' && (
            <div>
              <label className="field-label" htmlFor="wizard-age">
                {stepText.title}
              </label>
              <input
                id="wizard-age"
                className="input max-w-xs"
                type="number"
                inputMode="numeric"
                min={ONBOARDING_RULES.ageMin}
                max={ONBOARDING_RULES.ageMax}
                value={answers.age}
                placeholder={m.wizard.agePlaceholder}
                onChange={(event) => update('age', event.target.value)}
              />
            </div>
          )}

          {currentStep === 'contentLanguage' && (
            <ChipGroup
              label={stepText.title}
              options={contentLanguageOptions}
              selected={answers.contentLanguage ? [answers.contentLanguage] : []}
              onToggle={(id) => update('contentLanguage', id as ContentLanguage)}
            />
          )}

          {currentStep === 'genres' && (
            <ChipGroup
              label={stepText.title}
              options={genreOptions}
              selected={answers.genres}
              onToggle={(id) =>
                update(
                  'genres',
                  toggleInList(answers.genres, id as Genre, ONBOARDING_RULES.genresMax),
                )
              }
            />
          )}

          {currentStep === 'documentaries' && (
            <ChipGroup
              label={stepText.title}
              options={documentaryOptions}
              selected={answers.documentaryTopics}
              onToggle={(id) =>
                update(
                  'documentaryTopics',
                  toggleInList(
                    answers.documentaryTopics,
                    id as DocumentaryTopic,
                    ONBOARDING_RULES.documentariesMax,
                  ),
                )
              }
            />
          )}

          {currentStep === 'company' && (
            <ChipGroup
              label={stepText.title}
              options={companyOptions}
              selected={answers.watchingWith}
              onToggle={(id) =>
                update(
                  'watchingWith',
                  toggleInList(answers.watchingWith, id as WatchingWith, ONBOARDING_RULES.companyMax),
                )
              }
            />
          )}
        </div>

        {currentStep === 'documentaries' && (
          <p className="mt-3 text-sm text-muted">{m.common.optional}</p>
        )}

        {error && (
          <p role="alert" className="mt-4 rounded-xl border border-border bg-surface-2 p-3 text-sm text-danger">
            {error}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap justify-between gap-3">
        <button type="button" className="btn btn-secondary" onClick={goBack}>
          {m.common.back}
        </button>
        <button type="button" className="btn btn-primary" onClick={goNext}>
          {stepIndex === STEPS.length - 1 ? m.common.finish : m.common.next}
        </button>
      </div>
    </section>
  );
}
