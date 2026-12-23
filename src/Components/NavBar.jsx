import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';

import { myk } from '../animasjon';
import MobilMeny from './MobilMeny';
import Tak from './Tak';

const lenker = [
  { id: 'prosess', navn: 'Slik jobber vi' },
  { id: 'om', navn: 'Om oss' },
  { id: 'kontakt', navn: 'Be om befaring', knapp: true },
];

// Følger rullingen: om siden er rullet ned, og hvilken del av forsiden man ser på
function useRulling(pathname) {
  const [rullet, setRullet] = useState(false);
  const [aktiv, setAktiv] = useState(null);

  useEffect(() => {
    const oppdater = () => {
      const { scrollHeight } = document.documentElement;
      const nederst = window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2;
      const synlige = lenker.filter(({ id }) => {
        const del = document.getElementById(id);
        return del && (nederst || del.getBoundingClientRect().top <= window.innerHeight * 0.4);
      });
      setRullet(window.scrollY > 12);
      setAktiv(synlige.at(-1)?.id ?? null);
    };

    oppdater();
    window.addEventListener('scroll', oppdater, { passive: true });
    window.addEventListener('resize', oppdater);
    return () => {
      window.removeEventListener('scroll', oppdater);
      window.removeEventListener('resize', oppdater);
    };
  }, [pathname]);

  return { rullet, aktiv };
}

function NavBar() {
  const { pathname, key } = useLocation();
  const { rullet, aktiv } = useRulling(pathname);

  // Menyen er åpen for én bestemt adresse, så den lukkes av seg selv når man går videre
  const [åpenFor, setÅpenFor] = useState(null);
  const åpen = åpenFor === key;
  const menyknapp = useRef(null);

  // Midten av hver lenke, så taket vet hvor det skal stå. Knappen får ikke tak, den blir koboltblå i stedet.
  const nav = useRef(null);
  const [midt, setMidt] = useState({});
  const [pekt, setPekt] = useState(null);
  const mål = pekt ?? aktiv;

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      setMidt(Object.fromEntries(
        [...nav.current.querySelectorAll('a:not([data-knapp])')].map((a) => [a.dataset.id, a.offsetLeft + a.offsetWidth / 2])
      ));
    });
    observer.observe(nav.current);
    return () => observer.disconnect();
  }, []);

  return (
    // På PC glir de øverste 16 pikslene ut av bildet når man ruller, så menyen blir lavere uten at siden hopper
    <header
      className={`sticky top-0 z-50 bg-white px-[5%] transition-shadow duration-300 md:-top-4 ${
        rullet && !åpen ? 'shadow-[0_2px_16px_rgb(15_20_24/0.16)]' : ''
      }`}
    >
      <div
        className={`mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-3 transition-transform duration-300 md:h-[88px] ${
          rullet ? 'md:translate-y-2' : ''
        }`}
      >
        <Link to="/" className="flex min-w-0 items-center gap-2.5 text-[19px] leading-[1.1] font-semibold md:gap-3 md:text-[21px]">
          <img
            src="/LB_Logo.svg"
            alt=""
            width="52"
            height="52"
            className={`size-11 shrink-0 transition-transform duration-300 md:size-[52px] ${rullet ? 'md:scale-[0.85]' : ''}`}
          />
          Landberg Bygg AS
        </Link>

        <nav
          ref={nav}
          aria-label="Hovedmeny"
          onMouseLeave={() => setPekt(null)}
          onBlur={() => setPekt(null)}
          className="relative hidden items-center gap-x-8 font-medium md:flex"
        >
          {lenker.map(({ id, navn, knapp }) => (
            <Link
              key={id}
              to={`/#${id}`}
              data-id={id}
              data-knapp={knapp}
              aria-current={aktiv === id ? 'location' : undefined}
              onMouseEnter={() => setPekt(id)}
              onFocus={() => setPekt(id)}
              className={
                knapp
                  ? 'rounded bg-sort px-5 py-2.5 font-semibold text-white transition hover:bg-[#2b343b] active:scale-[0.98] aria-[current]:bg-kobolt'
                  : 'py-2.5'
              }
            >
              {navn}
            </Link>
          ))}

          <AnimatePresence>
            {mål && midt[mål] !== undefined && (
              <m.span
                key="tak"
                initial={{ x: midt[mål], opacity: 1 }}
                animate={{ x: midt[mål], opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: myk }}
                className="pointer-events-none absolute -top-2 left-0"
              >
                <Tak className="-ml-[22px] w-11" />
              </m.span>
            )}
          </AnimatePresence>
        </nav>

        <div className="flex shrink-0 items-center gap-1 md:hidden">
          <Link
            to="/#kontakt"
            aria-label="Kontakt oss"
            className="grid size-12 place-items-center rounded bg-sort text-white transition active:scale-95"
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
            </svg>
          </Link>
          <button
            ref={menyknapp}
            type="button"
            aria-expanded={åpen}
            aria-controls="mobilmeny"
            aria-label={åpen ? 'Lukk meny' : 'Åpne meny'}
            onClick={() => setÅpenFor(åpen ? null : key)}
            className="-mr-2 grid size-12 cursor-pointer place-items-center"
          >
            {/* To streker som vipper opp til et tak */}
            <svg viewBox="0 0 30 30" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="3.5" aria-hidden="true">
              <m.path
                initial={false}
                animate={{ d: åpen ? 'M3 21 L16.2 7.8' : 'M3 10 L27 10' }}
                transition={{ duration: 0.3, ease: myk }}
              />
              <m.path
                initial={false}
                animate={{ d: åpen ? 'M13.8 7.8 L27 21' : 'M3 20 L27 20' }}
                transition={{ duration: 0.3, ease: myk }}
              />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {åpen && (
          <MobilMeny
            key="meny"
            lenker={lenker}
            aktiv={aktiv}
            lukk={() => {
              setÅpenFor(null);
              menyknapp.current?.focus();
            }}
          />
        )}
      </AnimatePresence>
    </header>
  );
}

export default NavBar;
