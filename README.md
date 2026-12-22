# Volta, free Astro template

**Industry:** Electrician

Volta is a website template for electricians and electrical contractors, with a services table showing who each service is for and what it covers, an emergency fault line, a process that runs like a circuit from plan to test report, recent projects and the crew. Graphite, electric yellow and condensed type on a technical grid give the website a precise, trade-ready character.

[![Volta homepage](docs/screenshot.webp)](https://webscale.pl/preview/volta/)

- **Live preview:** https://webscale.pl/preview/volta/
- **Template page:** https://webscale.pl/en/astro-templates/volta/

Built with Astro, Tailwind CSS v4 and TypeScript. English is served at `/` and Polish at `/pl/`.

## What is included

- Hero with qualifications, test reports and service area
- Emergency band with a fault line and safety notes
- Services table: who it is for and what it covers
- Process drawn as a circuit from plan to test report
- Measurement report sheet
- Recent projects with property and scope
- Crew with certificates
- Client reviews, to be replaced with genuine testimonials
- FAQ and contact form
- Full-screen mobile menu with the emergency number
- Polish and English versions
- Desktop, tablet and mobile layouts

## Run it in 3 steps

You need Node.js 22.12 or newer.

1. Download the ZIP from the **Code** menu, or clone the repository, and open the folder in a terminal.
2. Install the dependencies:

   ```bash
   npm ci
   ```

3. Start the local server and open the address shown in the terminal:

   ```bash
   npm run dev
   ```

`npm run build` writes the finished website to `dist/`. See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting.

## Where to change the content

| What | Where |
| --- | --- |
| Company name, address, phone, e-mail | `src/data/<locale>/global/company.json` |
| Page titles and descriptions | `src/data/<locale>/global/seo.json` |
| Menu and footer | `src/data/<locale>/navigation/` |
| Homepage sections | `src/data/<locale>/sections/` |
| Subpages | `src/data/<locale>/pages/` |
| Photos | `public/images/` |
| Colors and fonts | `src/styles/`, start with `themes.css` and `tailwind-theme.css` |
| Website address and languages | `site.config.mjs` |

`<locale>` is `en` or `pl`. More details are in [CUSTOMIZATION.md](CUSTOMIZATION.md) and [CONTENT-GUIDE.md](CONTENT-GUIDE.md). If you work with an AI coding tool, start with [AI-QUICKSTART.md](AI-QUICKSTART.md).

The contact form does not send messages until you set `endpoint` in `src/data/<locale>/global/form-messages.json`.

## Replace before publishing

Everything in this template is fictional and must be replaced or verified before publication:

- Company name, address, phone number, e-mail address and social media links.
- Reviews, numbers, prices, team names and qualifications.
- Photographs. They are AI generated and show fictional people and places.
- Privacy policy, terms and cookie policy. Have a lawyer prepare or review them.

## Checks

```bash
npm run ai:check
npm run build
```

## License

Volta is free for personal and commercial websites, including websites for your clients. You may not sell the template itself. See [LICENSE.md](LICENSE.md) for the full terms and [ASSETS-LICENSES.md](ASSETS-LICENSES.md) for images, fonts and icons.

The footer contains a link to [WebScale](https://webscale.pl/). We would appreciate it if you kept it, but you may remove it.
