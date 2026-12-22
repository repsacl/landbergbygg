import { Link } from 'react-router-dom';

const lenker = [
  { til: '/#prosess', navn: 'Slik jobber vi' },
  { til: '/#om', navn: 'Om oss' },
  { til: '/#kontakt', navn: 'Kontakt' },
];

function NavBar() {
  return (
    <header className="bg-white px-[5%] py-4">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <Link to="/" className="flex items-center gap-3 text-[21px] font-semibold">
          <img src="/LB_Logo.svg" alt="" width="52" height="52" />
          Landberg Bygg AS
        </Link>

        <nav aria-label="Hovedmeny" className="flex flex-wrap gap-x-7 font-medium">
          {lenker.map((lenke) => (
            <Link key={lenke.til} to={lenke.til} className="py-2.5 underline-offset-4 hover:underline">
              {lenke.navn}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
