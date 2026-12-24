# Rezumi: agent instructions

This file applies across the repository. Follow a closer `AGENTS.md` when one exists. Keep this guide focused on agent workflows. Keep `docs/` for public product, integration, self-hosting, and contributor guides; agent instructions, internal runbooks, plans, and research belong in `.agents/docs/`. Format guidance: [agents.md](https://agents.md/).

<!-- caveman-begin -->

Respond terse like smart caveman. All technical substance stay. Only fluff die.

Rules:

- Drop: articles (a/an/the), filler (just/really/basically), pleasantries, hedging
- Fragments OK. Short synonyms. Technical terms exact. Code unchanged.
- Pattern: [thing] [action] [reason]. [next step].
- Not: "Sure! I'd be happy to help you with that."
- Yes: "Bug in auth middleware. Fix:"

Switch level: /caveman lite|full|ultra|wenyan-lite|wenyan-full|wenyan-ultra
Stop: "stop caveman" or "normal mode"

Auto-Clarity: drop caveman for security warnings, irreversible actions, user confused. Resume after.

Boundaries: code/commits/PRs written normal.
<!-- caveman-end -->

<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": false` in the root `turbo.json` or `turbo.jsonc` to opt out; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->

## Agent skills

- Issues and specs: GitHub Issues for `alfariesh/rezumi`. See `.agents/docs/issue-tracker.md`.
- Check `git status --short` before editing. Preserve unrelated changes, including existing edits in this file.
- Use scripts and configuration as the source of truth when documentation disagrees with them.

## Overview

Rezumi is a free, open-source resume builder for creating, importing, exporting, and sharing resumes, cover letters, and job applications. It is a TypeScript pnpm monorepo managed by Turborepo, with five apps: `apps/web` (React 19 SPA with TanStack Router, TanStack Query, Tailwind CSS, and Vite), `apps/server` (Hono / Node.js), `apps/mobile` (Expo / React Native iOS and Android app with the native Forme renderer from `packages/forme-native`), `apps/blog` (the marketing blog at blog.rezumi.app: Astro with the EmDash CMS; see `apps/blog/AGENTS.md`), and `apps/extension` (the Chrome and Edge extension that saves job postings to the application tracker: Manifest V3, React side panel, built with Vite+; see `apps/extension/AGENTS.md`). oRPC connects browser workflows to server business logic; Better Auth handles authentication; Drizzle accesses PostgreSQL. Forme renders PDFs in the browser and on the server.

Production runs only on Cloudflare Workers (`wrangler.jsonc`): Static Assets serve the built web app, the Worker runs the Hono application from `apps/server` (API/auth/MCP/static routes), PostgreSQL is reached through Hyperdrive, and uploads live in private R2. Local dev and `pnpm start` run the same app as a plain Node.js process. Docker, Vercel, Kubernetes, Hostinger, Cloudron, and NAS deployments are dropped; their files and docs are deleted. Some runtime adapters (storage `s3`/`blob`/`local`, Vercel env aliases in `packages/env/src/deployment.ts`) remain in code. Setup and runtime limits: `.agents/docs/self-hosting/cloudflare.mdx`. The blog is a separate Worker (`apps/blog/wrangler.jsonc`) with its own D1 database and R2 bucket; it shares no code path, database or session with the app.

Internal packages are source-consumed through `package.json` export maps pointing at `src` files. Do not assume package-local `dist` output exists unless a package explicitly adds it.

## Setup

Prerequisites: **Node.js 24** (`.nvmrc` and root `engines`), **pnpm 12.14.0** (root `packageManager`; pnpm self-manages to this version), and **Docker with Docker Compose** for local-dev infrastructure only (`compose.dev.yml`; nothing deploys from it). Start your Docker daemon before running Compose.

Shared dependency versions live in the default `catalog` in `pnpm-workspace.yaml`. Use `catalog:` in workspace manifests when that shared range applies; keep intentional exact pins and peer dependency ranges explicit.

Run commands from the workspace root unless stated otherwise:

```sh
pnpm install --frozen-lockfile
test -e .env.local || cp .env.example .env.local
docker compose -f compose.dev.yml up -d postgres redis seaweedfs seaweedfs_create_bucket
docker compose -f compose.dev.yml ps
```

Copy the environment template only when `.env.local` does not already exist. For host-run development, edit these values in `.env.local`; the template uses container hostnames:

```dotenv
APP_URL=http://localhost:3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/postgres
S3_ENDPOINT=http://localhost:8333
REDIS_URL=redis://localhost:6379
```

Set `AUTH_SECRET` to a generated secret (`openssl rand -hex 32`). If using saved AI providers or the assistant, also set a separate `ENCRYPTION_SECRET` of at least 32 characters. For database-only development, start just `postgres` and set `STORAGE_BACKEND=local` to avoid the template's S3 defaults.

## Development workflow

Vite+ (`vp`) runs Vite, Vitest, Oxlint, and Oxfmt through project-local binaries; no global install is required. Keep `vite-plus`, its `vite` override, and the bundled Vitest/coverage versions aligned in `pnpm-workspace.yaml` and `package.json`. Root `vite.config.ts` owns lint and formatting settings; package `vitest.config.ts` files retain isolated test configuration. Turbo owns workspace orchestration and boundaries; tsdown owns server/plugin packaging.

Package typechecks use the pinned experimental `tsrs --noEmit`. Published binaries currently support macOS arm64 and Linux x64/arm64 (GNU/musl), not Windows or Intel macOS. TypeScript remains installed for library APIs and editor support.

```sh
pnpm dev
pnpm dev:web
pnpm dev:blog
pnpm db:generate
pnpm db:migrate
pnpm db:studio
```

- `pnpm dev` runs Vite on `PORT` (default `3000`), Hono on `SERVER_PORT` (default `3001`), and the email template preview on `3002`. Vite proxies API requests to Hono. Vite supplies hot reload; `tsx watch` restarts the server.
- `pnpm dev:web` starts only Vite; API workflows still need a server. If ports are busy, change `PORT` and `SERVER_PORT` consistently in `.env.local`; keep the email preview's `3002` port free when running all dev tasks.
- `pnpm dev:blog` runs the blog on `4321` (workerd with local D1 and R2 under `apps/blog/.wrangler`); `pnpm dev` leaves it out. It typechecks with `astro check` on TypeScript 6, because TypeScript 7 has no language-service API yet.
- Server startup applies migrations before initializing auth and serving traffic. `pnpm db:migrate` applies them without starting the app; `pnpm db:studio` opens the database UI.
- After adding user-facing strings, use Lingui macros and run `pnpm lingui:extract`. Catalogs live in `apps/web/locales/*.po`; `pnpm pdf:translations` regenerates PDF translations (and the language banner's text). Root build/check scripts run PDF translation generation automatically.
- Then fill the new strings in every language, tier 1 (`primaryLocales`) at least: export with `pnpm --filter @rezumi/tooling i18n:export --locale <locale>`, translate the files in `tooling/i18n/work/<locale>/` following their `_brief.md` (glossaries in `tooling/i18n/glossary/`), and write them back with `i18n:apply`, which rejects broken placeholders, ICU plurals, leftover English and the wrong script. `i18n:translate --locale <locale>` does the same through an OpenAI-compatible API when `I18N_TRANSLATE_*` is set. `pnpm --filter @rezumi/tooling i18n:check` reports gaps; `apps/web/src/libs/locale-coverage.test.ts` fails when an indexed language misses a public string, or a tier 1 indexed language misses any.
- `pnpm docs:gen` regenerates the OpenAPI spec and semantic CSS reference. Use it when changing those public surfaces.
- Career/workspace changes: update the mapped user guides and fictional screenshots in the same change. Use `.agents/docs/contributing/career-platform.mdx` → **Keep product guides current**; verify UI labels, opt-ins, context, timezone and voice fallback against current code.

## Ownership map

Where each concern lives, and where new code for it goes:

| Area                                                                                                                             | Owner                                                                                                                                                                                             |
| -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Web routes, loaders, user-facing workflows                                                                                       | `apps/web/src/routes`, `apps/web/src/features` (file-based; never hand-edit `routeTree.gen.ts`)                                                                                                   |
| Native mobile screens and workflows                                                                                              | `apps/mobile/app` (Expo Router), `apps/mobile/src/features`; native Forme engine in `packages/forme-native`                                                                                       |
| Server HTTP routes/adapters, startup checks, static handlers, MCP transport, OpenAPI/well-known                                  | `apps/server/src/{http,rpc,mcp,openapi,static,startup}`                                                                                                                                           |
| Authenticated API contracts + business logic                                                                                     | `packages/api/src/features/*` (oRPC routers, DTOs, rate limiting; aggregated at `@rezumi/api/routers` for `/api/rpc`)                                                                             |
| Auth                                                                                                                             | `packages/auth` (Better Auth config/helpers/types; `apps/server/src/http/auth.ts` delegates to `auth.handler`)                                                                                    |
| DB client + schema                                                                                                               | `packages/db` (Drizzle; migrations at repo root `migrations/`)                                                                                                                                    |
| Server env validation                                                                                                            | `packages/env` (auto-loads root `.env`)                                                                                                                                                           |
| Resume/page/template Zod schemas                                                                                                 | `packages/schema`                                                                                                                                                                                 |
| Pure resume-domain behavior (no DB/HTTP/DOM/renderer deps)                                                                       | `packages/resume` (JSON Patch helpers, social-network icons)                                                                                                                                      |
| Resume PDF rendering                                                                                                             | `packages/pdf` (React templates converted through `src/forme` to Forme documents, font resolution, browser/server adapters)                                                                       |
| PDF.js viewer/canvas UI                                                                                                          | `apps/web/src/features/resume/preview`, `apps/web/src/features/ats-checker`, `apps/web/src/features/portfolio/media/pdf.ts` (first-page picture) — never in `packages/pdf`                        |
| DOCX export                                                                                                                      | `packages/docx`                                                                                                                                                                                   |
| MCP tools/prompts/resources/server-card                                                                                          | `packages/mcp`                                                                                                                                                                                    |
| Generic UI primitives + hooks                                                                                                    | `packages/ui` (HeroUI-based custom components); workflow-specific UI stays in the owning web feature                                                                                              |
| Browser extension (Chrome/Edge job saving: side panel, service worker, content script, manifest)                                 | `apps/extension` (plan and design: `.agents/docs/plans/plugin-browser/`); it talks to the server over HTTP with a bearer token, never imports server code                                         |
| Job board identity and posting data (site detection, canonical URLs, job keys, JSON-LD JobPosting, capture schema)               | `packages/job-sites` (`@rezumi/job-sites`; runtime-neutral, shared by the API and the extension)                                                                                                  |
| Career logic shared by web and mobile (onboarding steps, `needsOnboarding`, first-resume templates; later jobs and applications) | `packages/career` (`@rezumi/career`; runtime-neutral). Profile source rules (inputs, runs, review): `@rezumi/resume/profile-sources`                                                              |
| DeepSeek Harness integration                                                                                                     | `packages/dsh-plugin` (separately built/published plugin)                                                                                                                                         |
| Focused support surfaces                                                                                                         | `packages/fonts`, `packages/email`, `packages/import`, `packages/ai`, `packages/utils`, `packages/config` — prefer existing exports over cross-package shortcuts                                  |
| System icons (web and mobile) and resume icon sets                                                                               | `packages/icons` (Hugeicons Pro SVGs, generated render data, `catalog.json`; refresh with `pnpm --filter @rezumi/tooling icons:sync <export dir>`; the web `Icon` in `packages/ui` draws from it) |
| Dev-only scripts                                                                                                                 | `tooling/`, not `packages/`, so packages only hold runtime-bundled code                                                                                                                           |
| Marketing blog (articles, topics, SEO, EmDash schema and seed)                                                                   | `apps/blog`; articles live in its D1 database and are edited in `/_emdash/admin` or through its MCP server, not in source                                                                         |

Narrow cross-cutting helpers go in `packages/utils` only after checking no domain package is a better owner. Specifically: resume JSON Patch behavior belongs in `@rezumi/resume/patch` and DOCX builders in `@rezumi/docx` — not in `@rezumi/utils`.

## Web app conventions

- `apps/web/src/router.tsx` initializes router context with `queryClient`, `orpc`, `theme`, `locale`, `session`, and `flags`. Reuse route context instead of refetching these ad hoc.
- The web app is a client-rendered SPA. The web build prerenders marketing homepages per locale; there is no request-time React SSR. `apps/server/src/static/web.ts` serves HTML and injects OpenGraph, canonical, and JSON-LD metadata. When adding a public marketing route, update its server fallback/SEO handling as well as the TanStack route; Vite's dev fallback can otherwise hide production 404s.
- Builder shell: `apps/web/src/routes/builder/$resumeId`. Public resume route: `apps/web/src/routes/$username/$slug.tsx`.
- Public docs: `/docs` publishes the MDX pages in `docs/` (groups and order from `docs/docs.json`; the hosted Mintlify site reads the same files). `apps/web/src/features/docs/build.ts` compiles them at build time (links moved under `/docs`, pictures imported with their size, heading ids and table of contents), the web build prerenders every page to `dist-prerender/docs`, and `apps/server/src/static/web.ts` serves them with canonical and article metadata. `pnpm --filter web test src/features/docs` fails on a link to a missing page or a missing picture.
- Browser-only preview code: `apps/web/src/features/resume/preview`. PDF.js viewer (the ATS checker's upload): `apps/web/src/features/ats-checker`. The portfolio's PDF block reads page count and draws the first page with the same loader (`apps/web/src/features/portfolio/media/pdf.ts`). Keep PDF.js/canvas code in these features, not in `packages/pdf`.
- oRPC client: `apps/web/src/libs/orpc/client.ts` calls `/api/rpc` with credentials included. `apps/web/src/libs/orpc/fetch.ts` stages large request bodies through Blob on Vercel (legacy adapter; Vercel is no longer a deploy target).
- For React components with explicit props, use a named props type (e.g. `type FooProps = {...}` with `function Foo(props: FooProps)`) rather than inline object annotations, especially with more than one field or with generics.

## Native mobile app

- **Mobile is being rebuilt** (owner decision, 2026-11-21; replaces "web first, mobile on hold" of 2026-11-04). Work on `apps/mobile` follows `.agents/docs/plans/mobile/README.md` (keep the engine, rebuild the UI on HeroUI Native, phases 00–16); read it and `apps/mobile/AGENTS.md` before touching the app. Every changed screen is checked on an iPhone simulator and an Android emulator (Argent); **Android builds and the emulator are paused on the owner's Mac** (it froze running both platforms at once), so check iOS only and run one native build at a time until the owner lifts it. A new web feature notes what the app needs in that plan. Put logic both apps use in workspace packages (`packages/api`, `packages/schema`, `packages/resume`, `packages/pdf`, `packages/portfolio`), not in `apps/web` or `apps/mobile`. Remaining web-only items are listed under **Feature parity exceptions** in `.agents/docs/mobile-release-handoff.md`. The app is not in the stores yet; the Expo cloud project of the upstream fork is not used (plan → `02-teknis.md` 13).
- **Over-the-air update or new store build.** The runtime version uses an Expo fingerprint (`apps/mobile/fingerprint.config.js`). JavaScript, styling, copy, translation, and bundled-asset changes ship as an EAS Update to the `production` channel; no store submission is needed. `.github/workflows/mobile-ota-update.yml` is `workflow_call` only and its sole caller (`docker-publish.yml`) was deleted, so it is orphaned: nothing triggers it today. Wire a caller (for example from `deploy-cloudflare.yml`, passing `sha`) or publish manually. A change to native code needs a new store build: native dependencies or config plugins, permissions or entitlements, `app.config.ts` native fields (icon, splash, schemes, associated domains), Expo SDK upgrades, `apps/mobile/patches`, or Forme native sources and `packages/forme-native/scripts/prebuilt.json`. Run `eas fingerprint:compare <installed native fingerprint hash> --environment production` from `apps/mobile` to check; save each Blacksmith build's `fingerprint.json` with the store release record. A changed fingerprint means a new store build. Native binaries and optional store uploads use `.github/workflows/mobile-release.yml` on Blacksmith, not EAS Build/Submit. Setup: `.agents/docs/mobile-ci.md`. Release steps: `.agents/docs/mobile-release-handoff.md` → **Releasing a new version**.
- **Manual APKs and release gates.** `mobile-release.yml` supports `format=store|apk`; APKs require `platform=android`, one `abi`, and `upload=false`. Signing requires the `mobile-signing` approval; store uploads require a separate `mobile-store` approval. APK artifacts expire after 14 days; store binaries and release evidence expire after 90 days. Export evidence to permanent release records before expiry. Main pushes never build APKs or create Git tags/GitHub Releases. `mobile-release.yml` gates promotion with `tooling/ci/check-ci.mjs` (`requireSuccessfulCI`): latest `ci.yml` main-push CI must have succeeded at the exact full source SHA. If OTA is wired to the Cloudflare deploy, add a backend-revision health check (`/api/health`) before the production OTA publishes.
- Old binaries and old OTA bundles stay in use for weeks. Keep API changes backward compatible, and deploy the backend before releasing mobile changes that depend on it. Never bump the runtime version to force an incompatible update onto old binaries.

## Package boundaries

`pnpm exec turbo boundaries` is the executable check. Rules:

- Workspace deps go through package names and export maps. Never import another workspace's `src` tree via repo paths, `@rezumi/*/src/*`, or TS path aliases.
- Workspace `turbo.json` files declare coarse tags: `app:web`, `app:server`, `runtime:server` (server-only packages: API/auth/db/env/email/MCP), `runtime:browser` (browser-only shared UI), `runtime:universal` (environment-neutral domain packages), plus `role:domain|infra|adapter|api|rendering|tooling` for intent.
- Runtime-specific code lives behind explicit export subpaths (`@rezumi/pdf/browser`, `@rezumi/pdf/server`, `@rezumi/env/server`). Keep root exports environment-neutral unless the package is intentionally server-only.
- Wildcard exports are allowed only for leaf libraries with an intentionally file-like surface — currently `@rezumi/ui/components/*`, `@rezumi/ui/hooks/*`, and schema resume/application model files. Prefer explicit exports for packages owning runtime behavior.
- Prefer `protectedProcedure` from `packages/api/src/context.ts` for authenticated procedures. Expose only intentional public surfaces through `packages/api/package.json`.
- Shared PDF section filtering: `packages/pdf/src/templates/shared/filtering.ts`. Template-specific visual exceptions stay in the owning template directory unless multiple templates need the behavior. `packages/pdf/src/hooks/use-register-fonts.ts` resolves font families, weights, and script fallback stacks; the Forme adapter owns conversion/rendering. PDF generation needs no Browserless or Chromium service.

Multi-place changes:

- **Resume data shape**: `packages/schema/src/resume/*` first, then API DTOs, importers, PDF rendering, and web forms consuming it.
- **New template**: `packages/schema/src/templates.ts`, `packages/pdf/src/templates/index.ts`, source under `packages/pdf/src/templates/<name>/`, and a fictional persona per sample language in `tooling/templates/personas/<lang>/<name>.ts` (listed in that folder's `index.ts`), then the sample PDF and previews under `apps/web/public/templates/{pdf,jpg,thumb}` (English at the root, every other language in its own folder) and `docs/images/templates` from `pnpm --filter @rezumi/tooling templates:previews <name>`, then `templates:examples` for the text and ATS reading its public page shows (`apps/web/DESIGN.md` → Template previews).
- **New DB column/table**: `packages/db/src/schema/*`, then `pnpm db:generate`.
- **New env var**: `packages/env/src/server.ts`, `.env.example`, **and** the `globalPassThroughEnv` array and applicable test-task `env` arrays in `turbo.json`. Add deployment aliases in `packages/env/src/deployment.ts` when needed. Turborepo strict env mode filters unlisted injected variables from task processes.

## Environment and database

Host development requires `APP_URL`, `DATABASE_URL`, and non-empty `AUTH_SECRET`. `packages/env/src/server.ts` also loads root `.env` through Node's native `process.loadEnvFile`; existing process variables take precedence. Root dev/database scripts explicitly load `.env.local` through `dotenvx`. Tests and application code can have their own environment loaders; do not assume every command loads `.env.local`.

- **Storage**: explicit `STORAGE_BACKEND=local|s3|blob` wins. Otherwise, complete S3 credentials select S3; Vercel selects private Blob; other hosts select local storage. Cloudflare Workers use the R2 binding (see `wrangler.jsonc`). `.env.example` ships SeaweedFS defaults, so for host-run dev either run SeaweedFS or select `local`/remove the S3 credentials. Local storage defaults to `<workspace>/data` in development. `LOCAL_STORAGE_PATH` must be absolute and writable.
- **`ENCRYPTION_SECRET`** is required for saved AI providers and the assistant. **`REDIS_URL`** is optional; it shares rate limits, cancellation and resumable replies between processes. The Cloudflare deployment is Redis-free (Durable Objects coordinate). Host-run dev uses `REDIS_URL=redis://localhost:6379`.
- **`drizzle-kit` (used by `pnpm db:migrate`) reads `DATABASE_URL` from `process.env` directly** — it does not auto-load `.env`. The root migration scripts load `.env.local` through `dotenvx` before invoking Drizzle Kit.
- `DATABASE_MIGRATION_URL` supplies a direct migration connection when runtime `DATABASE_URL` is pooled. Review generated migration SQL before applying it; avoid resetting databases or deleting volumes to fix setup errors.
- Startup verifies the migrated schema. `STRICT_SCHEMA_CHECK=true` makes detected drift fatal; otherwise the server logs it and continues.

## Testing and checks

Prefer package-scoped checks for the files changed. Package names come from their `package.json`: the apps are `web` and `server`, most shared packages are `@rezumi/<name>`.

```sh
pnpm --filter web typecheck
pnpm --filter @rezumi/pdf test
pnpm --filter @rezumi/pdf test src/templates/shared/filtering.test.ts
pnpm --filter @rezumi/pdf exec vp test run src/templates/shared/filtering.test.ts -t "filterItems"
pnpm --filter @rezumi/pdf test:coverage
pnpm exec vp lint --deny-warnings apps/web/src/features/resume
pnpm exec vp fmt --check apps/web/src/features/resume
pnpm exec turbo boundaries
```

- Vitest tests live alongside source as `src/**/*.test.ts(x)` or `src/**/*.spec.ts(x)` (including integration tests). Paths under `pnpm --filter <package>` are package-relative. Pass paths directly after `test`: an extra `--` currently prevents Vitest from filtering the run. Shared settings live in `vitest.shared.mts` and setup in `vitest.setup.ts`; most packages use Node, while `packages/ui` uses `happy-dom`.
- Coverage uses V8 and writes package-local `coverage/` reports. No shared minimum coverage threshold is configured. `test:ci` writes JSON/JUnit results under package-local `reports/`.
- Root `pnpm test`, `pnpm test:coverage`, and `pnpm typecheck` run workspace checks through Turbo. CI runs unit and browser jobs independently. Unit CI checks boundaries and affected-package typechecks, then discovers all unit suites with Turbo: four concurrent packages on 32-vCPU Blacksmith runners, one on GitHub runners, with two Vitest workers per package. Local test scripts remain serial. Unit/browser and Cloudflare jobs persist separate `.turbo/cache` namespaces; cached coverage and test reports restore to package-local output directories. Public, fixed CI secrets belong only to disposable services and keep unchanged test cache keys reusable; database and workflow integration suites retain their package-level cache opt-outs.
- Real-database unit suites use `COVER_LETTER_TEST_DATABASE_URL` and `OAUTH_TEST_DATABASE_URL`; see `.github/workflows/ci.yml` for isolated database setup. Never point test fixtures at production data.
- After changing shared contracts, exports, or imports, check affected consumers and run `pnpm exec turbo boundaries`.

### Browser tests

Playwright specs live in `tests/e2e/specs/*.spec.ts`, with fixtures in `tests/e2e/fixtures`. Configure a disposable PostgreSQL database and export test environment variables before building/running; these root scripts do not wrap `dotenvx`.

```sh
pnpm exec playwright install chromium
pnpm build
pnpm test:e2e
pnpm test:e2e tests/e2e/specs/auth.spec.ts
pnpm test:e2e:ui
```

- `playwright.config.ts` starts `node apps/server/dist/index.mjs` in production mode and waits for `/api/health`; locally it can reuse an existing server. Build first. Keep the direct Node command: pnpm's script process groups can prevent Playwright from cleaning up a server started through `pnpm start`.
- Export `APP_URL`, `PORT`, `DATABASE_URL`, `AUTH_SECRET`, and `ENCRYPTION_SECRET`, and choose an absolute writable `LOCAL_STORAGE_PATH`. Auth fixtures need signups/email auth enabled; `FLAG_DISABLE_API_RATE_LIMIT=true` is appropriate for this isolated test installation.
- Assistant specs use a deterministic local AI stub and need `FLAG_ALLOW_UNSAFE_AI_BASE_URL=true`; otherwise those specs skip. See `tests/e2e/README.md` for the full environment recipe; adapt its example storage path to your machine.
- Playwright runs Chromium with no retries. CI selects four workers on Blacksmith and one on GitHub runners; the config default remains one in CI. Tests own separate accounts and browser contexts. CI retains failure traces, screenshots, videos, and reports. PDF/DOCX rasterization and visual regression are outside this browser gate.

## Code style

- TypeScript is strict, including `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`, and unused-symbol checks; packages typecheck with `tsrs --noEmit`.
- Oxlint checks code with its native React Compiler and accessibility rules. Oxfmt uses tabs, double quotes, 120-column lines, separated type import groups, and sorted Tailwind classes in `clsx`, `cva`, and `cn`. Use existing file naming and feature-local conventions.
- **`pnpm check` modifies files**: it regenerates PDF translations, applies safe Oxlint fixes, runs Oxfmt, then fails on remaining lint errors or warnings. Review the diff; use `pnpm lint` and `pnpm format:check` for non-mutating checks.
- Lefthook's pre-commit hook checks conflict markers, applies safe Oxlint fixes, runs Oxfmt, then checks staged files with warnings denied and stages the fixes. The commit-message hook enforces Conventional Commits (`fix:`, `feat:`, `docs:`, etc.).

## Linting and formatting for coding agents

- After code changes, run `pnpm exec vp lint --fix <changed paths>`, then `pnpm exec vp fmt <changed paths>`. Safe lint fixes run before formatting and import/Tailwind sorting. Keep side-effect import order intact.
- Before finishing, run `pnpm lint:agent` (`vp lint --deny-warnings --format=agent`) and `pnpm format:check`. Fix diagnostics and recheck; do not disable rules merely to make a check pass. Any necessary inline suppression must name its rule and explain why.
- Lint rules live in `vite.config.ts` under `lint`; formatting and import groups live under `fmt`. Generated route trees, build outputs, migrations, OpenAPI JSON, generated schema references, and byte-sensitive PDF CSS fixtures are excluded where appropriate.
- Tailwind class sorting in Oxfmt reads `apps/web/src/index.css` (which imports `packages/ui/src/styles/globals.css` and the homepage `landing.css`), so a utility defined there sorts as a known class. Add a new custom utility to one of those files before relying on it.
- Async test doubles may return a Promise without awaiting; the test override permits this. Playwright fixture callbacks named `use` are not React hooks, so `rules-of-hooks` is disabled only in the fixture adapter. Path references in declaration shims remain supported. CSS is formatted by Oxfmt; Oxlint checks JavaScript/TypeScript rather than CSS declarations.
- Editor setup is checked in under `.vscode/`: install the recommended Oxc extension for lint fixes and formatting on save. This workflow follows the [Oxc coding-agent guide](https://oxc.rs/docs/guide/usage/coding-agents.html). Restart Codex sessions after changing these instructions.

## Build and deployment

```sh
pnpm build
NODE_ENV=production pnpm start
pnpm check:cloudflare
pnpm deploy:cloudflare
```

- Build outputs: `apps/web/dist` (SPA/assets), `apps/web/dist-prerender` (localized marketing HTML), and `apps/server/dist` (`index.mjs` plus server chunks). `pnpm start` runs the built Node server locally; set `NODE_ENV=production` so it uses `PORT` instead of `SERVER_PORT`. Export runtime variables or provide root `.env`; `.env.local` is not loaded by `start`. Health endpoint: `/api/health`.
- Cloudflare is the only deploy target. `pnpm build:cloudflare` builds the web app and bundles the Worker (`tooling/cloudflare/build.mjs`); `pnpm deploy:cloudflare` builds then runs `wrangler deploy`; `pnpm check:cloudflare` builds then `wrangler deploy --dry-run`; `pnpm dev:cloudflare` runs `wrangler dev`. Config: `wrangler.jsonc`. The Worker does not run migrations or the startup schema check: apply migrations before each deploy. Workers needs the Paid plan. Guide: `.agents/docs/self-hosting/cloudflare.mdx`.
- Serverless module-loading failures: inspect `bundledInteropPackages` in `apps/server/tsdown.config.ts` and the `check-cloudflare` CI job. Bundle external CommonJS server dependencies with their dependencies.
- `compose.dev.yml` is local-dev only (PostgreSQL, Redis, SeaweedFS). No production Compose file, Dockerfile, or container image exists.

### Deploy

Push to `main` runs `.github/workflows/deploy-cloudflare.yml` (also `workflow_dispatch`). It installs deps, applies migrations with `pnpm --filter @rezumi/db db:migrate` only when secret `DATABASE_URL` is set (direct, non-pooled connection string), then runs `pnpm deploy:cloudflare`. Concurrent runs queue (`cancel-in-progress: false`). Required repo secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`; optional: `DATABASE_URL`, plus `DB_SSH_HOST`, `DB_SSH_KEY`, `DB_SSH_KNOWN_HOSTS` (and `MONITOR_DATABASE_URL` for `monitor-production.yml`) when the database only listens on localhost. Production PostgreSQL runs on a VPS (database `rezumi`, listening on localhost only); Hyperdrive reaches it through a Cloudflare Tunnel and Workers VPC service as the DML-only role `rezumi_app`, and the deploy job migrates through an SSH tunnel as the forward-only `dbtunnel` user, so `DATABASE_URL` points at `127.0.0.1:15432` with `sslmode=disable`. Runbook: `.agents/docs/database-vps.md`. Runtime secrets and bindings (Hyperdrive, R2, `AUTH_SECRET`, etc.) live in Cloudflare per `wrangler.jsonc` and the Cloudflare guide.

The blog deploys separately through `.github/workflows/deploy-blog.yml`: by hand (`workflow_dispatch`), and on pushes to `main` that touch it once the repository variable `BLOG_AUTO_DEPLOY` is `true`. `pnpm deploy:blog` does the same from a machine signed in with Wrangler. First deploy, custom domain and MCP setup: `.agents/docs/blog.md`.

### CI

- `.github/workflows/ci.yml` is the CI workflow: unit/browser tests (`test` job) and Cloudflare compatibility (`check-cloudflare`) run as separate jobs on PRs, pushes to `main`, and manual dispatch. `autofix.yml` runs write-capable autofix (`pnpm knip --fix` and `pnpm check`) separately because autofix.ci requires its own workflow name. `issue-maintenance.yml` combines issue-form labeling with scheduled needs-info cleanup. GitHub runners are the default; `USE_BLACKSMITH=true` switches runners and paired actions.
- Cloudflare smoke test: `tooling/cloudflare/smoke.mjs`, creates and deletes a disposable local database and never deploys remotely. See `.agents/docs/self-hosting/cloudflare.mdx` → **Local development and smoke tests**.
- Mobile workflows: `mobile-release.yml` (uses `tooling/ci/check-ci.mjs`), `mobile-forme-build.yml`, `mobile-ota-update.yml` (orphaned, see Native mobile app).

## Security and pull requests

- Keep credentials and personal resume data out of source, logs, test artifacts, issues, and PRs. Do not commit local environment files or substitute production secrets for test values.
- Authenticated procedures use `protectedProcedure`; enforce resource ownership in feature logic. Reuse shared auth resolution for API keys, bearer tokens, and cookies rather than adding a separate auth path.
- Keep unsafe OAuth redirect/AI URL flags disabled on public deployments. They relax redirect validation and SSRF protections for trusted self-hosted/test use.
- Keep PRs focused. Describe the problem, resulting behavior, and checks actually run; link the relevant GitHub issue. Conventional Commits are enforced for commit messages; no separate PR-title convention is configured.
- Before submitting, run applicable typechecks/tests and non-mutating lint checks; run the production build for runtime/bundling changes. Match CI's database/browser prerequisites when reproducing its checks. Report skipped checks and failures instead of claiming they passed.
- Never add AI attribution, co-author trailers naming AI tools, or session/chat links to commits or PR descriptions.

## Gotchas

- PDFs render with a patched Forme 0.29.0 (`vendor/formepdf-core`, `packages/forme-native/rust/vendor/forme-pdf`, `patches/@formepdf__shared@0.29.0.patch`). Read `vendor/README.md` before upgrading `@formepdf/*` or `forme-pdf`, or changing the engine.
- Email sending needs SMTP config; without it emails are logged to console. Dev still works — verification links appear in server logs.
- Database connection errors: check `docker compose -f compose.dev.yml ps` and use `localhost` for host-run code.
- S3 errors: check `docker compose -f compose.dev.yml logs seaweedfs seaweedfs_create_bucket`; verify endpoint and bucket, or select local storage.
- Route-tree errors after adding routes: run Vite dev/build to regenerate `apps/web/src/routeTree.gen.ts`; never edit it by hand.
- Most test scripts use `--passWithNoTests`; a successful run with zero tests does not verify the behavior you changed.
