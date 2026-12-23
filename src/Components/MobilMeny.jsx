import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import * as m from 'motion/react-m';

import { myk } from '../animasjon';
import Tak from './Tak';

const flate = {
  lukket: { opacity: 0, transition: { duration: 0.18 } },
  åpen: { opacity: 1, transition: { duration: 0.18, delayChildren: 0.06, staggerChildren: 0.06 } },
};
const rad = {
  lukket: { opacity: 0, y: 24 },
  åpen: { opacity: 1, y: 0, transition: { duration: 0.4, ease: myk } },
};
const hus = {
  lukket: { y: '100%' },
  åpen: { y: 0, transition: { type: 'spring', duration: 0.75, bounce: 0.12 } },
};

function MobilMeny({ lenker, aktiv, lukk }) {
  // Lytterne under settes opp én gang, men skal alltid bruke den nyeste lukk-funksjonen
  const lukkRef = useRef(lukk);
  useEffect(() => {
    lukkRef.current = lukk;
  });

  useEffect(() => {
    const html = document.documentElement;
    const bak = document.querySelectorAll('main, footer');
    const pc = window.matchMedia('(min-width: 48rem)');
    const vedTast = (e) => e.key === 'Escape' && lukkRef.current();
    const vedBredde = () => pc.matches && lukkRef.current();

    // Siden bak skal verken rulles eller nås med tastaturet mens menyen er åpen
    html.style.overflow = 'hidden';
    bak.forEach((el) => { el.inert = true; });
    window.addEventListener('keydown', vedTast);
    pc.addEventListener('change', vedBredde);

    return () => {
      html.style.overflow = '';
      bak.forEach((el) => { el.inert = false; });
      window.removeEventListener('keydown', vedTast);
      pc.removeEventListener('change', vedBredde);
    };
  }, []);

  return (
    <m.div
      id="mobilmeny"
      variants={flate}
      initial="lukket"
      animate="åpen"
      exit="lukket"
      className="fixed inset-x-0 top-[72px] bottom-0 flex flex-col overflow-x-hidden overflow-y-auto bg-himmel px-[5%] pt-8 md:hidden"
    >
      <nav aria-label="Hovedmeny">
        <ul>
          {lenker.map(({ id, navn }) => (
            <m.li key={id} variants={rad}>
              <Link
                to={`/#${id}`}
                aria-current={aktiv === id ? 'location' : undefined}
                className="relative inline-block py-3 text-[clamp(34px,10vw,44px)] leading-[1.15] font-bold"
              >
                {aktiv === id && <Tak className="absolute -top-1 left-0 w-11" />}
                {navn}
              </Link>
            </m.li>
          ))}
        </ul>
      </nav>

      <m.div variants={rad} className="mt-6 pb-8">
        <p className="font-medium">Ring oss</p>
        <a href="tel:+4745911367" className="inline-block py-1 text-[28px] leading-[1.3] font-bold underline underline-offset-4">
          459 11 367
        </a>
      </m.div>

      {/* Huset fra forsiden, i en enklere utgave. Vises ikke når skjermen er for lav. */}
      <div aria-hidden="true" className="-mx-[6%] mt-auto shrink-0 overflow-hidden [@media(max-height:600px)]:hidden">
        <m.svg variants={hus} viewBox="0 60 760 452" preserveAspectRatio="xMidYMax meet" className="mx-auto block h-[min(34vh,300px)] max-w-full">
          <path d="M-160 512 C-60 400 90 350 230 392 S480 380 600 372 S840 420 1000 512Z" fill="#8bcaff" />
          <path d="M66 236 L108 330 H92 L124 400 H102 L138 480 H-6 L30 400 H8 L40 330 H24Z" fill="#3f93da" />
          <path d="M704 214 L746 308 H730 L762 378 H740 L780 480 H628 L668 378 H646 L678 308 H662Z" fill="#3f93da" />
          <rect x="444" y="92" width="38" height="110" fill="var(--color-staal)" />
          <rect x="438" y="84" width="50" height="14" fill="var(--color-sort)" />
          <path d="M232 254 L372 102 L512 254 V512 H232Z" fill="#ffffff" />
          <path d="M334 186h76v76h-76z M262 322h96v86h-96z M394 326h86v186h-86z" fill="var(--color-sort)" />
          <path d="M340 192h29v29h-29z M375 192h29v29h-29z M340 227h29v29h-29z M375 227h29v29h-29z M269 329h38v33h-38z M313 329h38v33h-38z M269 368h38v33h-38z M313 368h38v33h-38z" fill="#bfe1ff" />
          <rect x="402" y="334" width="70" height="178" fill="#e4e9ed" />
          <circle cx="462" cy="430" r="5" fill="var(--color-sort)" />
          <path d="M196 262 L372 70 L548 262 L518 288 L372 128 L226 288Z" fill="#262d33" />
        </m.svg>
      </div>
    </m.div>
  );
}

export default MobilMeny;
