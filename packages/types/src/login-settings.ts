/**
 * Ajustes del login y validaciones compartidas entre web y API.
 *
 * La zona de administración guarda estos valores en el servidor, así que
 * cualquier persona que abra OkisDL ve el mismo diseño.
 */

export const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;

export const IMAGE_MAX_BYTES = 2 * 1024 * 1024;

export const SUPPORTED_IMAGE_MIME_TYPES = ['image/png', 'image/jpeg', 'image/webp'] as const;
export type SupportedImageMimeType = (typeof SUPPORTED_IMAGE_MIME_TYPES)[number];

export const OVERLAY_TEXT_MAX_LENGTH = 60;

export interface LoginSettingsDto {
  primaryColor: string;
  backgroundColor: string;
  cardColor: string;
  textColor: string;
  /** Texto encima de la imagen. Si está vacío, la web usa el texto traducido. */
  overlayText: string;
  hasImage: boolean;
  updatedAt: string;
}

export interface LoginSettingsInput {
  primaryColor: string;
  backgroundColor: string;
  cardColor: string;
  textColor: string;
  overlayText: string;
}

export const LOGIN_SETTINGS_DEFAULTS: LoginSettingsInput = {
  primaryColor: '#111827',
  backgroundColor: '#cfe3f2',
  cardColor: '#ffffff',
  textColor: '#111111',
  overlayText: '',
};

export function isValidHexColor(value: unknown): value is string {
  return typeof value === 'string' && HEX_COLOR_PATTERN.test(value);
}

export interface SettingsIssue {
  field: string;
  code: string;
}

export type LoginSettingsValidation =
  | { ok: true; value: LoginSettingsInput }
  | { ok: false; issues: SettingsIssue[] };

export function validateLoginSettingsInput(input: unknown): LoginSettingsValidation {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return { ok: false, issues: [{ field: 'body', code: 'not_an_object' }] };
  }

  const raw = input as Record<string, unknown>;
  const issues: SettingsIssue[] = [];

  const colorKeys: (keyof LoginSettingsInput)[] = [
    'primaryColor',
    'backgroundColor',
    'cardColor',
    'textColor',
  ];
  for (const key of colorKeys) {
    if (!isValidHexColor(raw[key])) {
      issues.push({ field: key, code: 'invalid_color' });
    }
  }

  let overlayText = '';
  if (raw.overlayText !== undefined) {
    if (typeof raw.overlayText !== 'string') {
      issues.push({ field: 'overlayText', code: 'invalid_text' });
    } else {
      overlayText = raw.overlayText.trim();
      if (overlayText.length > OVERLAY_TEXT_MAX_LENGTH) {
        issues.push({ field: 'overlayText', code: 'too_long' });
      }
      if (overlayText.split('\n').length > 2) {
        issues.push({ field: 'overlayText', code: 'too_many_lines' });
      }
    }
  }

  if (issues.length > 0) {
    return { ok: false, issues };
  }

  return {
    ok: true,
    value: {
      primaryColor: raw.primaryColor as string,
      backgroundColor: raw.backgroundColor as string,
      cardColor: raw.cardColor as string,
      textColor: raw.textColor as string,
      overlayText,
    },
  };
}

/**
 * Detecta el tipo real de una imagen mirando sus primeros bytes.
 * No nos fiamos del tipo que dice el navegador.
 */
export function detectImageMimeType(data: Uint8Array): SupportedImageMimeType | null {
  const isPng =
    data.length >= 8 &&
    data[0] === 0x89 &&
    data[1] === 0x50 &&
    data[2] === 0x4e &&
    data[3] === 0x47 &&
    data[4] === 0x0d &&
    data[5] === 0x0a &&
    data[6] === 0x1a &&
    data[7] === 0x0a;
  if (isPng) {
    return 'image/png';
  }

  const isJpeg = data.length >= 3 && data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff;
  if (isJpeg) {
    return 'image/jpeg';
  }

  const isWebp =
    data.length >= 12 &&
    data[0] === 0x52 &&
    data[1] === 0x49 &&
    data[2] === 0x46 &&
    data[3] === 0x46 &&
    data[8] === 0x57 &&
    data[9] === 0x45 &&
    data[10] === 0x42 &&
    data[11] === 0x50;
  if (isWebp) {
    return 'image/webp';
  }

  return null;
}
