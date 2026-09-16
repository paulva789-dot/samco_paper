# Samco Paper Company Ltd — Website

Marketing site for Samco Paper Company Limited, a Cameroonian paper merchant operating
five sales depots and a conversion factory. Built with React 19, TypeScript, Vite and
React Router, with a small Express backend that forwards contact-form enquiries to the
correct branch office by email.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

| Script            | Purpose                                  |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Vite dev server with HMR                 |
| `npm run build`   | Type-check (`tsc -b`) then bundle        |
| `npm run preview` | Serve the production build locally        |
| `npm run lint`    | ESLint over all `.ts` / `.tsx` files      |

## Project structure

```
src/
  components/    Navbar, Footer, ScrollTop, Reveal (scroll animation), CountUp, Loader
  data/          company.ts (branches, contacts, hours) · products.ts (catalogue)
  i18n/          en.ts / fr.ts dictionaries, LanguageProvider, useLanguage
  pages/         Home, About, Products, Locations, Gallery, Contact, Privacy, NotFound
  seo/           usePageMeta — per-route title, description, canonical, Open Graph
  styles/        tokens.css (design system) + one stylesheet per page/component
  index.css      Reset, base typography, shared utilities (buttons, cards, forms, a11y)
```

Only `Home` ships in the main bundle; every other route is `React.lazy`-loaded.

## Content model

**Never hard-code company facts in a component.** Branch addresses, phone numbers,
emails, opening hours, WhatsApp and social links live in
[`src/data/company.ts`](src/data/company.ts); the sixteen paper and board grades with
their French trade names, grammages, sheet sizes and packing live in
[`src/data/products.ts`](src/data/products.ts). The navbar mega-menu, product filters,
locations page, contact form, footer and structured data all read from those two files.

## Bilingual (EN / FR)

All user-facing copy lives in [`src/i18n/en.ts`](src/i18n/en.ts) and
[`src/i18n/fr.ts`](src/i18n/fr.ts). `fr.ts` is typed against `en.ts`, so a missing or
renamed key is a build error. Components read copy through `useLanguage()`:

```tsx
const { t, lang, format } = useLanguage();
<h1>{t.about.heroTitle}</h1>
format(t.products.showing, { count: 6, total: 16 });
```

The choice persists in `localStorage` and falls back to the browser language; the
provider keeps `<html lang>` in sync.

## SEO

`usePageMeta({ title, description, path })` in each page sets the document title,
description, canonical URL and Open Graph tags on navigation. `index.html` carries
Organization + five LocalBusiness JSON-LD entries, and `public/` holds `robots.txt` and
`sitemap.xml`. Update the sitemap when routes change.

## Design system

All colour, type, spacing, radius, shadow and motion values are CSS custom properties
defined in [`src/styles/tokens.css`](src/styles/tokens.css). Page stylesheets consume
tokens only — no hard-coded hex values — so the palette and dark theme can be changed in
one place.

Brand palette:

| Token           | Value     | Role                                    |
| --------------- | --------- | --------------------------------------- |
| `--maroon`      | `#780000` | Primary — buttons, links, key accents   |
| `--crimson`     | `#C1121F` | Accent — rules, highlights, hover state |
| `--cream`       | `#FDF0D5` | Paper surface — page and band backgrounds |
| `--navy`        | `#003040` | Ink — headings, header, dark base       |
| `--steel`       | `#669BBD` | Supporting — focus rings, informational |

Dark mode is driven by `data-theme="dark"` on `<html>`. The preference is read from
`localStorage` (falling back to `prefers-color-scheme`) by an inline script in
`index.html` so there is no flash of the wrong theme before hydration.

Reusable utility classes live in `index.css`: `.btn` with `.btnPrimary` /
`.btnOutline` / `.btnGhostLight` / `.btnSm`, `.card`, `.card-hover`, `.chip`, `.tile`,
`.sectionTitle`, `.eyebrow`, `.pageHero`, `.pageIntro`, `.input` / `.textarea` /
`.select`, `.skipLink` and `.srOnly`.

Animations respect `prefers-reduced-motion`.

## Backend (contact email sender)

A minimal Express backend in `server/` sends contact emails via SMTP.

1. Copy `server/.env.example` to `server/.env` and fill in your SMTP credentials
   (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `FROM_EMAIL`).
2. Then:

```bash
cd server
npm install
npm start
```

The server listens on port 4000 and exposes `POST /api/contact`. The Vite dev server
proxies `/api` to `http://localhost:4000` (override with the `API_PROXY_TARGET`
environment variable), so the contact form works end to end in development. If SMTP
credentials are absent the server logs simulated sends instead of sending mail.

In production, `/api` must be routed to the Express service by your host or reverse
proxy, and the SPA must fall back to `index.html` for client-side routes.

## Known content gaps

Everything below is marked with a `TODO` in the source or a dashed placeholder panel in
the UI. None of it is invented data — it is waiting on material from the company.

- **Product specifications** in `src/data/products.ts` are indicative industry values for
  each grade, labelled as such in the UI. Replace them with Samco's own stock
  specification sheet.
- **Opening hours** (`company.openingHours` and the `hoursWeekdays/Saturday/Sunday`
  strings in both dictionaries) are assumed — confirm with the head office.
- **WhatsApp number** is assumed to be the head-office line.
- **Social media URLs** in `company.socials` are placeholders.
- **Certifications and mill partnerships** — the About page has a placeholder panel.
- **Photography**: `src/assets/images/yaounde.jpg` is a byte-identical copy of
  `bamenda.jpg`, and several product grades reuse the closest available photo. The
  gallery carries a note asking for more images.
- **Company registration number** (`company.registrationNumber`) is empty; fill it in if
  it should appear in the footer.
