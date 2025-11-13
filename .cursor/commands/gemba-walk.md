# Gemba Walk - Multi-Step Workflow

## Purpose

This command guides agents to "go to the source" (Gemba) - work directly with actual code and data, not abstractions or assumptions. Gemba means the actual place where work happens. Experts always verify at the source.

## Workflow Overview

```
Step 1: Go to Gemba → Step 2: Observe Actual Behavior → Step 3: Verify Claims → Step 4: Create Todo List for Fixing Discrepancies → Step 5: Fix at Source
```

## Step-by-Step Instructions

### Step 1: Go to Gemba (The Actual Place)

**Action**: Read actual source code, not documentation or comments.

**Gemba locations**:
- **Source code** (`src/seancn/components/**/*.jsx`) - The actual implementation
- **Test code** (`src/seancn/components/**/*.test.jsx`) - How code is actually used
- **Example code** (`src/seancn/examples/**/*.jsx`) - Real usage patterns
- **Hooks** (`src/seancn/hooks/**/*.js`) - Actual hook implementations
- **Build output** (`pnpm test` output) - Actual test behavior

**Avoid**:
- ❌ Documentation that may be outdated
- ❌ Comments that may be wrong
- ❌ Assumptions about how code works
- ❌ Second-hand information

**Action**: Navigate to actual source files

```bash
# Read actual component code
cat src/seancn/components/button.jsx

# Read actual test code
cat src/seancn/components/button.test.jsx

# Read actual example usage
cat src/seancn/examples/search/SearchBar.jsx

# Read actual hook implementation
cat src/seancn/hooks/useControlled.js
```

**Principle**: "Go see, ask why, show respect" - Go to the source, understand why it works that way, respect the actual implementation.

---

### Step 2: Observe Actual Behavior

**Action**: Run code and observe what actually happens, not what should happen.

#### 2.1: Run Code

**Action**: Execute code to see actual behavior.

```bash
# Run tests to see actual behavior
pnpm test

# Run specific component tests
pnpm test -- --testNamePattern="Button"

# Check linting to see actual issues
pnpm run lint

# Build to see actual compilation
pnpm run build
```

#### 2.2: Trace Execution

**Action**: Follow code execution path.

**Methods**:
- Read code flow line by line
- Add console.log to trace execution (remove after)
- Use React DevTools to inspect component state
- Examine test output

**Purpose**: Understand actual execution path, not assumed path

#### 2.3: Examine Outputs

**Action**: Look at actual outputs, not expected outputs.

**What to examine**:
- Test results (pass/fail, actual vs expected)
- Component rendering (actual DOM structure)
- Hook behavior (actual return values)
- Runtime behavior (actual errors, actual state)

**Action**: Capture actual outputs

```bash
# Capture test output
pnpm test > test_output.txt 2>&1

# Capture linting output
pnpm run lint > lint_output.txt 2>&1

# Examine actual outputs
cat test_output.txt
cat lint_output.txt
```

---

### Step 3: Verify Claims

**Action**: Test assertions against actual code behavior.

#### 3.1: Identify Claims

**Action**: List all claims about code behavior.

**Sources of claims**:
- Documentation (`docs/usage/component-guide.md`)
- JSDoc comments in code
- Test names/comments
- Code comments
- Variable/function names
- Assumptions

**Example claims**:
- "Button component accepts onClick prop"
- "useControlled returns value, setValue, and onChange"
- "Input component is controlled"
- "Table component supports compound pattern"

#### 3.2: Verify Against Gemba

**Action**: Check each claim against actual code behavior.

**Verification steps**:
1. Read actual component implementation
2. Run actual tests
3. Compare claim to actual behavior
4. Document discrepancies

**Example verification**:
```jsx
// Claim: "Button component accepts onClick prop"
// Gemba check:
export function Button(props) {
  const { children, onClick, disabled, type = "button" } = props;
  // Actual: Does accept onClick prop ✅
  
  return (
    <button onClick={onClick} ...>
      {children}
    </button>
  );
}

// Claim: "Button has default type='button'"
// Actual: type = "button" ✅ Matches claim
```

#### 3.3: Test Claims

**Action**: Write tests to verify claims match actual behavior.

```bash
# Run tests to verify claims
pnpm test

# If tests fail, claim doesn't match actual behavior
# Fix either claim or code to match
```

---

### Step 4: Create Todo List for Fixing Discrepancies

**CRITICAL**: Do NOT just document discrepancies. Create todos and fix them.

**Action**: Create 10+ item todo list for fixing all discrepancies found.

**Discrepancy types**:
1. **Documentation doesn't match code** - Docs say one thing, code does another
2. **JSDoc doesn't match implementation** - JSDoc describes wrong behavior
3. **Test names don't match test behavior** - Test name claims one thing, test does another
4. **Assumptions don't match reality** - Assumed behavior doesn't match actual
5. **Example code doesn't match API** - Examples use wrong props/patterns

**Action**: Create todo list for fixing discrepancies

