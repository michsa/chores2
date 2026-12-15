# AGENTS.md — working notes for coding agents

Guidance for AI agents (and humans) working in this repo. Assume you will come
back to this codebase with no memory of prior sessions; keep these notes current.

## Runbook-critical rules

### Do NOT kill processes by port — it kills the user's browser
The dev server is a Vite app the user keeps open in Firefox. Finding processes
with `lsof -ti tcp:5173` (or `fuser`, or `kill $(lsof ...)`) matches **every**
socket on that port **including the browser's client connections + HMR
websocket**, so `kill` on those PIDs terminates the user's Firefox.

- If you must kill the dev server, target only the **listening** process:
  `lsof -ti tcp:5173 -sTCP:LISTEN`
- **Prefer not killing it at all.** Vite hot-reloads source edits and
  re-optimizes deps on its own. Reuse a running server; only restart when its
  own config (`vite.config.ts`, pre-bundling) materially changes.

## Project overview

Port of an old React Native app **"Chores"** (personal task manager with
recurring/once/bucket tasks, tags, completions, points & urgency) into a
progressive web app.

- Read-only reference port: the `old/` directory is the source material — do not
  edit it.
- Product/routing spec: `navigation.md`.
- Modernization notes (relaxed TS flags etc.): `tsconfig-relaxations.md`.

## Stack

- **Build:** Vite 8 + React 19 + TypeScript ("~7"), `@vitejs/plugin-react`
- **PWA:** `vite-plugin-pwa` (service worker + manifest generated on build)
- **State:** Redux Toolkit + react-redux, persisted via `redux-persist`
- **Styling:** `@emotion/react` + `@emotion/styled`, theme in `src/theme.ts`
- **Routing:** `react-router-dom` v7 (declarative, in `src/App.tsx`)
- **Icons:** `react-icons` (curated map in `src/components/Icon.tsx`)

### Commands
```bash
npm install          # install
npm run dev          # dev server -> http://localhost:5173 (hot reload)
npm run build        # typecheck (tsc -b) + production build + PWA worker
npm run preview      # serve the production build
npm run lint         # oxlint
```

## Architecture

### Source layout (`src/`)
- `main.tsx` — mounts `<Provider>` + `<PersistGate>` + `<ThemeProvider>`
- `App.tsx` — `<BrowserRouter><Routes>` (all routes are the app's own; the
  backend is pure logic + redux)
- `AppLayout.tsx` — app shell: fixed sidebar/drawer (MainMenu) + **one shared
  page header**; decides the leading button (hamburger / back / none)
- `header.tsx` — route-header types + runtime context + `usePageHeaderTitle` /
  `usePageHeaderAction` hooks
- `useMediaQuery.ts` — reactive `window.matchMedia` hook (wide = `>=760px`)
- `theme.ts`, `styles.ts` — theme + shared input styles
- `hooks.ts` — typed redux hooks + `useForm` / `useFlags`
- `components/` — UI primitives + task/filter components (barrel `index.tsx`)
- `pages/` — route-level views
- `redux/` — store, slices (`tasks`, `completions`, `tags`, `categories`,
  `pins`, `filters`), `selectors.ts`, `thunks.ts`
- `types/` — task/filter types (no `navigation.ts`; router uses inline types)
- `utils/` — pure logic (datetime, interval, frequency, priority, math, filters)
- `devSeed.ts` — dev-only sample data (see below)

### The app header (react-native-navigation-style)
There is one header rendered by `AppLayout`. Header content is **declared on
routes** in `src/App.tsx` via react-router `handle={{ header: { title, actions } }}`
(the `handle()` helper wraps a `RouteHandle`). The shell resolves the current
route's handle with `useMatches()` and styles the title + action buttons once.
Pages only supply the **runtime** bits through `src/header.tsx` hooks:
- `usePageHeaderTitle(string)` — data-driven titles (task/filter names)
- `usePageHeaderAction(id, handler)` — wires a declared action's `onPress`
  (kept in a ref so it always calls the latest closure, e.g. form submit)

The shell decides the **leading** control from route + viewport:
- wide: none (sidebar provides nav)
- narrow + root page (`/tasks/...`, `/about`, `/settings`, `/tags`): hamburger
- narrow + detail page (`/task/...`): back button

For new routes: add `header` to the route `handle`; use the two hooks only for
titles/actions that vary at runtime. No page ever writes header markup or
header styling.

### Conveniences & gotchas (learned, trust these)

- **`old/` RN components use RN-only APIs** (`styled.View/Text`, `onPress`,
  `paddingHorizontal`, `FlatList`, `Switch`, datetime picker). Port them to
  emotion `styled.*` + real HTML + CSS (`paddingLeft/Right`, `onClick`).
  Prefer cleaner/idiomatic web code over "fewer diffs from the original."
- **`react-icons` naming:** add any icon to the typed `IconName` map in
  `src/components/Icon.tsx` — `Icon` only accepts names in that map. Several
  RN icon names were intentionally dropped as unused; verify usage before
  relying on a name.
- **Redux-persist storage:** `src/redux/store.ts` defines its own
  localStorage adapter. Do NOT switch back to `redux-persist/lib/storage` — its
  CommonJS default import interop is broken under Vite's rolldown bundling
  (`storage.getItem is not a function`).
- **Persisted state:** redux-persist stores under localStorage key `"root"`.
  The dev seed only runs if there are no tasks; clear the `root` key / reload
  to reset. `devSeed.ts` is gated on `import.meta.env.DEV`.
- **tsconfig flags relaxed** (`erasableSyntaxOnly`, `verbatimModuleSyntax`,
  `noUnusedLocals`, `noUnusedParameters` are off) to allow the verbatim backend
  port. See `tsconfig-relaxations.md` — the end goal is to re-enable them.
- **Deep-link refreshes need SPA fallback.** On the dev server / `vite preview`
  this works; a static host or the generated service worker may need a rewrite
  to `index.html` before deployment.

## Working style

- If confused or stuck, **stop and ask for clarity** rather than guessing.
- Consult the user on meaningful design decisions (routing, layout, icon lib)
  before large builds; they've generally been right.
- Keep generated docs (`tsconfig-relaxations.md`, this file) accurate when the
  underlying code changes.