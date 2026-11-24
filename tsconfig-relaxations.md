# tsconfig relaxations

When the backend (`src/types`, `src/utils`, `src/theme.ts`, `src/hooks.ts`, `src/redux`) was
ported from the old React Native app, four compiler flags in `tsconfig.app.json` were relaxed
so the code could be brought over verbatim. The ported code was written against an older
TypeScript/React Native preset that doesn't follow these rules.

This document lists each relaxed flag, why it was relaxed, and what code changes would be
required to re-enable it. The goal is to eventually restore all of these to their strict
values as the code is modernized.

## Relaxed flags

### 1. `erasableSyntaxOnly` (was `true`, now `false`)

> Location: `tsconfig.app.json`, "Linting" section.

Blocks TypeScript-only syntax that leaves no trace after compilation — enums, namespaces,
parameter properties, and `import x = require(...)`.

**What blocks re-enabling:**

- `src/types/index.ts` declares `export enum Frequency { DAY, WEEK, MONTH, YEAR }`. Enums are
  forbidden under this flag.

**To re-enable:** convert the enum to an erasable form, e.g. a const object + type:

```ts
export const Frequency = { DAY: 0, WEEK: 1, MONTH: 2, YEAR: 3 } as const
export type Frequency = (typeof Frequency)[keyof typeof Frequency]
```

Then sweep `src/utils/*` and anything else that references `Frequency` for compatibility
(numeric enum usage should be unaffected by the mapping above).

### 2. `verbatimModuleSyntax` (was `true`, now `false`)

> Location: `tsconfig.app.json`, "Bundler mode" section (also duplicated at
> "Linting" — see note below).

Requires type-only imports to be marked with `type` (`import type { X }`), keeps imports
verbatim in emitted output, and disallows relying on import elision in the bundler.

**What blocks re-enabling:**

- Type-only imports written without the `type` keyword throughout the ported code, e.g. in
  `src/types/task.ts` (`import { DateTime, Interval, TagID, Tag, CompletionID, Completion } from '.'`),
  `src/types/filter.ts`, `src/utils/*`, and `src/redux/*`.
- Some modules mix value and type imports from the same source, which must be split into
  separate value/type import statements.

**To re-enable:** annotate every type-only import with `type` (or use inline type specifiers),
and split mixed imports. e.g.:

```ts
import type { DateTime, Interval, TagID, Tag, CompletionID, Completion } from '.'
```

**Note:** the key was temporarily set to `false` twice while relaxing (in both the Bundler
mode and Linting sections). The duplicate has been removed; it should only appear once, in
"Bundler mode".

### 3. `noUnusedLocals` (was `true`, now `false`)

> Location: `tsconfig.app.json`, "Linting" section.

Errors on locally declared variables that are never read.

**What blocks re-enabling:**

- Unused imports in the ported code, e.g. `import { curry } from 'lodash'` in
  `src/utils/interval.ts`.

**To re-enable:** remove or `void` unused locals and imports. Lean on `tsc`'s error output to
enumerate them.

### 4. `noUnusedParameters` (was `true`, now `false`)

> Location: `tsconfig.app.json`, "Linting" section.

Errors on function parameters that are never used (unless prefixed with `_`).

**To re-enable:** rename unused parameters to start with `_`, or delete them where callers
allow. Run `tsc` to enumerate.

## Flags that were NOT relaxed

- `noFallthroughCasesInSwitch` — left at `true` (ported code satisfies it).

## Un-relaxing process

1. Re-enable the four flags above in `tsconfig.app.json`.
2. Run `npm run build` and fix the reported errors category by category:
   - `erasableSyntaxOnly` errors are the enum conversion in `src/types/index.ts`.
   - `verbatimModuleSyntax` errors are the `import type` pass.
   - `noUnusedLocals` / `noUnusedParameters` errors are the dead-code sweep.
3. Remove this document (or archive it).

## Related porting adjustments (not tsconfig-related)

These two edits were required to compile against current library versions, unrelated to the
flags above, but useful to know about:

- `src/redux/slices/filters.ts` — `EntityState<Filter>` → `EntityState<Filter, string>`
  (modern `@reduxjs/toolkit` generic signature requires the `Id` type argument).
- `src/utils/filters.ts` — removed `?? 0` from `task.settings.points - task.runningPoints`
  because the expression can never be nullish (TS2869).

Also note: `src/redux/store.ts` was changed to persist to localStorage instead of
`@react-native-async-storage/async-storage`. The storage adapter is defined inline in
`store.ts` (promises around `localStorage`), rather than using `redux-persist/lib/storage`,
because that CJS module's default-import interop breaks under Vite's rolldown bundling.
`src/types/index.ts` no longer re-exports `./navigation` (the react-navigation types were
deferred until the router is built).
