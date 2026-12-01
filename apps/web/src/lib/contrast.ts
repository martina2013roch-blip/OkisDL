const HEX_PATTERN = /^#[0-9a-fA-F]{6}$/;

/**
 * Elige blanco o casi negro para que el texto se lea bien encima del color dado.
 * Se usa en el botón del login, que toma su color de la administración.
 */
export function getContrastColor(hexColor: string): '#ffffff' | '#111111' {
  if (!HEX_PATTERN.test(hexColor)) {
    return '#111111';
  }

  const value = hexColor.slice(1);
  const red = Number.parseInt(value.slice(0, 2), 16);
  const green = Number.parseInt(value.slice(2, 4), 16);
  const blue = Number.parseInt(value.slice(4, 6), 16);
  const luminance = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;

  return luminance > 0.6 ? '#111111' : '#ffffff';
}
