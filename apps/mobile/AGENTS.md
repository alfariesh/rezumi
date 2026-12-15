# Rezumi mobile app: agent notes

Expo SDK 58 / React Native 0.88 app for iOS and Android (Expo Router, TanStack Query, oRPC, Lingui, HeroUI Native +
Uniwind, the native Forme PDF engine from `packages/forme-native`). The app is being rebuilt: read
`.agents/docs/plans/mobile/README.md` (rules for every session), `00-keputusan.md` (decisions), `01-desain.md` (design)
and `02-teknis.md` (architecture, tests, two-platform checklist) before changing it. Visual rules: `DESIGN.md` (the
design system in `src/ui`; gallery at `app.rezumi://dev/ui` in development builds).

## Owner's Mac: one heavy job at a time

**Android builds and the Android emulator are paused on the owner's Mac** (owner, 2026-11-21: running an iOS build,
a Gradle build and the emulator together froze the Mac, load average ±180, with ±10 GB disk free). Until the owner
lifts this:

- Do not boot an Android emulator or run `expo run:android` / Gradle locally. Android checks wait (plan README rule 4
  is suspended for Android; record "Android: not checked, paused by owner" in the phase report).
- Run **one** native build at a time, with nothing else heavy beside it (no second build, no emulator, no Forme Rust
  build). Prefix it with `nice -n 10`.
- Check `df -h /` first: stop and tell the owner when less than ±15 GB is free. Clear only rebuildable caches you
  created (`~/Library/Developer/Xcode/DerivedData/Rezumi-*`, `packages/forme-native/rust/target`), never the owner's
  simulators, AVDs or other projects.
- Shut the simulator down when the session's checks are done.

## Commands

Run from the repository root unless stated otherwise:

```sh
pnpm --filter mobile typecheck
pnpm --filter mobile test         # node:test checks in scripts/ + Jest component tests (src/**/*.test.ts(x))
pnpm --filter mobile test:ci      # the same with jest --ci; CI's unit job runs it
pnpm --filter mobile lingui:extract
```

## Run it locally

Prerequisites: Xcode with an iOS simulator runtime, CocoaPods, Docker (Postgres), and for a Forme rebuild Rust via
`rustup` (`/opt/homebrew/opt/rustup/bin` is not on `PATH` by default), `cbindgen 0.29.4` and `cargo-ndk 4.1.2`
(`cargo install … --locked`). An iOS build takes ±4 GB of DerivedData.

1. **Server.** `docker compose -f compose.dev.yml up -d postgres redis`, then a dev server that accepts the app's
   development OAuth redirect (`app.rezumi:/auth/native-callback`):

   ```sh
   docker exec rezumi-postgres-1 psql -U postgres -c "create database rezumi_mobile_dev"   # once
   PORT=3400 SERVER_PORT=3401 APP_URL=http://localhost:3400 \
     DATABASE_URL=postgresql://postgres:postgres@localhost:5432/rezumi_mobile_dev \
     STORAGE_BACKEND=local LOCAL_STORAGE_PATH="$PWD/data/mobile-dev" \
     FLAG_ALLOW_UNSAFE_OAUTH_REDIRECT_URI=true FLAG_DISABLE_API_RATE_LIMIT=true \
     pnpm exec dotenvx run -f .env.local -- turbo run dev --filter=web --filter=server
   ```

   (`.claude/launch.json` → `rezumi-mobile`). Use this own database: the shared local `postgres` database holds JWKS
   keys encrypted with another session's `AUTH_SECRET`, and `/oauth2/token` then fails with "Failed to decrypt private
   key". Never set the OAuth flag on a public deployment.

2. **Forme native binaries.** `node packages/forme-native/scripts/fetch-prebuilt.mjs --platform ios` installs the
   binaries pinned in `packages/forme-native/scripts/prebuilt.json` when the pin matches the Rust sources. When it says
   no pin matches, build locally (alone, see above):
   `PATH="/opt/homebrew/opt/rustup/bin:$HOME/.cargo/bin:$PATH" bash packages/forme-native/rust/build.sh` (±2 min).
   After changing anything under `packages/forme-native/rust`, run **Mobile Forme build**
   (`.github/workflows/mobile-forme-build.yml`, `publish=true`; GitHub runners unless `USE_BLACKSMITH=true`) and commit
   the `prebuilt.json` it publishes; never edit hashes by hand.

3. **iOS.** Boot a simulator, then from `apps/mobile`:

   ```sh
   LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 nice -n 10 pnpm exec expo run:ios --device <simulator UDID> --no-bundler
   ```

