import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-white px-[5%] py-9 text-base">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div className="flex items-center gap-3 font-semibold">
          <img src="/LB_Logo.svg" alt="" width="44" height="44" />
          Landberg Bygg AS
        </div>
        <span>Fredrikstad</span>
        <span>Org.nr. 934 398 874</span>
        <Link to="/personvern" className="underline underline-offset-4">Personvern</Link>
        <Link to="/#kontakt" className="underline underline-offset-4">Kontakt oss</Link>
      </div>
    </footer>
  );
}

export default Footer;
