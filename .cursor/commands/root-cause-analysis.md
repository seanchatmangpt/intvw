# Root Cause Analysis (5 Whys) - Multi-Step Workflow

## Purpose

This command guides agents through root cause analysis using the 5 Whys technique. Root cause analysis finds the underlying cause of problems, not just symptoms. Experts dig deeper to find root causes rather than fixing symptoms.

## Workflow Overview

```
Step 1: Define the Problem → Step 2: Ask Why #1 → Step 3: Ask Why #2-5 → Step 4: Verify Root Cause → Step 5: Fix Root Cause
```

## Step-by-Step Instructions

### Step 1: Define the Problem

**Action**: Clearly state the observable problem (symptom).

**Problem definition format**:
- **What**: What is the observable problem?
- **Where**: Where does it occur?
- **When**: When does it occur?
- **Impact**: What is the impact?

**Example**:
```markdown
**What**: Test fails with "Unable to find role 'button'"
**Where**: `src/seancn/components/button.test.jsx` - `test button renders and handles click`
**When**: Intermittently, approximately 30% of test runs, more frequent in CI
**Impact**: Blocks CI/CD pipeline, causes false negatives, wastes developer time
```

**Principle**: Start with the observable symptom, not assumptions about cause.

---

### Step 2: Ask Why #1

**Action**: Ask why the problem occurred (first level).

**Why #1 question**: "Why did [problem] occur?"

**Answer format**:
- Direct cause of the symptom
- Observable fact, not assumption
- Can be verified

**Example**:
```markdown
**Problem**: Test fails with "Unable to find role 'button'"

**Why #1**: Why did the test fail?
**Answer**: Button element was not found in the rendered output

**Verification**: 
- Test output shows "Unable to find role 'button'"
- Component should render a button element
- Button element is missing from DOM
```

---

### Step 3: Ask Why #2-5

**Action**: Continue asking why until root cause found.

**Process**:
- Ask "Why?" for each answer
- Continue until root cause found (usually 3-5 whys)
- Each answer should be deeper than previous
- Root cause is something that, if fixed, prevents the problem

**Example**:
```markdown
**Why #2**: Why was button element not found?
**Answer**: Component didn't render the button element

**Why #3**: Why didn't component render the button?
**Answer**: Component returned null due to early return condition

**Why #4**: Why did component return null?
**Answer**: Conditional check failed (e.g., `if (!props.enabled) return null`)

**Why #5**: Why did conditional check fail?
**Answer**: Test didn't provide required prop, causing component to not render (ROOT CAUSE)

**Root Cause**: Test setup missing required props - component requires props to render
```

**Key insight**: Root cause is usually a process or design issue, not a person or one-time event.

---

### Step 4: Verify Root Cause

**Action**: Confirm root cause hypothesis.

**Verification questions**:
- If we fix the root cause, will the problem be prevented?
- Does the data support the root cause hypothesis?
- Are there other contributing factors?

**Example verification**:
```jsx
// Root cause hypothesis: Test missing required props
// Test: Provide required props and verify problem prevented

// Before (root cause present)
import { render, screen } from '@testing-library/react';
import { Button } from './button';

test('button renders and handles click', () => {
  render(<Button />); // Missing required prop
  // Component returns null, test fails
  const button = screen.getByRole('button');
  expect(button).toBeInTheDocument();
});

// After (root cause fixed)
test('button renders and handles click', () => {
  render(<Button label="Click me" />); // Required prop provided
  // Component renders, test passes
  const button = screen.getByRole('button');
  expect(button).toBeInTheDocument();
});

// Verification: Run test 100 times, should have 0 failures
```

**Contributing factors** (identify but fix root cause first):
- Component API not clearly documented
- No JSDoc types to catch missing props
- Test setup helper not used
- No test that verifies component renders with minimal props

---

### Step 5: Fix Root Cause

**Action**: Implement fix that addresses root cause.

#### 5.1: Design Fix

**Fix criteria**:
- Addresses root cause (not just symptom)
- Prevents problem from recurring
- Doesn't introduce new problems
- Is maintainable

**Example fix design**:
```markdown
**Root Cause**: Test missing required props

**Fix**: Provide required props in test setup

**Implementation**:
1. Update test to provide all required props
2. Use test setup helper for consistency
3. Verify fix with tests
4. Add JSDoc types to catch missing props

**Prevention**: Add test that verifies component renders with minimal props
```

#### 5.2: Implement Fix

**Implementation steps**:
1. Make code changes
2. Verify compilation: `pnpm run lint`
3. Run tests: `pnpm test`
4. Verify fix: Run test multiple times

**Example implementation**:
```jsx
// Fix: Provide required props in test
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './button';

test('button renders and handles click', async () => {
  const user = userEvent.setup();
  const handleClick = jest.fn();
  
  render(<Button label="Click me" onClick={handleClick} />);
  
  const button = screen.getByRole('button', { name: /click me/i });
  expect(button).toBeInTheDocument();
  
  await user.click(button);
  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

#### 5.3: Verify Fix

**Verification**:
- ✅ Problem doesn't occur: Run test 100 times, 0 failures
- ✅ No regressions: Other tests still pass
- ✅ Root cause addressed: Test provides required props

**Example verification**:
```bash
# Verify fix prevents problem
for i in {1..100}; do
  timeout 30s pnpm test -- --testNamePattern="button renders and handles click"
