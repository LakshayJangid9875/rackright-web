# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Next.js version

This project uses Next.js 16.5 with React 19.3, `cacheComponents: true` and `partialPrefetching: true`
(`next.config.ts`). APIs differ from older Next.js. Read the guides in `node_modules/next/dist/docs/`
before using a Next.js API you're not sure of. Tailwind CSS v4 runs through a Turbopack loader rule
in `next.config.ts`. There is no `tailwind.config`; theme tokens live in `src/app/globals.css`.

## Commands

```bash
npm run dev            # dev server (Turbopack), http://localhost:3000
npm run build          # production build
npm run lint           # ESLint (next core-web-vitals + TypeScript)
npm run typecheck      # tsc --noEmit (strict)
npm run format         # Prettier with Tailwind class sorting (also sorts classes inside cn())
npm run format:check
```

There is no test suite. Check changes with `typecheck`, `lint` and `build`. The build validates
every JSON content document against its zod schema, so a bad content edit fails the build.

Requires Node.js 20.9+. Copy `.env.example` to `.env.local`. Import alias: `@/*` → `src/*`.

## Architecture

Marketing site for RackRight. All pages are statically generated, except the `/api/auth/*`
and `/api/forms/*` route handlers.

### Content is data, validated by zod

- Every page's copy, lists and image references live in `src/content/*.json`. Components never
  import JSON directly. Server components call the getters in `src/services/content.ts`
  (`server-only`, `"use cache"` + `cacheLife("hours")`).
- `src/lib/schemas.ts` is the content contract. `src/types/content.ts` infers the TS types from it.
  When you add a content field, change the schema, the JSON and the component together.
- With `CONTENT_API_URL` set, the getters fetch `${CONTENT_API_URL}/<key>.json` instead of the
  bundled files. Invalid or missing content throws `ContentError`.
- Content string conventions, rendered by `components/ui/RichText.tsx`: `\n` = line break,
  `*text*` = emphasis, `[label](/path)` = link. Content cannot inject HTML.
- Actions are `{ label, href }` (link) or `{ label, modal }` (opens a popup). Valid modal names
  come from `modalViewSchema` in `schemas.ts`.
- Pixel positions of the phone/card compositions (`components/artboard/`) are design constants in
  the components, not content.

### Modals

`components/modals/ModalProvider.tsx` hosts one native `<dialog>` and switches views
(`views/AuthViews.tsx`, `views/LeadViews.tsx`) by `ModalView`. Its copy comes from
`src/content/modals.json`. `ModalTrigger` and `useModal()` (`modal-context.ts`) open views.
`pendingAuth` in the context carries the OTP challenge from the sign-in view to the code view.
To add a view, change `modalViewSchema`, `modalsSchema`, `modals.json` and the `ActiveView` switch.

### Forms

- Validation for every form is in `src/lib/validators.ts` (`formSchemas`, keyed by form name;
  Indian mobile numbers, `toE164`, `maskMobile`).
- `hooks/useFormSubmit.ts` handles uncontrolled inputs, validation, per-field errors and status.
  By default it submits through `services/forms.ts`, which posts to this site's own
  `/api/forms/<form>` (`src/app/api/forms/[form]/route.ts`). That route validates again and calls the
  backend's `POST /api/v1/public/leads`, where each request becomes a contact with a follow-up in the
  platform's own CRM. No accounts are created or deleted by it.
  Pass a custom submitter as the third argument to send elsewhere (sign-in does this).

### Mobile-OTP sign-in and admin handoff

- Browser: `services/auth.ts` posts only to this site's own `/api/auth/otp/request` and
  `/api/auth/otp/verify` (`src/app/api/auth/otp/*/route.ts`).
- Server: `lib/server/rackright-auth.ts` (`server-only`) forwards to
  `${RACKRIGHT_API_URL}/api/v1/auth/otp/*`. The backend's CORS policy blocks the website's origin,
  so these calls never come from the browser. The routes reject requests without a same-origin
  `Origin` header (`isSameOrigin`).
- On a successful verify, the backend's token pair is stored as the admin app's HttpOnly session
  cookies `rr_at` / `rr_rt` for `AUTH_COOKIE_DOMAIN`, and the client is sent to
  `ADMIN_DASHBOARD_URL`. This works only when the site and the admin app share a parent domain.
- The backend never self-registers users, so "sign up" is a request-access lead form.
- **Testing caution:** the live backend (rackright-backend.ai0.dev) sends real SMS. Test against a local
  one (`rackright` repo, `pnpm api:dev` on :4000 and `pnpm web:dev --port 3001`): it only logs the code.

### Other

- Legacy `.html` URLs redirect permanently in `next.config.ts`.
- `src/app/sitemap.ts`, `robots.ts` and `lib/metadata.ts` use `NEXT_PUBLIC_SITE_URL`.
- Icons in `components/icons/*-data.ts` were generated from the original SVG sprite.
- Accessibility is a requirement: one `h1` per page, labelled fields with inline errors, focus
  trapping in the dialog, and `prefers-reduced-motion` support.

Parts of `README.md` are older than the auth work: it still lists `forgot`/`sent` modals. Trust the code over the README.
