# Add, Commit, Push (ACP) - Multi-Step Workflow

## Purpose

This command guides agents through the complete workflow of staging changes, validating code quality, committing, and pushing. Adapted for React/JavaScript projects using pnpm and Jest.

## Workflow Overview

```
Step 1: Pre-Validation → Step 2: Fix Issues → Step 3: Re-Validation → Step 4: Stage → Step 5: Commit → Step 6: Push
```

## Step-by-Step Instructions

### Step 1: Pre-Validation Checkpoint

**Action**: Run pre-commit validation to identify all issues before proceeding.

```bash
pnpm test
pnpm run lint
```

**What this does**:
- Runs all tests (`pnpm test`)
- Lints code (`pnpm run lint`)
- Validates component behavior
- Checks for syntax errors

**Expected Result**: All checks pass (exit code 0)

**CRITICAL**: Pre-commit checks MUST pass before committing. Always run `pnpm test` and `pnpm run lint` before committing.

**Root Cause Prevention**: This step prevents test failures and linting errors from being committed.

**If this step fails**: Proceed to Step 2 (Fix Issues)

**If this step succeeds**: Skip Step 2, proceed to Step 4 (Stage Changes)

---

### Step 2: Fix Issues (Only if Step 1 Failed)

**Action**: Systematically fix all issues found in Step 1.

#### 2.1: Fix Test Failures

**Check**: Look for `FAIL` or `✕` patterns in output

**Action**: 
```bash
pnpm test
```

**Fix**:
- Read test failure messages carefully
- Fix test code or implementation
- Re-run `pnpm test` until it passes

**Validation**: `pnpm test` exits with code 0

**Reference**: See [verify-tests.md](./verify-tests.md) for detailed test failure handling

#### 2.2: Fix Linting Errors

**Check**: Look for ESLint warnings/errors

**Action**:
```bash
pnpm run lint
```

**Fix**:
- Read ESLint suggestions
- Apply fixes automatically: `pnpm run lint -- --fix`
- Fix remaining issues manually
- Re-run `pnpm run lint` until it passes

**Validation**: `pnpm run lint` exits with code 0

#### 2.3: Fix Compilation Errors

**Check**: Look for syntax errors or import issues

**Action**:
```bash
pnpm run build
```

**Fix**:
- Read error messages carefully
- Fix syntax errors in source files
- Fix import statements
- Re-run `pnpm run build` until it passes

**Validation**: `pnpm run build` completes without errors

---

### Step 3: Re-Validation Checkpoint

**Action**: Re-run pre-commit validation to ensure all issues are fixed.

```bash
pnpm test
pnpm run lint
```

**Expected Result**: All checks pass (exit code 0)

**If this step fails**: Return to Step 2, identify remaining issues, fix them

**If this step succeeds**: Proceed to Step 4

**CRITICAL**: Do not proceed to Step 4 until Step 3 passes completely.

---

### Step 4: Stage Changes

**Action**: Stage all changes for commit.

```bash
git add -A
```

**Verify**: Check what will be committed
```bash
git status
```

**Expected Result**: All intended changes are staged

**If unexpected files are staged**: Review and unstage if needed (`git reset <file>`)

---

### Step 5: Generate Commit Message

**Action**: Generate commit message based on changes.

**Pattern**: Analyze staged changes and generate appropriate message:

**Documentation changes** (`README.md`, `docs/**/*.md`):
```
docs: update documentation
```

**Component changes** (`src/seancn/components/**/*.jsx`):
- New components: `feat: add ComponentName component`
- Bug fixes: `fix: fix ComponentName issue`
- Refactoring: `refactor: refactor ComponentName`

**Example changes** (`src/seancn/examples/**/*.jsx`):
```
feat: add example component
```

**Hooks changes** (`src/seancn/hooks/**/*.js`):
```
feat: add useHookName hook
```

**Test changes** (`**/*.test.jsx`):
```
test: add tests for ComponentName
```

**Configuration** (`package.json`, `.cursor/**`):
```
chore: update configuration
```

**Multiple types**: Use most significant change type, or combine:
```
feat: add new component and update docs
```

**Default**: If unclear, use descriptive message:
```
chore: update project files
```

**Format**: Use conventional commit format: `<type>: <description>`

---

### Step 6: Commit Changes

**Action**: Commit staged changes with generated message.

```bash
git commit -m "<generated-message>"
```

**Expected Result**: Commit succeeds

**If commit fails**: 
- Check for uncommitted changes: `git status`
- Verify message format
- Retry commit

---

### Step 7: Push to Remote

**Action**: Push committed changes to remote repository.

```bash
git push
```

**Expected Result**: Push succeeds

**If push fails**:
- Check remote connection: `git remote -v`
- Check branch tracking: `git branch -vv`
- Resolve conflicts if any
- Retry push

---

## Complete Workflow Example

```bash
# Step 1: Pre-Validation
pnpm test
pnpm run lint
# Output: Some tests failed

# Step 2: Fix Issues
pnpm test
# Identify failing tests
# Fix test code
pnpm test
# All tests pass

# Step 3: Re-Validation
pnpm test
pnpm run lint
# All checks pass ✅

# Step 4: Stage
git add -A
git status  # Verify

# Step 5: Generate Message
# Analyze: Changed src/seancn/components/Button.jsx
# Message: "feat: update Button component"

# Step 6: Commit
git commit -m "feat: update Button component"

# Step 7: Push
git push
```

## Error Handling

### If Pre-Validation Fails Multiple Times

**After 3 attempts**: 
- Document remaining issues in todo list
- Commit with `WIP:` prefix if critical
- Create issue for remaining problems
- Do not commit broken code to main branch

### If Tests Are Flaky

**Action**:
- Add flaky test to todo list
- Document in commit message: `test: fix flaky test (WIP)`
- Create follow-up task to investigate

### If Git Push Fails

**Common Causes**:
- Remote branch diverged
- No upstream branch set
- Authentication issues

**Fix**:
```bash
# Check remote
git remote -v

# Set upstream if needed
git push --set-upstream origin <branch>

# Pull and merge if diverged
git pull --rebase
git push
```

## Best Practices

1. **Always run Step 1 first** - Never skip validation
2. **Fix issues immediately** - Don't accumulate technical debt
3. **Verify after fixes** - Always run Step 3 before committing
4. **Meaningful commit messages** - Use conventional commit format
5. **Small, focused commits** - One logical change per commit
6. **Never skip validation** - Broken code breaks the build

## Documentation References

- **[Verify Tests Command](./verify-tests.md)** - Detailed test failure handling
- **[Project Standards](../../SEANCN-PRD.md)** - Code quality standards

## Quick Reference

```bash
# Full workflow (run sequentially)
pnpm test                    # Step 1: Validate tests
pnpm run lint                # Step 1: Validate linting
# Fix issues if needed      # Step 2: Fix
pnpm test                    # Step 3: Re-validate tests
pnpm run lint                # Step 3: Re-validate linting
git add -A                  # Step 4: Stage
git commit -m "<message>"   # Step 5-6: Commit
git push                    # Step 7: Push
```

