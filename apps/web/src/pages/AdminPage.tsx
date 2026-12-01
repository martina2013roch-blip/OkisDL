import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, CSSProperties, FormEvent } from 'react';
import { IMAGE_MAX_BYTES, LOGIN_SETTINGS_DEFAULTS, SUPPORTED_IMAGE_MIME_TYPES } from '@okisdl/types';
import type { LoginSettingsDto, LoginSettingsInput, SupportedImageMimeType } from '@okisdl/types';
import {
  ApiError,
  checkAdminKey,
  deleteLoginImage,
  fetchLoginSettings,
  updateLoginSettings,
  uploadLoginImage,
} from '../api/client';
import { LoginArtwork } from '../components/LoginArtwork';
import { Logo } from '../components/Logo';
import { useLang } from '../i18n/LangProvider';
import { getContrastColor } from '../lib/contrast';
import type { Route } from '../router';

const KEY_STORAGE = 'okisdl.adminKey';

type Status = 'idle' | 'saving' | 'saved' | 'error';

function toInput(settings: LoginSettingsDto): LoginSettingsInput {
  return {
    primaryColor: settings.primaryColor,
    backgroundColor: settings.backgroundColor,
    cardColor: settings.cardColor,
    textColor: settings.textColor,
    overlayText: settings.overlayText,
  };
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="admin-color">
      <span className="field-label">{label}</span>
      <span className="admin-color-controls">
        <input type="color" value={value} onChange={(event) => onChange(event.target.value)} />
        <code>{value}</code>
      </span>
    </label>
  );
}

