// Ícones geométricos em linha (sem robôs/cérebros — brand book §05)
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'square', strokeLinejoin: 'miter' };

export const IconAutomation = () => (
  <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
    <rect x="4" y="8" width="12" height="10" {...S} />
    <rect x="32" y="8" width="12" height="10" {...S} />
    <rect x="18" y="30" width="12" height="10" {...S} />
    <path d="M16 13h16M38 18v6H24v6M10 18v6h14" {...S} className="ico-flow" />
  </svg>
);
export const IconIntelligence = () => (
  <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
    <path d="M24 5 42 15v18L24 43 6 33V15z" {...S} />
    <path d="M24 5v38M6 15l36 18M42 15 6 33" {...S} className="ico-flow" />
  </svg>
);
export const IconGeo = () => (
  <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
    <circle cx="21" cy="21" r="13" {...S} />
    <path d="m31 31 11 11" {...S} />
    <path d="M14 24l5-5 4 4 6-7" {...S} className="ico-flow" />
  </svg>
);
export const IconWeb = () => (
  <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
    <rect x="4" y="7" width="40" height="34" {...S} />
    <path d="M4 15h40" {...S} />
    <path d="M10 22h14v13H10zM30 22h8M30 28h8M30 34h5" {...S} className="ico-flow" />
  </svg>
);
export const Arrow = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);