done
# Expected: 0 failures (problem prevented)

# Verify no regressions
timeout 60s pnpm test
# Expected: All tests pass
```

#### 5.4: Create Todo List for Prevention

**CRITICAL**: Do NOT just document prevention. Create todos and implement prevention measures.

**Action**: Create 10+ item todo list for implementing prevention measures.

**Prevention methods** (implement as todos):
- **Tests** - Add test that would catch root cause
- **Code review** - Add checklist items to prevent similar issues
- **Inline comments** - Add comments explaining why fix was needed (in code, not separate doc)
- **Standards** - Implement pattern enforcement
- **Type safety** - Add JSDoc types to catch issues at test time

**Example prevention implementation**:
```jsx
/**
 * Button component with required props.
 * 
 * @param {Object} props - Component props
 * @param {string} props.label - Button label (required)
 * @param {Function} props.onClick - Click handler (required)
 * @param {boolean} [props.disabled] - Disabled state (optional)
 * @returns {JSX.Element} Button element
 * 
 * **Root Cause Fix**: Component requires label and onClick props.
 * Pattern: Always provide required props in tests, use JSDoc types.
 */
export function Button({ label, onClick, disabled = false }) {
  if (!label || !onClick) {
    return null; // Early return if required props missing
  }
  
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}

// Add test to prevent root cause from returning
test('button renders with minimal required props', () => {
  const handleClick = jest.fn();
  render(<Button label="Test" onClick={handleClick} />);
  
  const button = screen.getByRole('button', { name: /test/i });
  expect(button).toBeInTheDocument();
});

// Test that would fail if required props missing
test('button does not render without required props', () => {
  render(<Button />);
  
  const button = screen.queryByRole('button');
  expect(button).not.toBeInTheDocument();
});
```

**Execution**:
1. Create todos using `todo_write` tool (10+ items minimum)
2. Execute todos one by one (implement prevention measures)
3. Mark todos as completed as prevention is implemented
4. Verify each prevention measure works before moving to next
5. Continue until all prevention measures implemented

**Principle**: Implement prevention measures, don't document them separately. Todos track progress, prevention measures prevent recurrence.

---

## Complete Workflow Example

```markdown
# Step 1: Define the Problem
Problem: Test fails with "Unable to find role 'button'"

# Step 2: Ask Why #1
Why #1: Button element was not found in the rendered output

# Step 3: Ask Why #2-5
Why #2: Component didn't render the button element
Why #3: Component returned null due to early return condition
Why #4: Conditional check failed (missing required prop)
Why #5: Test didn't provide required prop (ROOT CAUSE)

# Step 4: Verify Root Cause
Test: Provide required props, verify problem prevented
Result: Problem prevented ✅

# Step 5: Fix Root Cause
Fix: Update test to provide required props
Verify: Run test 100 times, 0 failures ✅
Prevent: Add test to catch pattern, add JSDoc types
```

## 5 Whys Best Practices

**Guidelines**:
1. **Start with symptom** - Begin with observable problem
2. **Ask why, not who** - Focus on process, not blame
3. **Dig deep** - Usually need 3-5 whys to find root cause
4. **Verify root cause** - Test that fixing it prevents problem
5. **Fix root cause** - Not just symptom

**Common mistakes**:
- ❌ Stopping too early (fixing symptom, not cause)
- ❌ Blaming people instead of process
- ❌ Not verifying root cause
- ❌ Fixing symptoms instead of root cause

## DfLSS vs DFSS: Critical Distinction

**Why this matters**: Using the wrong design methodology is itself a root cause. When root cause analysis reveals methodology mismatch, it's a fundamental design failure.

**DfLSS (Design for Lean Six Sigma)**:
- Focus: **Both efficiency (Lean) AND quality (Six Sigma)**
- Addresses both waste elimination and defect prevention simultaneously
- Aligns with 80/20 thinking (maximize value)

**DFSS (Design for Six Sigma)**:
- Focus: Quality and defect prevention only
- Does not explicitly address waste elimination
- May lead to high-quality but inefficient systems

**Key Principle**: Use DfLSS when both efficiency and quality are required. Using DFSS when DfLSS is needed is itself a root cause.

**5 Whys Example: Methodology Mismatch as Root Cause**:
```
Why #1: Why is the system inefficient?
Answer: Waste was built into the design

Why #2: Why was waste built into the design?
Answer: Design methodology didn't address waste elimination

Why #3: Why didn't design methodology address waste?
Answer: Used DFSS instead of DfLSS (ROOT CAUSE)
```

**Fix**: Use DfLSS when both efficiency and quality are required. Address both waste elimination and defect prevention during design phase.

## Command Execution Pattern

**CRITICAL**: Root cause analysis commands must:
1. **Create 10+ item todo list** - Not documents/reports
2. **Execute todos** - Implement fixes and prevention, not document them
3. **Verify fixes** - Test that fixes work
4. **Complete todos** - Mark todos as done as fixes complete

**Principle**: Fix root causes and implement prevention, don't document them. Todos track progress, fixes prevent recurrence.

---
