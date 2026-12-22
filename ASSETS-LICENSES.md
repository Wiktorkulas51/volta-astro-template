# T006 Volta, asset sources and licenses

## Volta demo photography

The thirteen photographs in `public/images/volta/` were generated with OpenAI's built-in image generator on 2026-10-23 for this template. They depict fictional people and illustrative properties, installations and projects. They are not evidence of actual work, qualifications, customers or employees of Volta Instalacje. No reference-library photographs or third-party brand assets were copied into these files.

The four revised image briefs are recorded below. The common direction is realistic Polish homes and small businesses, charcoal workwear, restrained yellow details and soft warm daylight. Tools and equipment are unbranded. The set is illustrative and does not establish technical compliance of a real installation.

| File | Intended use | Source |
| --- | --- | --- |
| `hero-electrician.webp` | Homepage photography | OpenAI image generation, AI |
| `service-installations.webp` | Domestic electrical installation | OpenAI image generation, AI |
| `service-inspections.webp` | Inspections and testing | OpenAI image generation, AI |
| `service-solar.webp` | Completed photovoltaic installation | OpenAI image generation, AI |
| `service-storage.webp` | Battery storage | OpenAI image generation, AI |
| `service-ev.webp` | EV charging | OpenAI image generation, AI |
| `service-smart-home.webp` | Home automation | OpenAI image generation, AI |
| `team.webp` | Illustrative team | OpenAI image generation, AI |
| `about-team.webp` | About page header, three electricians planning work beside a charcoal van | OpenAI built-in image generation, AI, 2026-10-23 revision |
| `about-workshop.webp` | Workshop preparation | OpenAI image generation, AI |
| `project-home.webp` | Open residential distribution board and voltage testing | OpenAI built-in image generation, AI, 2026-10-23 revision |
| `project-business.webp` | Electrician installing track lighting, cable tray and junction boxes | OpenAI built-in image generation, AI, 2026-10-23 revision |
| `project-energy.webp` | Inverter and battery configuration in a garage, solar roof visible outside | OpenAI built-in image generation, AI, 2026-10-23 revision |

The revised project photographs use approximately 16:10 framing. The new about header uses approximately 21:9 framing, with three crew members discussing a work plan, faces in the upper half. All four use soft daylight, charcoal workwear with small yellow details, gloves and safety glasses. Prompts exclude text, logos, watermarks and readable labels. The about header is a separate image from the homepage team photograph. Each generated PNG was processed with the image optimization script into WebP quality 85, stripping provenance and other metadata.

Deliverables are WebP files, optimized at quality 85 without EXIF, XMP or C2PA metadata. AI output usage remains subject to the applicable OpenAI terms. No third-party photographer license or model release is asserted. Replace or review these demo materials for a real business publication.

## Fonts, icons and brand

- Barlow Condensed (`@fontsource/barlow-condensed`) and Onest (`@fontsource-variable/onest`), both SIL Open Font License 1.1, self-hosted at build time. No requests to Google Fonts.
- Interface and service icons in `src/components/ui/atoms/VoltGlyph.astro` are drawn for this template.
- The Volta logo and symbol (`public/logo*.svg`, `public/favicon.svg`, `public/favicon-32x32.png`, `public/apple-touch-icon.png`) are a fictional brand drawn for this template. Replace them with the client's own brand.

The site loads every image, font and icon from its own files: no asset is requested from an external host.

## Inherited starter assets

The assets in `public/assets/placeholders/` are neutral demonstration assets from the base starter. Before using Volta in a commercial website, replace them with assets for which you or the final client have documented usage rights.

The local font files and icon package must be checked against their current upstream licenses before redistribution.

You are responsible for checking the license of every image, font, icon and video, replacing demonstration assets where necessary, and obtaining permission for trademarks, logos and people shown in images.

## Asset replacement checklist

- [ ] Hero image replaced.
- [ ] Project images replaced.
- [ ] Team and avatar images replaced.
- [ ] Open Graph image checked.
- [ ] Favicon and logo checked.
- [ ] Font licenses checked.
- [ ] No private client asset remains in the project.

## Open Graph image

`public/og-image.png` was generated on 2026-10-29 using the built-in OpenAI image generator in Codex, with the template hero image as a visual reference.

## UI components

The components in `src/components/starwind/` come from [Starwind UI](https://starwind.dev/) and are covered by the MIT License. Its copyright and license text is in `src/components/starwind/LICENSE`.

## README screenshot

`docs/screenshot.webp` is a screenshot of this template. It shows the assets listed above.
