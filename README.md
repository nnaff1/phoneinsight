# TechDB — PhoneInsight

A Next.js App Router site for browsing curated smartphone specifications and comparing devices head-to-head.

## Routes

| Route | View |
| --- | --- |
| `/` | Spotlight (curated, auto-rotating featured device with manual controls + trending grid); supports `?a=&b=` to deep-link the quick-compare pair |
| `/catalog` | Filterable catalog; `brand`, `price` (`under-800`, `800-1100`, `over-1100`), `ram` (`8gb`, `12gb-plus`), `sort` (`latest`, `price-asc`, `price-desc`), and `page` are synced to the URL |
| `/compare?a=<id>&b=<id>` | Head-to-head Arena with a weighted, explained spec verdict |
| `/edit` | The Edit — curated collection with filters |
| `/phones/<id>` | Device detail with full technical breakdown (statically generated) |
| `/phones/<id>/og` | 1200×630 share image for a device (pre-rendered at build) |
| `/compare/og?a=<id>&b=<id>` | 1200×630 share image for an Arena matchup, including the spec verdict |
| `/info/<slug>` | Studio information pages (`studio`, `about`, `privacy`, `editorial`, `concierge`, `contact`) |
| `/admin` | Password-protected catalog manager: add, edit, and delete devices (details below) |

Device and Arena pages expose Open Graph and Twitter image metadata pointing at the share cards above. Set `NEXT_PUBLIC_SITE_URL` to your production origin so social crawlers receive absolute URLs.

Legacy query URLs from the old single-page version (`/?phone=...`, `/?view=catalog`, `/?page=about`, `/?view=arena&a=...&b=...`) redirect automatically to the canonical routes.

Global navigation search matches names, brands, and every technical spec, highlights matched terms, and is keyboard-driven: press `/` or `Ctrl/⌘K` to focus, use `↑`/`↓` to move through results, `Enter` to open, and `Esc` to dismiss.

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Set `NEXT_PUBLIC_SITE_URL` to the public origin (e.g. `https://techdb.example`) so canonical links, Open Graph metadata, `sitemap.xml`, `robots.txt`, and structured data point at the production domain. Defaults to `http://localhost:3000`.

The admin panel requires `ADMIN_PASSWORD` (and optionally `ADMIN_SESSION_SECRET` for signing the session cookie) in `.env.local`. Sessions last 8 hours.

## Scripts

```bash
pnpm dev        # development server
pnpm build      # production build (route + type checks)
pnpm start      # serve production build
pnpm lint       # ESLint
pnpm typecheck  # TypeScript, no emit
pnpm test       # Vitest unit tests
```

CI runs lint, typecheck, tests, and build on every push and pull request (`.github/workflows/ci.yml`).

## Data

Devices live in `data/phones.json`, imported by `data/phones.ts`, and conform to `types/phone.ts`. Prices are formatted at render time with `formatPrice` from `lib/specs.ts`; the comparison queue is persisted in `sessionStorage`.

The `/admin` panel writes directly to `data/phones.json` through its API routes. In development those edits show up immediately. In production (`pnpm build` + `pnpm start`), device pages, OG images, and the sitemap are pre-rendered at build time, so re-run the build/deploy to publish admin edits. The writer assumes a local/persistent filesystem; move to a shared database or KV store before deploying to a serverless/ephemeral host.