export function AdminPage({ navigate }: { navigate: (route: Route) => void }) {
  const { m } = useLang();
  const [adminKey, setAdminKey] = useState(() => {
    try {
      return sessionStorage.getItem(KEY_STORAGE) ?? '';
    } catch {
      return '';
    }
  });
  const [keyDraft, setKeyDraft] = useState('');
  const [checkingKey, setCheckingKey] = useState(false);
  const [keyError, setKeyError] = useState(false);
  const [settings, setSettings] = useState<LoginSettingsDto | null>(null);
  const [form, setForm] = useState<LoginSettingsInput>({ ...LOGIN_SETTINGS_DEFAULTS });
  const [status, setStatus] = useState<Status>('idle');
  const [imageError, setImageError] = useState<string | null>(null);
  const [imageBusy, setImageBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!adminKey) {
      return;
    }

    let active = true;
    fetchLoginSettings()
      .then((loaded) => {
        if (!active) {
          return;
        }
        setSettings(loaded);
        setForm(toInput(loaded));
        setStatus('idle');
      })
      .catch(() => {
        if (active) {
          setStatus('error');
        }
      });

    return () => {
      active = false;
    };
  }, [adminKey]);

  function forgetKey(): void {
    try {
      sessionStorage.removeItem(KEY_STORAGE);
    } catch {
      // Da igual: la clave solo se guarda mientras la pestaña esté abierta.
    }
    setAdminKey('');
    setKeyError(true);
  }

  async function submitKey(event: FormEvent): Promise<void> {
    event.preventDefault();
    const candidate = keyDraft.trim();
    if (!candidate) {
      setKeyError(true);
      return;
    }

    setCheckingKey(true);
    setKeyError(false);
    try {
      await checkAdminKey(candidate);
      sessionStorage.setItem(KEY_STORAGE, candidate);
      setAdminKey(candidate);
      setKeyDraft('');
    } catch {
      setKeyError(true);
    } finally {
      setCheckingKey(false);
    }
  }

  function updateForm<K extends keyof LoginSettingsInput>(key: K, value: LoginSettingsInput[K]): void {
    setForm((previous) => ({ ...previous, [key]: value }));
    setStatus('idle');
  }

  async function save(): Promise<void> {
    setStatus('saving');
    try {
      const updated = await updateLoginSettings(form, adminKey);
      setSettings(updated);
      setForm(toInput(updated));
      setStatus('saved');
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        forgetKey();
        return;
      }
      setStatus('error');
    }
  }

  async function onFileChange(event: ChangeEvent<HTMLInputElement>): Promise<void> {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) {
      return;
    }

    if (!SUPPORTED_IMAGE_MIME_TYPES.includes(file.type as SupportedImageMimeType)) {
      setImageError(m.admin.imageWrongType);
      return;
    }
    if (file.size > IMAGE_MAX_BYTES) {
      setImageError(m.admin.imageTooBig);
      return;
    }

    setImageBusy(true);
    setImageError(null);
    try {
      const updated = await uploadLoginImage(file, adminKey);
      setSettings(updated);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        forgetKey();
        return;
      }
      setImageError(m.admin.imageError);
    } finally {
      setImageBusy(false);
    }
  }

  async function removeImage(): Promise<void> {
    setImageBusy(true);
    setImageError(null);
    try {
      const updated = await deleteLoginImage(adminKey);
      setSettings(updated);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        forgetKey();
        return;
      }
      setImageError(m.admin.imageError);
    } finally {
      setImageBusy(false);
    }
  }

  if (!adminKey) {
    return (
      <section className="card mx-auto max-w-lg">
        <h1>{m.admin.keyTitle}</h1>
        <p className="mt-2 text-sm text-muted">{m.admin.notice}</p>

        <form className="mt-5 space-y-4" onSubmit={(event) => void submitKey(event)}>
          <div>
            <label className="field-label" htmlFor="admin-key">
              {m.admin.keyLabel}
            </label>
            <input
              id="admin-key"
              type="password"
              className="input"
              autoComplete="current-password"
              placeholder={m.admin.keyPlaceholder}
              value={keyDraft}
              onChange={(event) => {
                setKeyDraft(event.target.value);
                setKeyError(false);
              }}
            />
          </div>

          {keyError && (
            <p role="alert" className="text-sm text-danger">
              {m.admin.keyError}
            </p>
          )}

          <button type="submit" className="btn btn-primary w-full" disabled={checkingKey}>
            {checkingKey ? m.admin.keyChecking : m.admin.keySubmit}
          </button>
        </form>
      </section>
    );
  }

  const overlayText = form.overlayText || m.login.overlayDefault;
  const previewStyle = {
    '--login-background': form.backgroundColor,
    '--login-card': form.cardColor,
    '--login-text': form.textColor,
    '--login-primary': form.primaryColor,
    '--login-on-primary': getContrastColor(form.primaryColor),
  } as CSSProperties;
  const imageUrl = settings?.hasImage
    ? `/api/login-settings/image?v=${encodeURIComponent(settings.updatedAt)}`
    : null;

  return (
    <div className="space-y-6">
      <header>
        <h1>{m.admin.title}</h1>
        <p className="mt-2 text-muted">{m.admin.intro}</p>
      </header>

      <p className="admin-notice">{m.admin.notice}</p>

      <div className="admin-grid">
        <section className="card space-y-6">
          <div>
            <h2>{m.admin.colorsTitle}</h2>
            <p className="mt-1 text-sm text-muted">{m.admin.colorsHelp}</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <ColorField
                label={m.admin.primaryColor}
                value={form.primaryColor}
                onChange={(value) => updateForm('primaryColor', value)}
              />
              <ColorField
                label={m.admin.backgroundColor}
                value={form.backgroundColor}
                onChange={(value) => updateForm('backgroundColor', value)}
              />
              <ColorField
                label={m.admin.cardColor}
                value={form.cardColor}
                onChange={(value) => updateForm('cardColor', value)}
              />
              <ColorField
                label={m.admin.textColor}
                value={form.textColor}
                onChange={(value) => updateForm('textColor', value)}
              />
            </div>
            <button
              type="button"
              className="btn btn-secondary mt-4"
              onClick={() => {
                setForm({ ...LOGIN_SETTINGS_DEFAULTS });
                setStatus('idle');
              }}
            >
              {m.admin.resetColors}
            </button>
          </div>

          <div>
            <h2>{m.admin.overlayTitle}</h2>
            <p className="mt-1 text-sm text-muted">{m.admin.overlayHelp}</p>
            <textarea
              className="input mt-3 min-h-20"
              maxLength={60}
              rows={2}
              placeholder={m.admin.overlayPlaceholder}
              value={form.overlayText}
              onChange={(event) => updateForm('overlayText', event.target.value)}
            />
          </div>

          <div>
            <h2>{m.admin.imageTitle}</h2>
            <p className="mt-1 text-sm text-muted">{m.admin.imageHelp}</p>
            <p className="mt-2 text-sm">
              {settings?.hasImage ? m.admin.imageCurrent : m.admin.imageEmpty}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => fileInputRef.current?.click()}
                disabled={imageBusy}
              >
                {m.admin.imageChoose}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                tabIndex={-1}
                accept="image/png,image/jpeg,image/webp"
                onChange={(event) => void onFileChange(event)}
                disabled={imageBusy}
              />
              {settings?.hasImage && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => void removeImage()}
                  disabled={imageBusy}
                >
                  {m.admin.imageRemove}
                </button>
              )}
            </div>
            {imageError && (
              <p role="alert" className="mt-2 text-sm text-danger">
                {imageError}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => void save()}
              disabled={status === 'saving'}
            >
              {status === 'saving' ? m.common.saving : m.common.save}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('login')}>
              {m.admin.openLogin}
            </button>
          </div>

          {status === 'saved' && (
            <p role="status" className="text-sm text-success">
              {m.admin.saved}
            </p>
          )}
          {status === 'error' && (
            <p role="alert" className="text-sm text-danger">
              {m.admin.saveError}
            </p>
          )}
        </section>

        <section>
          <h2>{m.admin.previewTitle}</h2>
          <div className="login-shell admin-preview mt-3" style={previewStyle}>
            <div className="login-card">
              <div className="login-media">
                {imageUrl ? (
                  <img className="login-media-image" src={imageUrl} alt="" />
                ) : (
                  <LoginArtwork />
                )}
                <p className="login-media-text">{overlayText}</p>
              </div>
              <div className="login-side">
                <div className="login-brand">
                  <Logo className="h-7 w-7" />
                  <span>{m.app.name}</span>
                </div>
                <p className="login-title login-preview-title">{m.login.title}</p>
                <button type="button" className="login-button" disabled>
                  {m.login.submit}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
