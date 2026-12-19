# TechDB — PhoneInsight

A Next.js App Router site for browsing curated smartphone specifications and comparing devices head-to-head.

## Routes

| Route | View |
| --- | --- |
| `/` | Spotlight (featured device + trending grid); supports `?a=&b=` to deep-link the quick-compare pair |
| `/catalog` | Filterable catalog; `brand`, `price` (`under-800`, `800-1100`, `over-1100`), `ram` (`8gb`, `12gb-plus`), `sort` (`latest`, `price-asc`, `price-desc`), and `page` are synced to the URL |
| `/compare?a=<id>&b=<id>` | Head-to-head Arena |
| `/edit` | The Edit — curated collection with filters |
| `/phones/<id>` | Device detail with full technical breakdown (statically generated) |
| `/info/<slug>` | Studio information pages (`studio`, `about`, `privacy`, `editorial`, `concierge`, `contact`) |

Legacy query URLs from the old single-page version (`/?phone=...`, `/?view=catalog`, `/?page=about`, `/?view=arena&a=...&b=...`) redirect automatically to the canonical routes.

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Set `NEXT_PUBLIC_SITE_URL` to the public origin (e.g. `https://techdb.example`) so canonical links, Open Graph metadata, `sitemap.xml`, `robots.txt`, and structured data point at the production domain. Defaults to `http://localhost:3000`.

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

Devices live in `data/phones.ts` and conform to `types/phone.ts`. Prices are formatted at render time with `formatPrice` from `lib/specs.ts`; the comparison queue is persisted in `sessionStorage`.
