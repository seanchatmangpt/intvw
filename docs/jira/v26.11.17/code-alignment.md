# code-alignment — intvw v26.11.17

Standing: PASS

## Identity
- Path: `/Users/sac/intvw`
- Branch at generation: master
- HEAD: e4f2bf4f9cb9e0993131e657d641ff39b984a0bd
- Tracked files: 193
- Tracked docs markdown: 19

## Build manifests (tracked at the commit above)
- `package.json`
- `Justfile`
- `README.md`

## Top-level layout (tracked file counts)
- `.`: 15
- `.cursor`: 9
- `.lh`: 30
- `docs`: 19
- `docs-mdx`: 13
- `public`: 1
- `src`: 106

## Prior doc waves
- `docs/jira/v26.9.19`
- `docs/jira/v26.11.16`

## Falsifiers
- Any tracked path above absent at HEAD, or a count differing from `git ls-files`.
- HEAD sha not equal to or an ancestor of the live HEAD.

## Acceptance
```bash
python3 ~/zcode-cli/scripts/docs_v261117.py validate /Users/sac/intvw
```
Expected: exit 0 and `PASS`.

## See Also
- `~/zcode-cli/scripts/docs_v261117.py`
