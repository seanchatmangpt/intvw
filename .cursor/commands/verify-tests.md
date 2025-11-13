# Verify Tests Before Completion - Multi-Step Workflow

## Purpose

This command guides agents through the complete workflow of running tests, identifying failures, fixing issues, and ensuring all tests pass before marking work as complete. Adapted for React/JavaScript projects using Jest and React Testing Library.

## Workflow Overview

```
Step 1: Run Tests → Step 2: Analyze Results → Step 3: Fix Failures → Step 4: Re-Run Tests → Step 5: Verify Completion
```

## Step-by-Step Instructions

### Step 1: Run Test Suite

**Action**: Run all tests to identify any failures.

```bash
pnpm test
```

**What this does**:
- Runs all Jest tests
- Runs React Testing Library component tests
- Checks test coverage (if configured)
- Validates component behavior

**Expected Result**: All tests pass (exit code 0)

**If this step fails**: Proceed to Step 2 (Analyze Results)

**If this step succeeds**: Skip to Step 5 (Verify Completion)

**CRITICAL**: Always use `pnpm test` with timeout wrapper. See project standards.

---

### Step 2: Analyze Test Results

**Action**: Parse test output to identify all failures and categorize them.

#### 2.1: Extract Failure Information

**Look for these patterns in output**:

**Compilation Errors**:
```
SyntaxError: Unexpected token
```

**Test Failures**:
```
FAIL  src/components/Button.test.jsx
  ✕ renders correctly
```

**Assertion Failures**:
```
Expected: "expected value"
Received: "actual value"
```

**React Testing Library Errors**:
```
Unable to find role="button"
```

#### 2.2: Categorize Failures

**Create failure list**:

```markdown
## Test Failures

### Compilation Errors
- [ ] `src/components/Button.jsx:15` - SyntaxError: Unexpected token

### Test Failures
- [ ] `Button.test.jsx` - renders correctly - Expected button text
- [ ] `Input.test.jsx` - handles onChange - Assertion failed

### React Testing Library Errors
- [ ] `Table.test.jsx` - Unable to find role="table"
```

#### 2.3: Prioritize Fixes

**Priority Order**:
1. **Compilation errors** - Must fix first (blocks everything)
2. **Test failures** - Fix by test importance (critical path first)
3. **React Testing Library errors** - Fix immediately (accessibility issues)
4. **Coverage gaps** - Fix or document

---

### Step 3: Fix Test Failures

**Action**: Systematically fix each failure category.

#### 3.1: Fix Compilation Errors

**For each compilation error**:

**Step 3.1.1**: Read error message carefully
- Understand what the error is complaining about
- Identify the root cause

**Step 3.1.2**: Fix the error
- Update code to resolve syntax issue
- Fix import statements if needed
- Ensure JSX is properly formatted

**Step 3.1.3**: Verify fix
```bash
pnpm run lint
```

**Step 3.1.4**: Repeat until all compilation errors fixed

**Common Fixes**:
- Missing imports: Add `import` statements
- JSX syntax errors: Fix JSX formatting
- Missing dependencies: Install packages
- Type errors: Fix JSDoc types

#### 3.2: Fix Test Failures

**For each test failure**:

**Step 3.2.1**: Read test failure message
- Understand what the test expected vs. what it got
- Identify the root cause

**Step 3.2.2**: Determine if test or implementation is wrong
- Review test logic
- Review implementation logic
- Check if test needs updating or implementation needs fixing

**Step 3.2.3**: Fix the issue
- Update test if test is wrong
- Update implementation if implementation is wrong
- Ensure test follows React Testing Library best practices

**Step 3.2.4**: Verify fix
```bash
pnpm test -- --testNamePattern="ComponentName"
```

**Step 3.2.5**: Repeat for each failing test

**Common Fixes**:
- Wrong expected values: Update assertions
- Missing setup: Add Arrange phase
- Async issues: Use `waitFor` or `findBy`
- Query issues: Use proper queries (getByRole, getByLabelText)

#### 3.3: Fix React Testing Library Errors

**For each RTL error**:

**Step 3.3.1**: Identify query issue
- Read error message
- Find what element is missing

**Step 3.3.2**: Fix query or component
- Use proper queries (role > label > text)
- Add missing accessibility attributes
- Fix component structure

**Step 3.3.3**: Verify fix
```bash
pnpm test -- --testNamePattern="ComponentName"
```

**Common Fixes**:
- Missing role: Add `role` attribute
- Missing label: Add `aria-label` or associate label
- Wrong query: Use `getByRole` instead of `getByTestId`

---

### Step 4: Re-Run Tests

**Action**: Run tests again to verify all fixes worked.

