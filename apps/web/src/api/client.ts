import type {
  LoginSettingsDto,
  LoginSettingsInput,
  OnboardingAnswers,
  OnboardingDraftResponse,
} from '@okisdl/types';

/** Error con el código HTTP para distinguir, por ejemplo, una clave incorrecta. */
export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function readJson<T>(response: Response): Promise<T> {
  return (await response.json()) as T;
}

/** Las peticiones usan la ruta relativa /api: en desarrollo la resuelve Vite y en producción Nginx. */
export async function createOnboardingDraft(
  answers: OnboardingAnswers,
): Promise<OnboardingDraftResponse> {
  const response = await fetch('/api/onboarding/drafts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(answers),
  });

  if (!response.ok) {
    throw new ApiError(response.status, `La API respondió con el estado ${response.status}`);
  }

  return readJson<OnboardingDraftResponse>(response);
}

export async function fetchLoginSettings(): Promise<LoginSettingsDto> {
  const response = await fetch('/api/login-settings');
  if (!response.ok) {
    throw new ApiError(response.status, 'No se pudieron leer los ajustes del login');
  }
  return readJson<LoginSettingsDto>(response);
}

export async function checkAdminKey(adminKey: string): Promise<void> {
  const response = await fetch('/api/login-settings/admin-check', {
    headers: { 'x-admin-key': adminKey },
  });
  if (!response.ok) {
    throw new ApiError(response.status, 'Clave de administración no válida');
  }
}

export async function updateLoginSettings(
  input: LoginSettingsInput,
  adminKey: string,
): Promise<LoginSettingsDto> {
  const response = await fetch('/api/login-settings', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    throw new ApiError(response.status, 'No se pudieron guardar los ajustes');
  }
  return readJson<LoginSettingsDto>(response);
}

export async function uploadLoginImage(
  file: File,
  adminKey: string,
): Promise<LoginSettingsDto> {
  const body = new FormData();
  body.append('image', file);

  const response = await fetch('/api/login-settings/image', {
    method: 'POST',
    headers: { 'x-admin-key': adminKey },
    body,
  });
  if (!response.ok) {
    throw new ApiError(response.status, 'No se pudo subir la imagen');
  }
  return readJson<LoginSettingsDto>(response);
}

export async function deleteLoginImage(adminKey: string): Promise<LoginSettingsDto> {
  const response = await fetch('/api/login-settings/image', {
    method: 'DELETE',
    headers: { 'x-admin-key': adminKey },
  });
  if (!response.ok) {
    throw new ApiError(response.status, 'No se pudo quitar la imagen');
  }
  return readJson<LoginSettingsDto>(response);
}
