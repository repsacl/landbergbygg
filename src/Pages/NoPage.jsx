import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import * as m from 'motion/react-m';

import { tonInn } from '../animasjon';

function Nopage() {
  return (
    <section className="bg-himmel px-[5%] py-24">
      <Helmet>
        <title>Fant ikke siden | Landberg Bygg AS</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <m.div {...tonInn} className="mx-auto max-w-[1200px]">
        <h1 className="mb-4 text-[clamp(34px,4.2vw,52px)] leading-[1.05] font-bold">Vi fant ikke siden</h1>
        <p className="mb-8 text-xl">Den kan være flyttet, eller så er adressen feil.</p>
        <Link to="/" className="inline-block rounded bg-sort px-7 py-[15px] font-semibold text-white transition-colors hover:bg-[#2b343b]">
          Gå til forsiden
        </Link>
      </m.div>
    </section>
  );
}

export default Nopage;
