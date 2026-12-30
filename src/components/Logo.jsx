// Símbolo "Monólito A" — geometria medida da referência aprovada no brand book
// (topo plano, cortes diagonais e espaço negativo preservados, sem efeitos).
export const MONOLITH_POINTS = [
  [0, 179], [90, 0], [193, 0], [283, 179], [177, 179], [107, 37], [88, 75], [135, 179]
];
export const MONOLITH_PATH = 'M0 179 90 0h103l90 179H177L107 37 88 75l47 104z';

export function Symbol({ size = 28, color = 'var(--accent)', title }) {
  return (
    <svg width={size * (283 / 179)} height={size} viewBox="0 0 283 179" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path d={MONOLITH_PATH} fill={color} />
    </svg>
  );
}

// O lettering ATLON ainda não foi aprovado: usamos Space Grotesk como provisório.
export default function Logo({ size = 22 }) {
  return (
    <span className="logo" aria-label="ATLON">
      <Symbol size={size} />
      <span className="logo__word" aria-hidden="true">ATLON</span>
    </span>
  );
}
