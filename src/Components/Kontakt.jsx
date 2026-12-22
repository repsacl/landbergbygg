import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import emailjs from 'emailjs-com';

import { visVedRulling } from '../animasjon';

const feltStil = 'mt-1.5 block min-h-12 w-full rounded border border-staal bg-white px-3 py-2 font-normal';

const beskjed = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: 0.25 },
};

function Kontakt() {
  const formRef = useRef(null);
  const [status, setStatus] = useState('klar'); // klar | sender | sendt | feil

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sender');

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        formRef.current?.reset();
        setStatus('sendt');
      })
      .catch((error) => {
        console.error('EmailJS error:', error);
        setStatus('feil');
      });
  };

  return (
    <section id="kontakt" className="bg-himmel px-[5%] py-20">
      <div className="mx-auto flex max-w-[1200px] flex-wrap gap-x-[72px] gap-y-12">
        <m.div {...visVedRulling} className="min-w-0 flex-[1_1_340px]">
          <h2 className="mb-4 text-[clamp(34px,4.2vw,52px)] leading-[1.05] font-bold">Fortell oss om jobben</h2>
          <p className="mb-8 max-w-[26em] text-xl">Vi tilbyr uforpliktende befaring og rådgivning.</p>

          <p className="font-medium">Ring oss</p>
          <a href="tel:+4745911367" className="mb-[18px] inline-block text-[clamp(32px,4vw,44px)] leading-[1.3] font-bold underline underline-offset-4">
            459 11 367
          </a>
          <p className="font-medium">Send e-post</p>
          <a href="mailto:post@landbergbygg.no" className="text-[22px] font-semibold underline underline-offset-4">
            post@landbergbygg.no
          </a>
        </m.div>

        {/* Feltnavnene (name, phone, email, message) brukes av malen i EmailJS */}
        <m.form {...visVedRulling} ref={formRef} onSubmit={sendEmail} className="flex min-w-0 flex-[1_1_420px] flex-col gap-[18px] bg-white p-8">
          <label className="font-medium">
            Navn
            <input required type="text" name="name" autoComplete="name" className={feltStil} />
          </label>

          <div className="flex flex-wrap gap-[18px]">
            <label className="min-w-0 flex-[1_1_170px] font-medium">
              Telefon
              <input required type="tel" name="phone" autoComplete="tel" className={feltStil} />
            </label>
            <label className="min-w-0 flex-[1_1_170px] font-medium">
              E-post
              <input required type="email" name="email" autoComplete="email" className={feltStil} />
            </label>
          </div>

          <label className="font-medium">
            Hva ønsker du å få gjort?
            <textarea required name="message" rows="4" className={feltStil} />
          </label>

          <p className="text-base">
            Vi bruker opplysningene til å svare deg. Les mer om{' '}
            <Link to="/personvern" className="underline underline-offset-4">personvern</Link>.
          </p>

          <button
            type="submit"
            disabled={status === 'sender'}
            className="min-h-[52px] cursor-pointer rounded bg-sort font-semibold text-white transition hover:bg-[#2b343b] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-staal"
          >
            {status === 'sender' ? 'Sender …' : 'Send melding'}
          </button>

          <div role="status" className="font-medium">
            <AnimatePresence mode="wait">
              {status === 'sendt' && (
                <m.p key="sendt" {...beskjed}>Takk! Meldingen er sendt, og vi tar kontakt med deg.</m.p>
              )}
              {status === 'feil' && (
                <m.p key="feil" {...beskjed} className="text-[#b3261e]">
                  Meldingen ble ikke sendt. Prøv igjen, eller ring oss på 459 11 367.
                </m.p>
              )}
            </AnimatePresence>
          </div>
        </m.form>
      </div>
    </section>
  );
}

export default Kontakt;
