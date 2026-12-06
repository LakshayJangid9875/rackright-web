# RackRight website

Marketing site for RackRight, built with Next.js (App Router), React, TypeScript and Tailwind CSS.
All copy, lists and image references live in JSON and are loaded through a service layer, so the
content can later come from a backend without changing the UI.

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values you need
npm run dev                  # http://localhost:3000
```

| Script                 | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Development server (Turbopack)                |
| `npm run build`        | Production build (every page is static)       |
| `npm run start`        | Serve the production build                    |
| `npm run lint`         | ESLint (Next.js core web vitals + TypeScript) |
| `npm run typecheck`    | `tsc --noEmit` in strict mode                 |
| `npm run format`       | Prettier with Tailwind class sorting          |
| `npm run format:check` | Prettier, check only                          |

### Environment variables

| Variable                    | Required       | Purpose                                                                                |
| --------------------------- | -------------- | -------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | For production | Canonical URLs, Open Graph, sitemap and robots. Falls back to `http://localhost:3000`. |
| `CONTENT_API_URL`           | No             | Load content as remote JSON instead of the files in `src/content` (see below).         |
| `NEXT_PUBLIC_FORMS_API_URL` | No             | Send form submissions to a backend. Without it, forms use mock responses.              |

## Routes

| Route             | Content file                        |
| ----------------- | ----------------------------------- |
| `/`               | `src/content/home.json`             |
| `/about`          | `src/content/about.json`            |
| `/contact`        | `src/content/contact.json`          |
| `/privacy`        | `src/content/legal/privacy.json`    |
| `/terms`          | `src/content/legal/terms.json`      |
| `/disclaimer`     | `src/content/legal/disclaimer.json` |
| `/delete-account` | `src/content/delete-account.json`   |
| `/thank-you`      | `src/content/thank-you.json`        |

Header, footer, legal navigation, the help card and the 404 page use `src/content/site.json`.
Every popup (sign in, sign up, forgot password, link sent, one-time code, book a demo, get the
app, thank you, market preview) uses `src/content/modals.json`.

The old `.html` URLs (`/privacy.html` and so on) redirect permanently to the new routes
(`next.config.ts`).

## Project structure

```
src/
  app/              routes, layout, metadata files (icons, sitemap, robots), 404 and error pages
  components/
    layout/         header, mobile menu, footer, scroll-reveal observer
    sections/home/  the home page sections
    sections/pages/ page hero, legal layout, about, contact and delete-account parts, page forms
    modals/         popup host (native <dialog>), triggers and views
    artboard/       scaled compositions from the design (phones, floating cards)
    ui/             buttons, cards, lists, accordion, form fields
    icons/          icon set and brand marks (generated from the original SVG sprite)
  content/          JSON content (the data contract is in lib/schemas.ts)
  lib/              zod schemas, form validators, metadata helper
  services/         content.ts (data access) and forms.ts (submissions)
  hooks/            form submission and countdown hooks
  types/            TypeScript types inferred from the schemas
public/images/      phone mockups, photos and store icons
```

## Content contract (for the backend)

- **The schemas are the contract.** `src/lib/schemas.ts` defines every document with zod, and
  `src/types/content.ts` infers the TypeScript types from them. Components never import JSON
  directly. They receive data from the getters in `src/services/content.ts`.
- **Remote content.** When `CONTENT_API_URL` is set, each getter fetches
  `${CONTENT_API_URL}/<key>.json`, using the keys `site`, `home`, `modals`, `about`, `contact`,
  `delete-account`, `thank-you`, `legal/privacy`, `legal/terms` and `legal/disclaimer`. Every
  response is validated against its schema. Invalid or unreachable content throws a
  `ContentError` that names the document, and is never rendered half-broken. Content is cached
  for an hour (`cacheLife("hours")`).
- **Text conventions** in content strings: `\n` is a line break (hidden on phones in headings
  where the design does so), `*text*` is emphasis, and `[label](/path)` or
  `[label](mailto:…)` is a link. Content can never inject HTML.
- **Actions.** Buttons use `{ "label", "href" }` to link, or `{ "label", "modal" }` to open a
  popup (`signin`, `signup`, `forgot`, `sent`, `otp`, `demo`, `getapp`, `thanks`, `market`).
- **Images.** `{ "src", "alt", "width", "height" }`. Paths are relative to `public/`. Decorative
  images use `"alt": ""`.
- **Layout is not content.** The pixel positions of the phone and card compositions are design
  constants inside the section components, not JSON.

## Forms

All forms are validated in the browser (`src/lib/validators.ts`): required fields, email or
Indian mobile number, a 6-digit code, and the consent and confirmation checkboxes. Submission goes
through `src/services/forms.ts`:

- **Mock (default).** Without `NEXT_PUBLIC_FORMS_API_URL`, a submission resolves after about
  600 ms and nothing is sent.
- **Backend.** With it set, each form is POSTed as JSON to `${NEXT_PUBLIC_FORMS_API_URL}/<form>`.
  The form names are `signin`, `forgot`, `otp`, `signup`, `demo`, `getapp`, `contact` and
  `deleteAccount`. Answer 2xx on success, or 4xx with `{ "message": "…" }` to show that message
  to the visitor.

The contact and delete-account forms go to `/thank-you` on success. Popup forms move to the next
popup.

## Before going live

1. **Connect the forms** to real endpoints (above). Sign in, sign up and the one-time code are
   front-end only today, with no authentication behind them.
2. **Confirm the business details**: `support@rackright.in`, `privacy@rackright.in`,
   `+91 98290 12345`, the Jodhpur address, the "Last updated" dates on the legal pages, and the
   legal text itself. These were carried over from the design as-is.
3. **FAQ answers 2–5** are provisional (`"provisional": true` in `home.json`). The design had no
   text for them, so they were written from the page's own copy.
4. **Images are 1× exports.** Phone mockups look soft on retina screens. Re-export the iPhone
   frames at 2× and replace the files in `public/images/phones/`, keeping the names and updating
   `width`/`height` in the JSON.
5. **App store links.** The store buttons open the "get the app" popup until a store URL is added
   as `href` in `home.json` (`download.stores`).
6. **The 404 page copy** in `site.json` (`notFound`) was written for this build, since the design
   had no 404 page. Review it.
7. Set `NEXT_PUBLIC_SITE_URL` to the production domain.

## Accessibility and performance notes

- Semantic landmarks, one `h1` per page, a skip link, labelled fields with inline errors, and a
  focus-visible outline everywhere.
- Popups use a native `<dialog>`: Escape and backdrop click close it, Tab stays inside, and focus
  returns to the opener.
- The FAQ is an accordion (one item open at a time) and the language picker is a radio group with
  arrow-key support.
- `prefers-reduced-motion` turns off all entrance and scroll animations.
- Every page is statically generated. Only interactive pieces ship client JavaScript, images go
  through `next/image` (AVIF/WebP), and only the Latin font files are preloaded.
