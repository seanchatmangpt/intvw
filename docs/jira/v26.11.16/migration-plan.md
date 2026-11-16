# intvw migration plan v26.11.16

Standing: UNVERIFIED

## Identity
- Path: /Users/sac/intvw
- Remote: https://github.com/seanchatmangpt/intvw.git
- Branch: master@723a650 (tracks origin/master)
- Last commit: 2025-11-13 | commits: 2 | size: 3 MB
- Languages/build: React + Vite (package.json, pnpm-lock.yaml, package-lock.json, vite.config.js,
  jest.config.cjs), Justfile; docs-mdx/, SEANCN-PRD.md
- Nested repos: none

## Observed state
- Dirty (33): package.json, pnpm-lock.yaml, src/App.jsx, src/Basics.jsx (staged+modified),
  ~25 files under src/seancn/components/*.jsx and src/seancn/hooks/, .lh/ local-history json
- Untracked (8): census count (not individually listed; src/ additions)
- ahead 0 / behind 0; stash 0; no unpushed branches
- node_modules absent; .lh/ (VS Code local history), .cursor/, .idea/ present

## What it is
"seancn" — a React/Vite component framework (app-shell, button, input, etc.) with hooks and
example patterns, plus an interview-prep PRD. README is the stock Vite template.

## Classification
DORMANT — census value stands; 2 commits, last touched a year ago, but with a large uncommitted
component pass.

## Migration risk
MEDIUM — 33 modified component/hook files and 8 untracked files are only on disk; the two
pushed commits do not contain them.

## Recommended action
COMMIT-PUSH
1. `cd /Users/sac/intvw && git add src package.json pnpm-lock.yaml && \
   git commit -m "wip: seancn component pass"`
2. Add `.lh/` to .gitignore (editor local history) rather than committing it.
3. `git push origin master`
4. DECISION: keep both package-lock.json and pnpm-lock.yaml? Pick one package manager.
5. On new machine: `git clone https://github.com/seanchatmangpt/intvw.git`.

## First commands on the new machine
- `pnpm install && pnpm test` (stated, not run)

## See Also
- ../v26.9.19/
- /Users/sac/docs/jira/v26.11.16/README.md
