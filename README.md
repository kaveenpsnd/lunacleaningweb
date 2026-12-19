# Luna-siivouspalvelu website

Bilingual (Finnish/English) website for a Finnish home-cleaning company, with a price calculator.
Built with Next.js (App Router, static export), TypeScript and Tailwind CSS, and hosted on
Cloudflare Pages.

> Status: phase 1 (foundation) of the build plan in `CLAUDE.md`. The home page sections are placeholders.

## Scripts

| Command              | What it does                                      |
| -------------------- | ------------------------------------------------- |
| `npm run dev`        | Dev server at http://localhost:3000               |
| `npm run build`      | Static export to `out/`                           |
| `npm start`          | Serve `out/` at http://localhost:3000             |
| `npm run lint`       | ESLint                                            |
| `npm run typecheck`  | Route type generation + `tsc --noEmit`            |
| `npm run format`     | Format with Prettier (`format:check` to check)    |
| `npm test`           | Vitest unit tests (`test:coverage` for report)    |
| `npm run test:e2e`   | Playwright E2E + axe accessibility (build first)  |
| `npm run lighthouse` | Lighthouse mobile + desktop budgets (build first) |
| `npm run check`      | Lint + types + format + unit tests                |

## CI/CD pipeline

`.github/workflows/ci-cd.yml` runs on every pull request and every push to `main`:

```
quality (lint, types, format, unit tests + coverage)  ─┐
build (static export) ─┬─ e2e (Playwright + axe)        ├─► deploy (Cloudflare Pages)
                       └─ lighthouse (score budgets)   ─┘
```

- **Pull request** → preview deploy at `https://<branch>.lunacleaningweb.pages.dev`; the link is
  posted as a PR comment.
- **Push to `main`** → production deploy.
- Deploy only runs when all checks pass. Fork PRs are tested but never deployed.
- Reports (coverage, Playwright, Lighthouse) are uploaded as run artifacts.
- Dependabot opens weekly grouped update PRs for npm packages and GitHub Actions.

### One-time Cloudflare setup

1. Create a free account at https://dash.cloudflare.com.
2. Copy your **Account ID** (Workers & Pages → right sidebar).
3. Create an **API token**: My Profile → API Tokens → Create Token → Custom token with permission
   **Account → Cloudflare Pages → Edit**.
4. In GitHub: Settings → Secrets and variables → Actions → add repository secrets
   `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

The first deploy creates the `lunacleaningweb` Pages project automatically. Until the secrets are
set, the deploy job is skipped with a warning and the rest of the pipeline still runs.

### Recommended: protect `main`

Settings → Branches → add a rule for `main`: require a pull request and require the status checks
`Lint, types, format, unit tests`, `Build static site`, `E2E + accessibility (Playwright)` and
`Lighthouse budgets` to pass.

## Static export notes

`next.config.ts` uses `output: "export"`. Features that need a server (Server Actions, cookies,
redirects/headers in config, proxy, ISR, default image optimisation) and `cacheComponents` /
`partialPrefetching` are not available. See `node_modules/next/dist/docs/app/guides/static-exports.md`.
Use `public/_headers` and `public/_redirects` for Cloudflare Pages headers and redirects.
