// Firma del inicio (DESIGN.md › Direction): la etiqueta "Sudadera $1,200" colgando sobre el mapa, con la ruta y el
// punto vigilado en turquesa. Escena ilustrada portada de public/design-lock/landing/index.html, en su estado final
// (sin animación). Las cifras salen del trato de demo.
import { formatoMXN } from '@/lib/trade/fees';
import { TRATO_DEMO } from '@/lib/trade/seed';

const CALLES_PRINCIPALES = [
  'M-20 520 C120 470 220 500 330 440 S560 380 700 330',
  'M60 -20 C120 160 200 300 190 430 S250 600 290 660',
  'M700 120 C560 190 520 280 540 380 S560 520 520 660',
];
const CALLES = [
  'M-20 380 C100 360 180 330 300 310 S520 250 700 230',
  'M-20 610 C150 580 300 590 420 560 S600 560 700 520',
  'M330 -20 C340 120 300 220 330 300 S380 440 360 660',
  'M440 -20 C450 100 470 200 430 300 S420 480 440 660',
  'M-20 250 C80 250 160 230 260 220 S470 170 700 40',
  'M600 -20 C620 120 640 220 700 260',
  'M-20 140 C100 120 220 100 330 60',
  'M240 660 C260 560 330 520 440 500 S640 440 700 440',
];

const etiqueta = 'font-mono text-xs tracking-[0.1em] fill-text-2';

export function EscenaMapa() {
  const precio = formatoMXN(TRATO_DEMO.monto).replace('.00 MXN', '');
  return (
    <div
      role="img"
      aria-label={`Mapa de la CDMX: entre Coyoacán y Tláhuac se propone un punto vigilado para entregar la sudadera de ${precio}.`}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-line bg-surface lg:aspect-auto lg:h-full lg:min-h-[30rem]"
    >
      <svg viewBox="90 0 520 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full">
        <g fill="none" className="stroke-line-strong">
          {CALLES_PRINCIPALES.map((d) => (
            <path key={d} d={d} strokeWidth={2} />
          ))}
          {CALLES.map((d) => (
            <path key={d} d={d} strokeWidth={1} />
          ))}
        </g>
        <g transform="translate(0 -80)">
          <text className={etiqueta} x="110" y="472">COYOACÁN</text>
          <text className={etiqueta} x="470" y="528">TLÁHUAC</text>
          <circle cx="290" cy="365" r="9" fill="none" strokeWidth={2} className="stroke-text-2" />
          <circle cx="438" cy="372" r="9" fill="none" strokeWidth={2} className="stroke-text-2" />
          <path d="M170 440 C230 450 290 470 350 448" fill="none" strokeWidth={3} strokeLinecap="round" className="stroke-accent" />
          <path d="M540 482 C500 490 420 480 350 448" fill="none" strokeWidth={3} strokeLinecap="round" className="stroke-accent" />
          <circle cx="350" cy="448" r="14" strokeWidth={2.5} className="fill-accent-ink stroke-accent" />
          <circle cx="350" cy="448" r="4.5" className="fill-text" />
          <text className="fill-accent font-mono text-xs tracking-[0.1em]" x="318" y="486">PUNTO VIGILADO</text>
          <circle cx="170" cy="440" r="11" strokeWidth={2} className="fill-brand stroke-brand-line" />
          <text className={etiqueta} x="150" y="424">DANIELA</text>
          <circle cx="540" cy="482" r="11" strokeWidth={2} className="fill-brand stroke-brand-line" />
          <text className={etiqueta} x="522" y="466">GAEL</text>
        </g>
      </svg>
      <svg viewBox="0 0 230 330" aria-hidden="true" className="absolute right-[6%] top-[2%] w-[30%] max-w-48">
        <path d="M115 0 C115 40 60 40 60 70 M115 0 C115 40 170 40 170 70" fill="none" strokeWidth={3} strokeLinecap="round" className="stroke-text-2" />
        <path d="M40 90 L90 60 H140 L190 90 V300 a16 16 0 0 1-16 16 H56 a16 16 0 0 1-16-16Z" className="fill-paper" />
        <circle cx="115" cy="86" r="13" className="fill-surface" />
        <text x="115" y="150" textAnchor="middle" fontSize="15" letterSpacing="2" className="fill-paper-ink font-mono">SUDADERA</text>
        <path d="M62 166H168" strokeWidth={1.5} className="stroke-paper-ink" />
        <text x="115" y="216" textAnchor="middle" fontSize="40" className="fill-paper-ink font-mono font-medium">{precio}</text>
      </svg>
    </div>
  );
}