```markdown
## Gemba Discrepancy Fix Todos (10+ items)

**Documentation vs Code Fixes**:
- [ ] Fix: `docs/usage/component-guide.md` says Button accepts `variant` prop, but code doesn't
  - File: `src/seancn/components/button.jsx:13`
  - Actual behavior: No variant prop in implementation
  - Decision: Documentation is wrong, remove variant from docs
  - Action: Update `docs/usage/component-guide.md` to match code
  - Verify: Documentation now matches code

**JSDoc vs Implementation Fixes**:
- [ ] Fix: JSDoc says Input accepts `type` prop, but code only accepts `value`, `onChange`, `placeholder`, `disabled`
  - File: `src/seancn/components/input.jsx:13`
  - Actual behavior: No type prop in implementation
  - Decision: JSDoc is wrong, update JSDoc to match implementation
  - Action: Update JSDoc in `input.jsx` to match actual props
  - Verify: JSDoc matches implementation

**Test Names vs Behavior Fixes**:
- [ ] Fix: Test name says "test_button_renders" but test checks onClick behavior
  - File: `src/seancn/components/button.test.jsx:15`
  - Actual behavior: Test checks onClick, not rendering
  - Decision: Test name is wrong, update test name
  - Action: Rename test to `test_button_calls_onClick_when_clicked`
  - Verify: Test name matches test behavior

**Example Code vs API Fixes**:
- [ ] Fix: Example uses `Button variant="primary"` but Button doesn't accept variant prop
  - File: `src/seancn/examples/search/SearchBar.jsx:25`
  - Actual behavior: Button component doesn't have variant prop
  - Decision: Example is wrong, fix example to match API
  - Action: Remove variant prop from example
  - Verify: Example matches actual API

**Verification**:
- [ ] Verify all discrepancies fixed: Run `pnpm test`
- [ ] Verify documentation matches code: Review updated docs
- [ ] Verify JSDoc matches implementation: Review updated JSDoc
- [ ] Verify test names match behavior: Review updated tests
- [ ] Verify examples match API: Review updated examples
```

**Execution**:
1. Create todos using `todo_write` tool (10+ items minimum)
2. Execute todos one by one (fix each discrepancy)
3. Mark todos as completed as fixes are implemented
4. Verify each fix works before moving to next
5. Continue until all discrepancies fixed

**Principle**: Fix discrepancies at source, don't just document them. Todos track progress, fixes eliminate discrepancies.

---

### Step 5: Fix at Source

**Action**: Update code, documentation, or tests to match actual behavior.

#### 5.1: Determine What's Correct

**Action**: Decide whether code or claim is correct.

**Decision criteria**:
- **If code is correct**: Update documentation/JSDoc/tests/examples to match code
- **If claim is correct**: Fix code to match claim
- **If both wrong**: Fix both to match intended behavior

**Example decision**:
```jsx
// Code: Button doesn't have variant prop
// Claim: Documentation says Button accepts variant prop
// Decision: Code is correct (variant not needed for seancn design)
// Action: Update documentation to match code
```

#### 5.2: Fix at Source

**Action**: Make changes at the source of truth.

**Fix locations**:
- **Code** - Fix implementation if code is wrong
- **Documentation** - Fix docs if code is correct (`docs/usage/component-guide.md`)
- **JSDoc** - Fix JSDoc comments to match actual behavior
- **Tests** - Fix tests to verify actual behavior
- **Examples** - Fix examples to use correct API

**Action**: Make fixes

```bash
# Fix code if needed
# Edit src/seancn/components/button.jsx

# Fix documentation if needed
# Edit docs/usage/component-guide.md

# Fix JSDoc if needed
# Edit component file JSDoc comments

# Fix tests if needed
# Edit src/seancn/components/button.test.jsx

# Fix examples if needed
# Edit src/seancn/examples/**/*.jsx

# Verify fixes
pnpm run lint
pnpm test
```

#### 5.3: Verify Fixes

**Action**: Ensure fixes resolved discrepancies.

**Verification**:
- ✅ Code matches documentation
- ✅ JSDoc matches behavior
- ✅ Tests verify actual behavior
- ✅ Examples use correct API
- ✅ All tests pass: `pnpm test`
- ✅ Linting passes: `pnpm run lint`

---

## Complete Workflow Example

```bash
# Step 1: Go to Gemba
cat src/seancn/components/button.jsx
# Read actual implementation

# Step 2: Observe Actual Behavior
pnpm test -- --testNamePattern="Button"
# See actual test results

# Step 3: Verify Claims
# Claim: "Button accepts variant prop"
# Actual: No variant prop in code
# Discrepancy found!

# Step 4: Create Todo List
# Added to discrepancy list:
# - Documentation says variant prop exists, code doesn't have it

# Step 5: Fix at Source
# Decision: Code is correct, documentation is wrong
# Fix: Update docs/usage/component-guide.md to match code
# Verify: pnpm test && pnpm run lint
```

## Integration with Other Commands

- **[Validate Docs](./validate-docs.md)** - Use to systematically verify docs match code
- **[Kaizen Improvement](./kaizen-improvement.md)** - Use to make small improvements found during gemba walk
- **[Component Testing](./component-testing.md)** - Use to verify component behavior matches claims

## Expert Insights

**Why this matters**: Working from assumptions or outdated information causes bugs. Experts always verify at the source (Gemba).

**Key principle**: "Go see, ask why, show respect" - Go to the actual code, understand why it works that way, respect the actual implementation.

**Remember**: The code is the source of truth. Documentation, JSDoc, tests, and examples should match the code, not the other way around.

**Genchi Genbutsu**: "Go and see for yourself" - Don't trust second-hand information. Verify at the source.

## Command Execution Pattern

**CRITICAL**: Gemba walk commands must:
1. **Create 10+ item todo list** - Not documents/reports
2. **Execute todos** - Fix discrepancies at source, not just document them
3. **Verify fixes** - Test that fixes work
4. **Complete todos** - Mark todos as done as fixes complete

**Principle**: Fix discrepancies at source, don't document them. Todos track progress, fixes eliminate discrepancies.