```bash
pnpm test
```

**Expected Result**: All tests pass (exit code 0)

**If this step fails**: 
- Return to Step 2
- Identify remaining failures
- Fix them in Step 3
- Repeat until all tests pass

**If this step succeeds**: Proceed to Step 5

**CRITICAL**: Do not mark work as complete until Step 4 passes completely.

---

### Step 5: Verify Completion

**Action**: Final verification that work is complete.

#### 5.1: Verify All Tests Pass

```bash
pnpm test
```

**Expected**: Exit code 0, all tests pass

#### 5.2: Verify Linting

```bash
pnpm run lint
```

**Expected**: Exit code 0, no linting errors

#### 5.3: Verify No Pending Test Fixes

**Check**: Review todo list for any pending test fixes

**Action**: Remove completed test fixes from todo list

**Expected**: No pending test fixes remain

#### 5.4: Mark Work Complete

**Only when**:
- ✅ All tests pass (`pnpm test` exits with code 0)
- ✅ No linting errors (`pnpm run lint` succeeds)
- ✅ No test failures
- ✅ No pending test fixes in todo list

**Then**: Mark work as complete

---

## Advanced: Running Specific Tests

### Run Single Test File

```bash
pnpm test -- Button.test.jsx
```

**Use when**: Quick feedback during development

### Run Tests Matching Pattern

```bash
pnpm test -- --testNamePattern="Button"
```

**Use when**: Testing specific component

### Run Tests in Watch Mode

```bash
pnpm test -- --watch
```

**Use when**: Active development

### Run Tests with Coverage

```bash
pnpm test -- --coverage
```

**Use when**: Checking test coverage

---

## Failure Pattern Reference

### Compilation Errors

**Pattern**: `SyntaxError: Unexpected token`

**Example**:
```
SyntaxError: Unexpected token '<'
  > 15 |   return <div>Hello</div>;
```

**Fix**: Check JSX syntax, ensure proper imports

### Test Failures

**Pattern**: `FAIL` or `✕`

**Example**:
```
FAIL  src/components/Button.test.jsx
  ✕ renders correctly

    Expected: "Click me"
    Received: "Click"
```

**Fix**: Review assertion, fix test or implementation

### React Testing Library Errors

**Pattern**: `Unable to find` or `getByRole`

**Example**:
```
Unable to find an accessible element with the role "button"
```

**Fix**: Add proper role or use correct query

---

## Complete Workflow Example

```bash
# Step 1: Run Tests
pnpm test
# Output: 2 tests failed

# Step 2: Analyze Results
# Found:
# - Button.test.jsx: renders correctly - FAILED
# - Input.test.jsx: handles onChange - FAILED

# Step 3: Fix Failures
# Fix Button.test.jsx: Update expected text
# Fix Input.test.jsx: Fix onChange handler

# Step 4: Re-Run Tests
pnpm test
# All tests pass ✅

# Step 5: Verify Completion
pnpm run lint  # Linting OK
pnpm test      # All tests pass
# No pending test fixes in todo list
# Mark work complete ✅
```

## Error Handling

### If Tests Fail Repeatedly

**After 3 attempts**:
- Document issue in todo list
- Create detailed failure report
- Consider if test is correct
- Ask for help if stuck

### If Tests Are Flaky

**Action**:
- Add to todo list: "Fix flaky test: `test_name`"
- Review test isolation
- Check for race conditions
- Use `waitFor` for async operations

### If Linting Errors Persist

**Action**:
- Review error messages carefully
- Check ESLint configuration
- Verify dependencies
- Fix formatting issues

## Best Practices

1. **Run tests frequently** - Don't wait until the end
2. **Fix immediately** - Address failures as they occur
3. **One fix at a time** - Fix and verify each issue separately
4. **Verify after fixes** - Always re-run tests after fixes
5. **Document failures** - Add to todo list if not immediately fixable
6. **Never skip validation** - All tests must pass before completion
7. **Use React Testing Library best practices** - Query by role, test behavior

## Documentation References

- **[Component Testing Guide](../../docs/usage/component-guide.md)** - Component API
- **[React Testing Library Best Practices](https://testing-library.com/docs/react-testing-library/intro/)** - RTL patterns
- **[Project Standards](../../SEANCN-PRD.md)** - Testing requirements

## Quick Reference

```bash
# Full workflow
pnpm test                    # Step 1: Run tests
# Analyze failures         # Step 2: Analyze
# Fix failures             # Step 3: Fix
pnpm test                    # Step 4: Re-run
pnpm run lint                # Step 5: Verify linting
# Mark complete            # Step 5: Verify completion
```