4. **Android (paused on the owner's Mac).** For reference once allowed again: `JAVA_HOME` = Android Studio's JBR
   (`/Applications/Android Studio.app/Contents/jbr/Contents/Home`), `ANDROID_HOME=$HOME/Library/Android/sdk`, then
   `pnpm exec expo run:android --device emulator-5554 --no-bundler` and `adb reverse tcp:3400 tcp:3400` so the emulator
   reaches the dev server as `localhost` (with `10.0.2.2` OAuth fails: the server's issuer is `localhost`). Development
   builds accept `http://` only for `localhost`, `127.0.0.1` and `10.0.2.2` (`src/auth/oauth.ts`).

5. **Metro.** `pnpm exec expo start` from `apps/mobile` (port 8081); in the dev client tap **Enter URL manually** if it
   does not find Metro. Sign in (Phase 04, native): on Welcome tap the **Server** row (development builds only) →
   `http://localhost:3400`, then **Continue with email** or **Create account**; no browser. A new account works at
   once (the verification link is printed in the server log). Apple and Google show only for `https://rezumi.app`
   (their ID tokens are not bound to a server). Use a lowercase hex password (`openssl rand -hex 16`) kept in a
   scratch file and in `~/.argent/secrets.env`; never in the repository, logs or chat. Typing it on Create account
   brings up iOS's **Use Strong Password?** sheet, which swallows keystrokes: close it (×), clear the field, then type
   slowly (Argent `keyboard` `delayMs` ±120) and submit in the same `run-sequence`. The reset email's link is
   `…/api/auth/reset-password/<token>`; on a simulator open the app at
   `app.rezumi://auth/reset-password?token=<token>`.

   The browser sign-in (**More ways to sign in**) still works as before; for it:
   Typing into Safari's sign-in sheet on the simulator is unreliable: iOS turns shift on after a paste (the first typed
   letter becomes a capital) and Safari autofill can duplicate text. What works: paste the email with Argent `paste`,
   move to the password field with the keyboard's **Next**, put the password on the simulator clipboard from the file
   (`… | xcrun simctl pbcopy <udid>`, check with `xcrun simctl pbpaste <udid> | wc -c`), tap the field twice and choose
   **Paste**, then clear both clipboards (`printf '' | pbcopy`). Choose "Never for This Website" on the save-password
   prompt.

## Code rules (summary; full list in `02-teknis.md` 2)

- Route files in `app/` stay thin; screens, components and hooks live in `src/features/<area>`. The core engine
  (`src/api`, `src/auth`, `src/draft`, `src/linking`, `src/i18n`, `src/preview`) is kept: change it carefully and with
  tests.
- No business rules in the app: shared logic goes to workspace packages (`02-teknis.md` 5). Never copy from `apps/web`.
- Styling through `@/ui` components and `className` tokens (HeroUI Native + Uniwind, `DESIGN.md`). The old
  `ui-legacy` layer was deleted in Phase 15; `src/design-guard.test.ts` fails any screen, route or shell file that
  holds a hex color, a `style={{…}}` literal or a `ui-legacy` import, with no exception list.
  `Platform.OS` only in `src/ui` and `src/shell` (and permission prompts).
- Data through `useQuery` with oRPC query options. The `QueryClient` (`src/api/query-client.ts`) refetches on
  foreground (`focusManager` ↔ `AppState`), pauses offline (`onlineManager` ↔ `expo-network`), retries network and 5xx
  failures twice and never retries 4xx, account switches or mutations.
- User-facing strings through Lingui macros; translate `id-ID` too.
- New native modules only with a reason recorded in `02-teknis.md` 3.4: each one changes the fingerprint and needs a
  rebuild.

## Tests

- **Jest + React Native Testing Library** (`jest.config.js`, preset `jest-expo`, `jest.setup.js`): component and hook
  tests next to the source as `*.test.ts(x)`. `@/` maps to `src/`; `.mjs` dependencies (oRPC) go through `babel-jest`.
  RNTL 14's `render`/`fireEvent` are async: `await` them. Render design-system components with `renderUi` from
  `src/ui/test-utils.tsx` (HeroUI provider, safe area, animations off). `jest.setup.js` mocks Reanimated (with
  `modify`), worklets, gesture handler and keyboard controller; a new native package that crashes on import under Jest
  gets its published mock there, or joins `transformIgnorePatterns` when it ships untranspiled ESM.
- **`scripts/*.test.mjs`** (`node:test` with hand-made React Native fixtures): legacy; kept only until their logic moves
  to packages (Vitest there), then deleted.
- **Maestro** flows in `e2e/` (see `e2e/README.md`); installed with `brew install mobile-dev-inc/tap/maestro`, run with
  `JAVA_HOME` set to Android Studio's JBR. Supply credentials through `-e`, never in YAML.
- **Screens by eye:** Argent (`mcp__argent__*`) on an iPhone simulator (Android paused, see above), light/dark, English
  and Indonesian; screenshots for each phase go to `.agents/docs/plans/mobile/laporan/phase-NN/`.

## Gotchas found

- Hermes on iOS has no `Intl.NumberFormat.prototype.formatToParts`: read separators from `format()` output
  (`features/career/amount.ts`).
- Hermes has no `Intl.RelativeTimeFormat`, and `Intl.NumberFormat` with `style: "unit"` prints nonsense ("2,700s" for
  45 minutes). Write relative days and durations as Lingui strings or plurals.
- `tokens.motion` easings are Reanimated worklets; React Navigation animates with React Native's `Animated`, which
  crashes on them ("Object is not a function"). Use `Easing` from `react-native` in navigator `transitionSpec`s.
- The development client's floating **Tools** button sits on the avatar in the top bar. Turn it off in the dev menu
  (Tools button switch) before tapping the account menu or taking screenshots.
- Local test data for Home (fictional notifications, roles, a schedule, an interview) is inserted with SQL into
  `rezumi_mobile_dev` (ids prefixed `p03-`); the `rezumi-mobile` launch config runs with `PORTFOLIO_MODE=on` so the
  Portfolio tab shows.
- Screen tests render with `renderScreen` from `src/test/render-screen.tsx` (providers, Lingui, a fresh QueryClient)
  and mock the feature's query hooks; `jest.setup.js` stubs TrueSheet for every suite.

- The first `app.rezumi://…` link sent to a running simulator sometimes does not navigate; send it again.

- CocoaPods 1.17 on Ruby 4 crashes with `Unicode Normalization not appropriate for ASCII-8BIT` unless the shell locale
  is UTF-8: export `LANG`/`LC_ALL=en_US.UTF-8` before `expo run:ios`.
- `malformed or corrupted precompiled file … could not find file …/node_modules/.pnpm/expo@…` after a dependency
  change: the pnpm path of a package changed under Xcode's module cache. Delete
  `~/Library/Developer/Xcode/DerivedData/Rezumi-*` and build again.
- `react-native-skia` (unscoped, v3) is the package HeroUI Native Pro loads for charts, not `@shopify/react-native-skia`.
- cargo-ndk also copied the vendored forme-pdf cdylib (`libforme.so`) into `jniLibs`; `build.sh` now clears the folder
  and keeps only `libforme_native.so` (16 KB aligned).
- OTA (EAS Update) and EAS Observe are off: `app.config.ts` has `updates.enabled: false` and no Expo `owner` or project
  id until the owner creates an Expo account (plan Phase 16). Crash traces go to the device log through
  `src/shell/error-boundary.tsx`.
- The Apple team is the owner's `ZAVWN3Z2YX`; simulator builds need no signing. Store identities still to re-check are
  listed in `.agents/docs/mobile-release-handoff.md`.
- The app caches its OAuth `client_id` per server in SecureStore. Native sign-in re-registers by itself when the
  server no longer knows it (`INVALID_CLIENT` from `/native-app/consent`). The browser sign-in still cannot: there,
  "client not found" needs the `client.<hex of origin>` SecureStore key deleted through the debugger.
- Sign-in failures in development builds log the cause (`console.warn("Auth step … failed", …)` in
  `src/features/auth/use-auth-action.ts`, codes only); the screen shows the sentence from `errors.ts`.
- Screen tests that mock a module with `jest.mock(path, () => mockObject)` get `undefined` when the factory runs
  before the test file's constants: delegate (`(...args) => mockObject.fn(...args)`), as `auth-screens.test.tsx` does.
- Offline: mutations fail at once (`networkMode: "always"` in `src/api/query-client.ts`), queries pause. Wrap a skeleton
  in `UnlessOffline` (`src/shell/unless-offline.tsx`), and show an error instead of content only for
  `isError && !data`: a failed refresh keeps the data it had.
- Every request has a time limit and fails as `ConnectionError`, already worded (`src/api/connection.ts`). A new RPC
  the server takes long over (AI, files, reading a site) joins `LONG_OPERATIONS` there; a new AI RPC joins the consent
  gate (`src/api/ai-consent.ts`) and `creditActionOf`.
- A control inside a pressable `ListRow` can't be reached with VoiceOver: pass it as `accessory`, and say what
  `trailing` shows with `trailingLabel`.
- `heroui-native-pro` charts load `react-native-skia`, which does not load under Jest: mock the chart subpath in the
  test (`jest.mock("heroui-native-pro/bar-chart", …)`, see `src/ui/column-chart.test.tsx`).
- Online state for screens: `useOnline`/`isOnline` from `@/api/online` (the query client's `onlineManager`). The user's
  clock (profile time zone, else the device's): `useUserTime` from `@/features/applications/date`.
- The Applications detail is a sheet driven by `?open=<id>` on List/Board/Calendar (`useOpenApplication` in
  `features/applications/frame.tsx`); Back from the workspace returns to the list with the sheet still open.
