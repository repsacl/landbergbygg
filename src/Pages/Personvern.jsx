import { Helmet } from 'react-helmet';
import * as m from 'motion/react-m';

import { tonInn } from '../animasjon';

const h2 = 'mt-10 mb-2 text-2xl font-semibold';
const lenke = 'underline underline-offset-4';

function Personvern() {
  return (
    <article className="px-[5%] py-16">
      <Helmet>
        <title>Personvern | Landberg Bygg AS</title>
      </Helmet>

      <m.div {...tonInn} className="mx-auto max-w-[1200px]">
        <div className="max-w-[38em]">
          <h1 className="mb-5 text-[clamp(34px,4.2vw,52px)] leading-[1.05] font-bold">Personvern</h1>
          <p className="text-xl">
            Her kan du lese hvilke opplysninger vi får når du bruker nettsiden, og hva vi gjør med dem.
          </p>

          <h2 className={h2}>Hvem er ansvarlig?</h2>
          <p>
            Landberg Bygg AS, org.nr. 934 398 874, er ansvarlig for opplysningene. Du kan kontakte oss på{' '}
            <a href="mailto:post@landbergbygg.no" className={lenke}>post@landbergbygg.no</a> eller{' '}
            <a href="tel:+4745911367" className={lenke}>459 11 367</a>.
          </p>

          <h2 className={h2}>Når du kontakter oss</h2>
          <p className="mb-3">
            Når du sender skjemaet, får vi navnet ditt, telefonnummeret, e-postadressen og det du skriver i meldingen.
            Vi bruker opplysningene til å svare deg, avtale befaring og lage tilbud.
          </p>
          <p>
            Vi gjør dette fordi du har bedt oss om det før en mulig avtale, eller fordi vi har en berettiget interesse
            i å svare på henvendelser (personvernforordningen artikkel 6 nr. 1 bokstav b og f).
          </p>

          <h2 className={h2}>Hvor lenge lagrer vi opplysningene?</h2>
          <p>
            Vi sletter henvendelsen når vi ikke lenger trenger den. Hvis du blir kunde, lagrer vi det vi trenger for
            å følge opp jobben, og det loven krever, for eksempel til regnskapet.
          </p>

          <h2 className={h2}>Besøksstatistikk</h2>
          <p>
            Vi bruker Cloudflare Web Analytics for å se hvor mange som besøker nettsiden, hvilke sider de ser og
            hvilket land de kommer fra. Tjenesten bruker ikke informasjonskapsler, og vi bruker ikke tallene til å
            finne ut hvem du er.
          </p>

          <h2 className={h2}>Hvem hjelper oss?</h2>
          <p>
            EmailJS sender meldingen fra skjemaet videre til e-posten vår, Netlify leverer nettsiden, og Cloudflare
            leverer statistikken. De kan behandle opplysninger utenfor EØS. Vi selger ikke opplysninger om deg.
          </p>

          <h2 className={h2}>Dine rettigheter</h2>
          <p>
            Du kan be om å få se, rette eller slette opplysningene vi har om deg, og du kan protestere mot at vi bruker
            dem. Ta kontakt med oss, så hjelper vi deg. Mener du at vi gjør noe feil, kan du klage til{' '}
            <a href="https://www.datatilsynet.no/" className={lenke}>Datatilsynet</a>.
          </p>
        </div>
      </m.div>
    </article>
  );
}

export default Personvern;
