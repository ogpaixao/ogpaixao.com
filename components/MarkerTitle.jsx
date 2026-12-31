import { site } from '@/data/site';

// Valores fixos por letra (rotação em graus, deslocamento vertical em em) para servidor e cliente renderizarem igual.
const TILT = [-4, 3, -2, 5, -5, 2, -3, 4, -1, 3, -4, 2, -3, 5, -2];
const LIFT = [0.02, -0.03, 0.04, -0.02, 0.03, -0.04, 0.01, -0.02, 0.03, -0.01, 0.03, -0.03, 0.02, -0.02, 0.04];
// Gotas de tinta: índice da letra -> [posição horizontal (0 a 1), comprimento em em]
const DRIPS = { 1: [0.35, 1.1], 3: [0.6, 0.8], 6: [0.4, 1.5], 8: [0.5, 0.9], 10: [0.45, 1.2], 12: [0.55, 0.7], 14: [0.4, 1.0] };

function Word({ text, from, n }) {
  return (
    <span className={`ink__line ink__line--${n}`}>
      {Array.from(text).map((ch, i) => {
        const k = from + i;
        const drip = DRIPS[k];
        return (
          <span key={k} className="ink__ch" style={{ '--r': `${TILT[k % TILT.length]}deg`, '--y': `${LIFT[k % LIFT.length]}em` }}>
            {ch}
            {drip && <i className="drip" style={{ left: `${drip[0] * 100}%`, '--len': `${drip[1]}em`, animationDelay: `${0.5 + k * 0.14}s` }} />}
          </span>
        );
      })}
    </span>
  );
}

export default function MarkerTitle() {
  return (
    <>
      {/* Filtro de tinta: bordas irregulares (ruído) + efeito "gooey" que funde as gotas às letras */}
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
        <filter id="ink-filter" x="-5%" y="-5%" width="110%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" result="d" />
          <feGaussianBlur in="d" stdDeviation="1.6" result="b" />
          <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8" />
        </filter>
      </svg>
      <h1 className="ink" aria-label={site.name}>
        <Word text={site.first} from={0} n={1} />
        <Word text={site.last} from={Array.from(site.first).length} n={2} />
      </h1>
    </>
  );
}
