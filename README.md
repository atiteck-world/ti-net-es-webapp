# Ti-Net Engineering Services: Website (Phase 1)

Next.js 16 + Tailwind CSS 4 marketing and service-request site. See [WEBSITE_PLAN.md](WEBSITE_PLAN.md) for the full roadmap.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Where to edit things

| What | File |
|---|---|
| Phone numbers, WhatsApp number, email, hours, **Ti-Net fee %** | `src/lib/site.ts` |
| Services catalogue (categories, services, what's included) | `src/data/services.ts` |
| FAQ | `src/data/faq.ts` |
| Logo | `public/logo.png` (header), `src/app/icon.svg` (browser tab) |
| Colours & fonts | `src/app/globals.css` (`@theme`), `src/app/layout.tsx` |

Adding a service to `services.ts` automatically creates its page, adds it to the request form, the footer, the sitemap and search-engine data.

## Receiving requests and applications

Submissions from **Request a Service** (`/api/request`) and **Join as an Artisan** (`/api/join`) are always written to the server log. To actually receive them, copy `.env.example` to `.env.local` (or set the variables on your host) and enable at least one channel:

- **Google Form + Sheet** (service requests → `GOOGLE_FORM_REQUEST`, artisan applications → `GOOGLE_FORM_JOIN`): run [scripts/google-form-setup.gs](scripts/google-form-setup.gs) once at [script.google.com](https://script.google.com) while signed in to the Ti-Net Google account. It creates the form and a linked response sheet, then prints a `GOOGLE_FORM_REQUEST=...` line to paste into `.env.local` and your host's settings. In the form's **Responses** tab, turn on *Get email notifications for new responses* to get an email for each request.
- **Email**: create a free [Resend](https://resend.com) account, verify your domain, and set `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM`.
- **Google Sheet / any webhook**: set `SUBMISSIONS_WEBHOOK_URL` to an endpoint that accepts JSON (e.g. a Google Apps Script web app that appends a row).

If a channel is configured but fails, the customer sees an error with call/WhatsApp fallbacks, so no request is silently lost.

## Deploy (Cloudflare Workers)

The site runs on Cloudflare Workers through the [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare). Config is in `wrangler.jsonc` and `open-next.config.ts`.

```bash
npm run preview   # build and run locally in the Workers runtime (http://localhost:8787)
npm run deploy    # build and deploy from your machine (asks you to log in to Cloudflare once)
```

**Automatic deploys from GitHub:** in the Cloudflare dashboard go to **Workers & Pages → Create → Import a repository**, pick this repo, and use:

- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`

**Settings:**

- `NEXT_PUBLIC_SITE_URL`: add under **Settings → Build → Variables and secrets**. It is used while building, so redeploy after changing it.
- `GOOGLE_FORM_REQUEST`, `GOOGLE_FORM_JOIN` (and any email/webhook settings): add as **Secrets** under **Settings → Variables and Secrets**, or with `npx wrangler secret put GOOGLE_FORM_REQUEST`.

For local `preview`, put the same values in a `.dev.vars` file (git-ignored). Values in `.env.local` are also bundled when you build on your own machine, but settings stored in Cloudflare always take priority.
