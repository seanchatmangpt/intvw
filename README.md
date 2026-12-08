# intvw

`intvw` is a React 18 + Vite 7 interview-prep workspace built around **seancn**, a small
shadcn-style component kit with its own Tailwind-clone utility layer (`src/seanwind.css`).
The kit ships atoms (Button, Input, Select, Checkbox, Radio, Label, Table, and
layout shells such as AppShell, Header, MainContent, PageSection), seven hooks, and a set of
composed examples for forms, search, tables, layout and control patterns. It is not a
published package: `package.json` is `"private": true` (and still carries the Vite default
name `untitled1`), so you consume the components directly from source.

## What is in the tree

- `src/seancn/components/` - the atoms, re-exported from `src/seancn/components/index.js`.
- `src/seancn/hooks/` - `useControlled`, `useDebounce`, `useFetch`, `useInterval`, `useList`,
  `useTabs`, `useThrottle` (plain `.js`, each with a sibling `.test.js`).
- `src/seancn/examples/` - composed examples under `control/`, `form/`, `layout/`, `search/`
  and `table/`, each with a `full/` variant and a `.test.jsx`.
- `src/seancn/index.js` - the single entry that re-exports components (not the hooks).
- `src/seanwind.css` - the utility-class layer the components style with.
- `SEANCN-PRD.md` - the original spec for the kit and its utility classes.
- `docs/` - interview-prep guides (usage, rubrics, business cases, tips); see `docs/README.md`.
- `docs-mdx/` - MDX documentation pages compiled by `@mdx-js/rollup` in `vite.config.js`.
- `.cursor/commands/` and `.cursorrules` - agent-facing workflow commands and coding standards.
- `.lh/` - VS Code local-history JSON snapshots that are tracked; not source.

## Getting started

Requires Node and npm or pnpm. Both `package-lock.json` and `pnpm-lock.yaml` are tracked;
`.cursorrules` references pnpm, while the `Justfile` recipes shell out to npm. Install the
dependencies with your package manager, then run the `dev` script from `package.json`
(`vite --open`) to start the Vite dev server with the app opened in a browser.

## Scripts (package.json scripts and Justfile recipes at HEAD)

| Task             | package.json script | Runs           | Justfile recipe |
|------------------|---------------------|----------------|-----------------|
| Dev server       | `dev`               | `vite --open`  | `dev`           |
| Production build | `build`             | `vite build`   | `build`         |
| Lint             | `lint`              | `eslint .`     | `polish`        |
| Tests (Jest)     | `test`              | `jest`         | `test`          |
| Watch mode       | `test:watch`        | `jest --watch` | `test-watch`    |
| Coverage         | `test:coverage`     | `jest --coverage` | `test-full`  |
| Lint + coverage  | -                   | -              | `ci`            |

Tests run under Jest 29 with `jest-environment-jsdom` and React Testing Library
(`jest.config.cjs`, `babel.config.cjs`). Coverage is collected from `src/**/*.{js,jsx}`
excluding test files.

## Using the kit

```jsx
import { Button, Input, HorizontalContainer } from "./seancn/index.js";
import { useControlled } from "./seancn/hooks/useControlled.js";

function Search() {
  const search = useControlled("");
  return (
    <HorizontalContainer>
      <Input value={search.value} onChange={search.onChange} placeholder="Search..." />
      <Button onClick={() => console.log(search.value)}>Search</Button>
    </HorizontalContainer>
  );
}
```

Components and hooks are plain JavaScript with JSDoc types; `src/Basics.jsx` is a scratch
page that exercises several of them, and `src/App.jsx` is the root component mounted by `src/main.jsx`.

## Documentation

- `docs/usage/quick-start.md`, `component-guide.md`, `hooks-guide.md`, `patterns-guide.md`
- `docs/rubrics/` - frontend, component-design and code-quality rubrics
- `docs/cases/` - five business cases (e-commerce dashboard, data-table filters, form builder,
  real-time search, admin panel)
- `docs/tips/` - interview strategy, common pitfalls, time management
- `docs-mdx/` - the same material as MDX pages (`index.mdx`, `getting-started.mdx`,
  `components/atoms/*.mdx`, `examples/*/index.mdx`)
- `docs/jira/` - dated migration and code-alignment snapshots (`v26.9.19`, `v26.11.16`,
  `v26.11.17`)

## Repository status

| Field | Value |
|-------|-------|
| As-of commit | `4206709` |
| Branch | `master` (remote `https://github.com/seanchatmangpt/intvw.git`) |
| Primary language | JSX, 3702 lines; command: `git ls-files 'src/*.jsx'` piped to `xargs wc -l` (JS is 997 lines by the same command) |
| Active source lines | 4699 (js + jsx under `src/`); command: `git ls-files 'src/*.js' 'src/*.jsx'` piped to `xargs wc -l`; 2138 of those lines are in 47 test files |
| Last commit | 2026-12-05, `chore: preserve in-flight work (sweep 2026-12-05)` |
| Status | active |
| Evidence | `git log -1 --format=%cI` gives 2026-12-05, three days before this README was drafted; 4 commits in total, and the two most recent are preserve snapshots rather than feature work |
