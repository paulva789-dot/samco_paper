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
  pages/         Home, About, Products, Locations, Contact, NotFound
  styles/        tokens.css (design system) + one stylesheet per page/component
  index.css      Reset, base typography, shared utilities (buttons, cards, forms, a11y)
```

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

- `src/assets/images/yaounde.jpg` is currently a duplicate of `bamenda.jpg`; a real
  photograph of the Yaoundé branch is needed.
- Social media links in the footer and on the contact page point to placeholder profile
  URLs pending confirmation of the official accounts.
