/**
 * Ilustración de fábrica del login: cielo, nubes y colinas.
 * Es un dibujo propio de OkisDL. Los colores viven en tokens.css.
 */
export function LoginArtwork() {
  return (
    <svg
      className="login-media-art"
      viewBox="0 0 600 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="okisdl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--art-sky-top)" />
          <stop offset="100%" stopColor="var(--art-sky-bottom)" />
        </linearGradient>
      </defs>

      <rect width="600" height="800" fill="url(#okisdl-sky)" />
      <circle cx="460" cy="140" r="64" fill="var(--art-sun)" opacity="0.75" />

      <g fill="var(--art-cloud)" opacity="0.95">
        <ellipse cx="150" cy="210" rx="120" ry="46" />
        <ellipse cx="235" cy="180" rx="74" ry="38" />
        <ellipse cx="80" cy="185" rx="58" ry="30" />
        <ellipse cx="470" cy="330" rx="100" ry="38" />
        <ellipse cx="540" cy="305" rx="58" ry="28" />
        <ellipse cx="300" cy="470" rx="80" ry="28" opacity="0.8" />
      </g>

      <ellipse cx="300" cy="860" rx="470" ry="170" fill="var(--art-hill)" />
      <ellipse cx="120" cy="890" rx="320" ry="150" fill="var(--art-hill-2)" opacity="0.85" />

      <g fill="var(--art-star)">
        <path d="m330 360 6 14 15 2-11 11 3 15-13-7-14 7 3-15-11-11 15-2z" />
        <path d="m430 430 4 10 11 2-8 8 2 11-9-5-10 5 2-11-8-8 11-2z" opacity="0.8" />
      </g>
    </svg>
  );
}
