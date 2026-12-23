# Landberg Bygg AS

Website for Landberg Bygg AS, a carpentry company in Fredrikstad, Norway. Live at [landbergbygg.no](https://landbergbygg.no/).

It is a single-page React app with a front page, a privacy page and a contact form that sends email. The site content and the code comments are in Norwegian.

## Tech stack

- [React 19](https://react.dev/) and [Vite 6](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/) for styling
- [Motion](https://motion.dev/) for animations
- [React Router 7](https://reactrouter.com/) for routing
- [EmailJS](https://www.emailjs.com/) for the contact form

## Getting started

You need Node.js 18, 20 or 22+.

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site to `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

## Environment variables

The contact form reads these from `.env`:

```sh
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

Vite includes `VITE_` variables in the browser bundle, so never put secrets in them.

The EmailJS template uses the form field names `name`, `phone`, `email` and `message`. If you rename a field in `Kontakt.jsx`, update the template too.

## Project structure

```
public/             Logo, font, robots.txt and sitemap.xml
src/
  main.jsx          Routes and shared layout
  index.css         Font, theme colors and base styles
  animasjon.js      Shared animation settings
  Pages/
    App.jsx         Front page: process, about and testimonials
    Personvern.jsx  Privacy page
    NoPage.jsx      404 page
  Components/
    Hero.jsx        Top section with the interactive house
    Kontakt.jsx     Contact details and form
    NavBar.jsx      Sticky header and desktop menu
    MobilMeny.jsx   Full-screen mobile menu
    Tak.jsx         Roof line marking the active menu item
    Footer.jsx      Footer
```

## Common changes

- **Services:** edit `jobber` in `Hero.jsx`. Each `id` is tied to a part of the house drawing.
- **Work process:** edit `steg` in `App.jsx`.
- **Testimonials:** add entries to `omtaler` in `App.jsx`. The section stays hidden while the list is empty.
- **Colors and font:** edit `@theme` in `index.css`.
- **Phone and email:** these appear in several components, in `Personvern.jsx` and in the structured data in `index.html`, so search the whole project.
- **New pages:** add the route in `main.jsx` and the URL in `public/sitemap.xml`.

For animations, import `* as m from 'motion/react-m'` rather than `motion`. The app uses `LazyMotion` in strict mode, which throws an error if `motion` components are rendered inside it.

## Deployment

Run `npm run build` and serve `dist/`. All paths must fall back to `index.html` so that direct links like `/personvern` work:

- **Netlify:** `netlify.toml` sets the build command and the redirect.
- **Apache:** `.htaccess` has the rewrite rule. It is in the project root, so copy it into `dist/` when you deploy.
