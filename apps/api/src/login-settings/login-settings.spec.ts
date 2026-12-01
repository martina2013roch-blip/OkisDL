import { detectImageMimeType, validateLoginSettingsInput } from '@okisdl/types';

const validSettings = {
  primaryColor: '#111827',
  backgroundColor: '#cfe3f2',
  cardColor: '#ffffff',
  textColor: '#111111',
  overlayText: 'Guarda. Puntúa. Comparte.',
};

describe('validateLoginSettingsInput', () => {
  it('acepta ajustes correctos', () => {
    expect(validateLoginSettingsInput(validSettings).ok).toBe(true);
  });

  it('acepta el texto de la imagen vacío', () => {
    expect(validateLoginSettingsInput({ ...validSettings, overlayText: '' }).ok).toBe(true);
  });

  it('rechaza colores que no son hexadecimales', () => {
    expect(validateLoginSettingsInput({ ...validSettings, primaryColor: 'rojo' }).ok).toBe(false);
    expect(validateLoginSettingsInput({ ...validSettings, backgroundColor: '#fff' }).ok).toBe(false);
  });

  it('rechaza textos demasiado largos o con más de dos líneas', () => {
    expect(validateLoginSettingsInput({ ...validSettings, overlayText: 'x'.repeat(61) }).ok).toBe(
      false,
    );
    expect(
      validateLoginSettingsInput({ ...validSettings, overlayText: 'una\ndos\ntres' }).ok,
    ).toBe(false);
  });

  it('rechaza un cuerpo que no es un objeto', () => {
    expect(validateLoginSettingsInput(null).ok).toBe(false);
    expect(validateLoginSettingsInput([]).ok).toBe(false);
  });
});

describe('detectImageMimeType', () => {
  it('reconoce PNG, JPEG y WebP', () => {
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
    const webp = new Uint8Array([
      0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
    ]);

    expect(detectImageMimeType(png)).toBe('image/png');
    expect(detectImageMimeType(jpeg)).toBe('image/jpeg');
    expect(detectImageMimeType(webp)).toBe('image/webp');
  });

  it('rechaza archivos que no son imágenes permitidas', () => {
    const text = new TextEncoder().encode('esto no es una imagen');
    expect(detectImageMimeType(text)).toBeNull();
    expect(detectImageMimeType(new Uint8Array([]))).toBeNull();
  });
});
