import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';

import { myk, tonInn } from '../animasjon';

const jobber = [
  { id: 'renovering', navn: 'Renovering', tekst: 'Renovering og rehabilitering av hus og leiligheter, med kvalitet i fokus.' },
  { id: 'tilbygg', navn: 'Tilbygg', tekst: 'Tilbygg og påbygg som gir deg mer plass, tilpasset huset du allerede har.' },
  { id: 'terrasse', navn: 'Terrasse', tekst: 'Terrasser og uteplasser som utvider boarealet ut i hagen.' },
  { id: 'tak', navn: 'Tak og fasade', tekst: 'Arbeid på tak og fasade som beskytter huset og gir det et løft.' },
];

const RUTE = '#bfe1ff';
const SORT = 'var(--color-sort)';

// Huset bygges når siden åpnes. Bakkekanten skjuler det som ennå ikke har kommet opp.
const stigOpp = (delay) => ({
  initial: { y: 440 },
  animate: { y: 0 },
  transition: { type: 'spring', duration: 0.75, bounce: 0.12, delay },
});

const skyvUt = (fra) => ({
  initial: { x: fra, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { duration: 0.6, ease: myk, delay: 0.7, opacity: { duration: 0.01, delay: 0.7 } },
});

function Hero() {
  const [valgt, setValgt] = useState('tilbygg');

  // Delen av huset som hører til valgt jobb blir koboltblå, resten beholder sin egen farge
  const farge = (jobb, ellers) => ({
    fill: valgt === jobb ? 'var(--color-kobolt)' : ellers,
    transition: 'fill 0.25s',
  });

  // Et lite hopp i delen som blir valgt
  const hopp = (jobb) => ({
    initial: false,
    animate: { y: valgt === jobb ? [0, -10, 0] : 0 },
    transition: { duration: 0.4, ease: 'easeOut' },
  });

  return (
    <section className="overflow-hidden bg-himmel px-[5%] pt-10">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-end gap-x-10 gap-y-8">
        <m.div {...tonInn} className="min-w-0 flex-[1_1_340px] pb-14">
          <h1 className="mb-4 text-[clamp(42px,5.2vw,66px)] leading-[1.02] font-bold tracking-[-0.02em] text-balance">
            Tømrer i Fredrikstad
          </h1>
          <p className="mb-7 max-w-[30em] text-xl">
            Vi tar alt fra terrasser til tilbygg og totalrenovering. Hva trenger du hjelp med?
          </p>

          <div role="group" aria-label="Velg type jobb" className="mb-6 flex flex-wrap gap-2.5">
            {jobber.map((jobb) => (
              <button
                key={jobb.id}
                type="button"
                aria-pressed={valgt === jobb.id}
                onClick={() => setValgt(jobb.id)}
                className="min-h-[46px] cursor-pointer rounded border-2 border-sort bg-white px-[18px] py-2 font-semibold transition hover:bg-[#e3f2ff] active:scale-95 aria-pressed:bg-kobolt aria-pressed:text-white"
              >
                {jobb.navn}
              </button>
            ))}
          </div>

          <div aria-live="polite" className="mb-7 min-h-[54px] max-w-[28em]">
            <AnimatePresence mode="wait" initial={false}>
              <m.p
                key={valgt}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
              >
                {jobber.find((jobb) => jobb.id === valgt).tekst}
              </m.p>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#kontakt" className="rounded bg-sort px-7 py-[15px] font-semibold text-white transition hover:bg-[#2b343b] active:scale-[0.98]">
              Be om befaring
            </a>
            <a href="tel:+4745911367" className="py-2.5 font-semibold underline underline-offset-4">
              Ring 459 11 367
            </a>
          </div>
        </m.div>

        <svg
          viewBox="0 50 760 462"
          aria-hidden="true"
          className="block h-auto min-w-0 flex-[1.7_1_420px] overflow-visible"
        >
          <defs>
            <pattern id="panel" width="13" height="20" patternUnits="userSpaceOnUse">
              <rect width="2" height="20" fill={SORT} opacity="0.13" />
            </pattern>
          </defs>

          {/* Bakgrunn */}
          <m.circle
            cx="640" cy="120" r="44" fill="#d9eeff"
            initial={{ opacity: 0, y: 90 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: myk }}
          />
          <path d="M-160 512 C-60 400 90 350 230 392 S480 380 600 372 S840 420 1000 512Z" fill="#8bcaff" />
          <m.path
            d="M66 236 L108 330 H92 L124 400 H102 L138 480 H-6 L30 400 H8 L40 330 H24Z"
            fill="#3f93da"
            {...stigOpp(0)}
          />
          <m.path
            d="M704 214 L746 308 H730 L762 378 H740 L780 480 H628 L668 378 H646 L678 308 H662Z"
            fill="#3f93da"
            {...stigOpp(0.08)}
          />

          {/* Tilbygg og terrasse ligger bak hovedhuset og skyves ut på hver sin side */}
          <m.g {...skyvUt(-230)}>
            <m.g {...hopp('tilbygg')}>
              <path d="M512 340 H716 V512 H512Z" style={farge('tilbygg', '#ffffff')} />
              <path d="M512 340 H716 V512 H512Z" fill="url(#panel)" />
              <path d="M512 340 H716 V362 H512Z" fill={SORT} opacity="0.16" />
              <rect x="546" y="382" width="136" height="98" fill={SORT} />
              <path d="M553 389h38v84h-38z M597 389h38v84h-38z M641 389h34v84h-34z" fill={RUTE} />
              <m.g {...hopp('tak')}>
                <path d="M512 304 L736 330 V348 H512Z" style={farge('tak', '#262d33')} />
              </m.g>
            </m.g>
          </m.g>

          <m.g {...skyvUt(230)}>
            <m.g {...hopp('terrasse')}>
              <g style={farge('terrasse', '#ffffff')}>
                <rect x="26" y="484" width="206" height="18" />
                <rect x="34" y="330" width="14" height="156" />
                <rect x="206" y="330" width="14" height="156" />
                <rect x="14" y="318" width="218" height="16" />
                <rect x="34" y="426" width="186" height="9" />
                <path d="M62 435h7v50h-7z M84 435h7v50h-7z M106 435h7v50h-7z M128 435h7v50h-7z M150 435h7v50h-7z M172 435h7v50h-7z M192 435h7v50h-7z" />
                <path d="M30 304h10v16h-10z M62 304h10v16h-10z M94 304h10v16h-10z M126 304h10v16h-10z M158 304h10v16h-10z M190 304h10v16h-10z" />
              </g>
              <path d="M26 498 H232 V502 H26Z M40 502h12v16h-12z M202 502h12v16h-12z" fill={SORT} opacity="0.55" />
            </m.g>
          </m.g>

          {/* Hovedhus */}
          <m.g {...stigOpp(0.1)}>
            <m.g {...hopp('renovering')}>
              <path d="M232 254 L372 102 L512 254 V512 H232Z" style={farge('renovering', '#ffffff')} />
              <path d="M232 254 L372 102 L512 254 V512 H232Z" fill="url(#panel)" />
              <path d="M372 102 L512 254 V512 H470 V262Z" fill={SORT} opacity="0.07" />

              <rect x="334" y="186" width="76" height="76" fill={SORT} />
              <path d="M340 192h29v29h-29z M375 192h29v29h-29z M340 227h29v29h-29z M375 227h29v29h-29z" fill={RUTE} />
              <rect x="262" y="322" width="96" height="86" fill={SORT} />
              <path d="M269 329h38v33h-38z M313 329h38v33h-38z M269 368h38v33h-38z M313 368h38v33h-38z" fill={RUTE} />
              <rect x="394" y="326" width="86" height="186" fill={SORT} />
              <rect x="402" y="334" width="70" height="178" fill="#e4e9ed" />
              <rect x="414" y="348" width="46" height="52" fill={RUTE} />
              <circle cx="462" cy="430" r="5" fill={SORT} />
              <rect x="384" y="502" width="106" height="14" fill="var(--color-staal)" />
            </m.g>
          </m.g>

          {/* Pipe og tak legges på til slutt */}
          <m.g
            initial={{ opacity: 0, y: -90 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', duration: 0.6, bounce: 0.25, delay: 0.5 }}
          >
            <m.g {...hopp('tak')}>
              <rect x="444" y="92" width="38" height="110" fill="var(--color-staal)" />
              <rect x="438" y="84" width="50" height="14" fill={SORT} />
              <path d="M196 262 L372 70 L548 262 L518 288 L372 128 L226 288Z" style={farge('tak', '#262d33')} />
              <path d="M372 70 L548 262 L518 288 L372 128Z" fill={SORT} opacity="0.28" />
            </m.g>
          </m.g>
        </svg>
      </div>
    </section>
  );
}

export default Hero;
