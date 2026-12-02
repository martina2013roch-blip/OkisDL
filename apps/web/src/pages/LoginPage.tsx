import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { LOGIN_SETTINGS_DEFAULTS } from '@okisdl/types';
import type { LoginSettingsDto } from '@okisdl/types';
import { fetchLoginSettings } from '../api/client';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { LoginArtwork } from '../components/LoginArtwork';
import { Logo } from '../components/Logo';
import { useLang } from '../i18n/LangProvider';
import { getContrastColor } from '../lib/contrast';
import type { Route } from '../router';

const INITIAL_SETTINGS: LoginSettingsDto = {
  ...LOGIN_SETTINGS_DEFAULTS,
  hasImage: false,
  updatedAt: '',
};

export function LoginPage({ navigate }: { navigate: (route: Route) => void }) {
  const { m } = useLang();
  const [settings, setSettings] = useState<LoginSettingsDto>(INITIAL_SETTINGS);
  const [showNotice, setShowNotice] = useState(false);

  useEffect(() => {
    let active = true;
    fetchLoginSettings()
      .then((loaded) => {
        if (active) {
          setSettings(loaded);
        }
      })
      .catch(() => {
        // Si el servidor no responde, se usan los colores de fábrica.
      });
    return () => {
      active = false;
    };
  }, []);

  const overlayText = settings.overlayText || m.login.overlayDefault;
  const style = {
    '--login-background': settings.backgroundColor,
    '--login-card': settings.cardColor,
    '--login-text': settings.textColor,
    '--login-primary': settings.primaryColor,
    '--login-on-primary': getContrastColor(settings.primaryColor),
  } as CSSProperties;

  const imageUrl = settings.hasImage
    ? `/api/login-settings/image?v=${encodeURIComponent(settings.updatedAt)}`
    : null;

  return (
    <div className="login-shell" style={style}>
      <div className="login-controls">
        <LanguageSwitcher variant="login" />
      </div>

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
            <Logo className="h-8 w-8" />
            <span>{m.app.name}</span>
          </div>

          <h1 className="login-title">{m.login.title}</h1>
          <p className="login-subtitle">{m.login.subtitle}</p>

          <form
            data-tour="login-form"
            className="login-form"
            onSubmit={(event) => {
              event.preventDefault();
              // Vista previa: todavía no hay cuentas reales, así que no se guarda ninguna sesión.
              navigate('home');
            }}
          >
            <div>
              <label className="login-label" htmlFor="login-email">
                {m.login.emailLabel}
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                className="login-input"
                autoComplete="email"
                placeholder={m.login.emailPlaceholder}
              />
            </div>

            <div>
              <label className="login-label" htmlFor="login-password">
                {m.login.passwordLabel}
              </label>
              <input
                id="login-password"
                name="password"
                type="password"
                className="login-input"
                autoComplete="current-password"
                placeholder={m.login.passwordPlaceholder}
              />
            </div>

            <div className="login-row">
              <label className="login-check">
                <input type="checkbox" name="remember" />
                <span>{m.login.remember}</span>
              </label>
              <button type="button" className="login-link" onClick={() => setShowNotice(true)}>
                {m.login.forgot}
              </button>
            </div>

            <button type="submit" className="login-button">
              {m.login.submit}
            </button>
          </form>

          {showNotice && (
            <div role="status" className="login-notice">
              <p className="font-semibold">{m.login.noticeTitle}</p>
              <p className="mt-1">{m.login.noticeBody}</p>
            </div>
          )}

          <p className="login-signup">
            {m.login.noAccount}{' '}
            <button type="button" className="login-link" onClick={() => setShowNotice(true)}>
              {m.login.signUp}
            </button>
          </p>
        </div>
      </div>

      <div className="login-bottom">
        <span className="badge">{m.login.previewBadge}</span>
        <button type="button" className="login-link" onClick={() => navigate('wizard')}>
          {m.login.previewCta}
        </button>
      </div>
    </div>
  );
}
