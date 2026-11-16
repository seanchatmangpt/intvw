# intvw: commit or clean uncommitted changes

- Standing: OPEN
- Created: 2026-09-19 (v26.9.19 gh survey wave)
- Source: working tree dirty at survey time
- Evidence: `git status --porcelain` → 39 path(s) (tracked-modified: 33, untracked: 6); sample:  M .lh/src/seancn/hooks/useControlled.js.json; M .lh/src/seancn/index.js.json; M package.json;?? .lh/src/App.jsx.json;?? .lh/src/seancn/hooks/useFetch.test.js.json;

## Work to complete
- Review the 33 tracked-modified path(s); commit them as atomic pieces on a purpose branch, or revert what is transient.
- For the 6 untracked path(s): add intentional files to git and commit; gitignore or delete build artifacts/temp files.
- Note: this survey's ticket files under docs/jira/v26.9.19/ are intentionally uncommitted; include or exclude them deliberately in the commit plan.

## Acceptance
- `git status --porcelain` is clean (except items deliberately deferred and recorded here).

## History
- 2026-09-19 | OPEN | survey found dirty tree | 39 paths (T33/U6) | commit/clean pending
