import { useLayoutEffect } from 'react';
import { Helmet } from 'react-helmet';
import * as m from 'motion/react-m';

import Hero from '../Components/Hero';
import Kontakt from '../Components/Kontakt';
import { myk, visVedRulling } from '../animasjon';

const steg = [
  { tittel: 'Du tar kontakt', tekst: 'Ring eller send en melding, og fortell kort hva du ønsker å få gjort.' },
  { tittel: 'Vi kommer på befaring', tekst: 'Vi ser på jobben sammen og gir råd om løsninger. Det er uforpliktende.' },
  { tittel: 'Du får et tilbud', tekst: 'Du vet hva som skal gjøres, hva det koster og når vi kan starte.' },
  { tittel: 'Vi gjør jobben', tekst: 'Vi holder deg oppdatert underveis og går gjennom resultatet med deg.' },
];

// Legg inn ekte kundeomtaler her, så dukker de opp under «Om Landberg Bygg».
// Eksempel: { sitat: 'Det kunden skrev', kunde: 'Navn, sted og type jobb' }
const omtaler = [];

// Stegene kommer ett og ett, og streken over hvert steg tegnes fra venstre
const stegliste = { vis: { transition: { staggerChildren: 0.12 } } };
const stegInn = {
  skjult: { opacity: 0, y: 24 },
  vis: { opacity: 1, y: 0, transition: { duration: 0.5, ease: myk } },
};
const strek = {
  skjult: { scaleX: 0 },
  vis: { scaleX: 1, transition: { duration: 0.7, ease: myk } },
};

const h2 = 'text-[clamp(32px,3.6vw,44px)] leading-[1.1] font-semibold';

function App() {
  useLayoutEffect(() => {
    const html = document.documentElement;
    html.classList.add('myk-rulling');
    return () => {
      html.classList.remove('myk-rulling');
      // Chrome bruker ellers den gamle innstillingen når neste side åpnes på toppen
      void getComputedStyle(html).scrollBehavior;
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Landberg Bygg AS | Tømrer i Fredrikstad</title>
      </Helmet>

      <Hero />

      <section id="prosess" className="bg-sort px-[5%] pt-[72px] pb-20 text-white">
        <div className="mx-auto max-w-[1200px]">
          <m.h2 {...visVedRulling} className={`${h2} mb-10`}>Slik jobber vi</m.h2>
          <m.ol
            variants={stegliste}
            initial="skjult"
            whileInView="vis"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-wrap gap-8"
          >
            {steg.map((s) => (
              <m.li key={s.tittel} variants={stegInn} className="min-w-0 flex-[1_1_230px]">
                <m.div variants={strek} className="mb-[18px] h-1 origin-left bg-himmel" />
                <h3 className="mb-1.5 text-2xl font-semibold">{s.tittel}</h3>
                <p className="text-[#d3dbe1]">{s.tekst}</p>
              </m.li>
            ))}
          </m.ol>
        </div>
      </section>

      <section id="om" className="px-[5%] py-[88px]">
        <m.div {...visVedRulling} className="mx-auto flex max-w-[1200px] flex-wrap gap-x-[72px] gap-y-8">
          <h2 className={`${h2} min-w-0 flex-[1_1_380px]`}>Om Landberg Bygg</h2>
          <div className="min-w-0 flex-[1_1_380px]">
            <p className="mb-4 max-w-[32em] text-xl">
              Vi er et tømrerfirma i Fredrikstad som kombinerer tradisjonelt håndverk med moderne teknikker.
            </p>
            <p className="max-w-[34em]">
              Vi tar både store og små oppdrag, og legger vekt på høy kvalitet og resultater som varer.
            </p>
          </div>
        </m.div>

        {omtaler.length > 0 && (
          <div className="mx-auto mt-16 max-w-[1200px]">
            <h2 className="mb-6 text-[26px] font-semibold">Kundene forteller</h2>
            <div className="flex flex-wrap gap-8">
              {omtaler.map((omtale) => (
                <m.figure key={omtale.kunde} {...visVedRulling} className="min-w-0 flex-[1_1_380px] bg-[#e3f2ff] p-9">
                  <blockquote className="mb-4 text-[22px] leading-[1.4]">{omtale.sitat}</blockquote>
                  <figcaption className="font-semibold">{omtale.kunde}</figcaption>
                </m.figure>
              ))}
            </div>
          </div>
        )}
      </section>

      <Kontakt />
    </>
  );
}

export default App;
