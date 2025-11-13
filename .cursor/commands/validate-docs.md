# Validate Documentation Against Implementation - Multi-Step Workflow

## Purpose

This command guides agents through systematically validating that all documentation matches actual component implementations, ensuring docs are accurate and up-to-date.

## Workflow Overview

```
Step 1: Inventory Components → Step 2: Check Documentation Coverage → Step 3: Verify Props/API → Step 4: Verify Examples → Step 5: Fix Discrepancies
```

## Step-by-Step Instructions

### Step 1: Inventory Components

**Action**: Create complete list of all components and hooks.

#### 1.1: List All Components

**Action**: Scan component directory and list all components.

```bash
# List all component files
ls src/seancn/components/*.jsx

# List all hook files
ls src/seancn/hooks/*.js
```

**Components to inventory**:
- Layout: AppShell, Header, MainContent, PageSection, HorizontalContainer, VerticalContainer
- Form: Input, Select, Checkbox, Radio, Label
- Actions: Button
- Table: Table, TableHeader, TableBody, TableRow, TableHead, TableCell

**Hooks to inventory**:
- useControlled, useDebounce, useThrottle, useInterval, useFetch, useList, useTabs

**Action**: Create inventory list

```markdown
## Component Inventory

### Layout Components
- [x] AppShell - `src/seancn/components/app-shell.jsx`
- [x] Header - `src/seancn/components/header.jsx`
- [x] MainContent - `src/seancn/components/main-content.jsx`
- [x] PageSection - `src/seancn/components/page-section.jsx`
- [x] HorizontalContainer - `src/seancn/components/horizontal-container.jsx`
- [x] VerticalContainer - `src/seancn/components/vertical-container.jsx`

### Form Components
- [x] Input - `src/seancn/components/input.jsx`
- [x] Select - `src/seancn/components/select.jsx`
- [x] Checkbox - `src/seancn/components/checkbox.jsx`
- [x] Radio - `src/seancn/components/radio.jsx`
- [x] Label - `src/seancn/components/label.jsx`

### Action Components
- [x] Button - `src/seancn/components/button.jsx`

### Table Components
- [x] Table - `src/seancn/components/table.jsx`
- [x] TableHeader - `src/seancn/components/table.jsx`
- [x] TableBody - `src/seancn/components/table.jsx`
- [x] TableRow - `src/seancn/components/table.jsx`
- [x] TableHead - `src/seancn/components/table.jsx`
- [x] TableCell - `src/seancn/components/table.jsx`

### Hooks
- [x] useControlled - `src/seancn/hooks/useControlled.js`
- [x] useDebounce - `src/seancn/hooks/useDebounce.js`
- [x] useThrottle - `src/seancn/hooks/useThrottle.js`
- [x] useInterval - `src/seancn/hooks/useInterval.js`
- [x] useFetch - `src/seancn/hooks/useFetch.js`
- [x] useList - `src/seancn/hooks/useList.js`
- [x] useTabs - `src/seancn/hooks/useTabs.js`
```

---

### Step 2: Check Documentation Coverage

**Action**: Verify all components are documented.

#### 2.1: Check Component Guide

**Action**: Verify `docs/usage/component-guide.md` covers all components.

**Checklist**:
- [ ] All layout components documented
- [ ] All form components documented
- [ ] All action components documented
- [ ] All table components documented
- [ ] All hooks documented

**Action**: Read component guide and compare to inventory

```bash
# Read component guide
cat docs/usage/component-guide.md

# Check for missing components
# Compare to inventory list
```

#### 2.2: Check Hooks Guide

**Action**: Verify `docs/usage/hooks-guide.md` covers all hooks.

**Checklist**:
- [ ] useControlled documented
- [ ] useDebounce documented
- [ ] useThrottle documented
- [ ] useInterval documented
- [ ] useFetch documented
- [ ] useList documented
- [ ] useTabs documented

**Action**: Read hooks guide and compare to inventory

```bash
# Read hooks guide
cat docs/usage/hooks-guide.md

# Check for missing hooks
# Compare to inventory list
```

#### 2.3: Document Missing Coverage

**Action**: Create todos for missing documentation.

```markdown
## Missing Documentation Todos

- [ ] Add Radio component to component-guide.md
- [ ] Add useTabs hook to hooks-guide.md
- [ ] Add TableHeader compound component example
```

---

### Step 3: Verify Props/API

**Action**: Verify documented props match actual implementation.

#### 3.1: Read Actual Component Props

**Action**: Read component source to see actual props.

```bash
# Read component implementation
cat src/seancn/components/button.jsx

# Extract actual props from code
# Compare to documentation
```

**Example verification**:
```jsx
// Actual implementation (Gemba)
export function Button(props) {
  const { children, onClick, disabled, type = "button" } = props;
  // Actual props: children, onClick, disabled, type
}

// Documentation claim
// Props: children, onClick, disabled, type ✅ Matches
```

#### 3.2: Verify JSDoc Matches Implementation

**Action**: Check JSDoc comments match actual props.

**Checklist for each component**:
- [ ] JSDoc lists all actual props
- [ ] JSDoc types match actual types
- [ ] JSDoc describes actual behavior
- [ ] JSDoc examples work

**Action**: Compare JSDoc to implementation

```jsx
// JSDoc claim
/**
 * @typedef {Object} ButtonProps
 * @property {React.ReactNode} [children]
 * @property {(event: React.MouseEvent) => void} [onClick]
 * @property {boolean} [disabled]
 * @property {"button" | "submit" | "reset"} [type]
 */

// Actual implementation
export function Button(props) {
  const { children, onClick, disabled, type = "button" } = props;
  // ✅ JSDoc matches implementation
}
```

#### 3.3: Verify Component Guide Matches Implementation

**Action**: Check component guide props match actual props.

**For each component**:
1. Read component guide section
2. Read actual component implementation
3. Compare props listed in docs vs actual props
4. Document discrepancies

**Example verification**:
```markdown
## Button Component Verification

**Documentation says**:
- Props: children, onClick, disabled, type

**Actual implementation**:
- Props: children, onClick, disabled, type

**Status**: ✅ Matches
```

---

### Step 4: Verify Examples

**Action**: Verify documentation examples work with actual API.

#### 4.1: Check Component Guide Examples

**Action**: Verify examples in component guide work.

**For each example**:
1. Read example code from docs
2. Check if it uses correct props
3. Check if it uses correct import paths
4. Verify example would work

**Example verification**:
```jsx
// Documentation example
import { Button } from "./seancn/components";
<Button onClick={() => handleClick()}>Click Me</Button>

// Verification:
// ✅ Import path correct
// ✅ Props match actual API
// ✅ Example would work
```

#### 4.2: Check Example Components

**Action**: Verify example components use correct API.

**Action**: Check example files use components correctly

```bash
# Check example components
cat src/seancn/examples/search/SearchBar.jsx

# Verify they use correct props
# Verify they use correct import paths
```

#### 4.3: Test Examples

**Action**: Run examples to verify they work.

```bash
# Run tests for examples (if they exist)
pnpm test -- --testPathPattern="examples"

# Or manually verify examples compile
pnpm run build
```

---

### Step 5: Fix Discrepancies

**Action**: Fix all discrepancies found.

#### 5.1: Create Todo List

**CRITICAL**: Create 10+ item todo list for fixing discrepancies.

**Action**: Create comprehensive todo list

```markdown
## Documentation Validation Fix Todos (10+ items)

**Missing Documentation**:
- [ ] Add Radio component to component-guide.md
  - File: `docs/usage/component-guide.md`
  - Action: Add Radio component section with props and example
  - Verify: Radio component now documented

**Props Mismatch**:
- [ ] Fix: Component guide says Input accepts `type` prop, but implementation doesn't
  - File: `docs/usage/component-guide.md`
  - Actual: Input only accepts value, onChange, placeholder, disabled
  - Action: Remove type prop from documentation
  - Verify: Documentation matches implementation

**JSDoc Mismatch**:
- [ ] Fix: JSDoc says Select accepts `className` prop, but implementation doesn't
  - File: `src/seancn/components/select.jsx`
  - Actual: Select doesn't accept className
  - Action: Remove className from JSDoc
  - Verify: JSDoc matches implementation

**Example Errors**:
- [ ] Fix: Example uses Button variant prop that doesn't exist
  - File: `src/seancn/examples/search/SearchBar.jsx`
  - Actual: Button doesn't have variant prop
  - Action: Remove variant from example
  - Verify: Example uses correct API

**Missing Examples**:
- [ ] Add example for Table compound components
  - File: `docs/usage/component-guide.md`
  - Action: Add complete table example
  - Verify: Example demonstrates all table components

**Verification**:
- [ ] Verify all fixes: Run `pnpm test`
- [ ] Verify documentation: Review updated docs
- [ ] Verify examples: Test example code
```

#### 5.2: Execute Fixes

**Action**: Fix each discrepancy systematically.

**Fix process**:
1. Read actual implementation (Gemba)
2. Determine what's correct (code or docs)
3. Fix at source
4. Verify fix works
5. Mark todo complete

**Example fix**:
```bash
# Fix: Remove incorrect prop from documentation
# 1. Read actual implementation
cat src/seancn/components/input.jsx
# Confirmed: No type prop

# 2. Fix documentation
# Edit docs/usage/component-guide.md
# Remove type prop from Input props list

# 3. Verify fix
pnpm test
# Tests pass ✅

# 4. Mark todo complete
```

#### 5.3: Verify All Fixes

**Action**: Final verification that all discrepancies fixed.

**Verification checklist**:
- [ ] All components documented
- [ ] All hooks documented
- [ ] All props match implementation
- [ ] All JSDoc matches implementation
- [ ] All examples work
- [ ] All tests pass: `pnpm test`
- [ ] All linting passes: `pnpm run lint`

---

## Complete Workflow Example

```bash
# Step 1: Inventory Components
ls src/seancn/components/*.jsx
# Found: 15 components

# Step 2: Check Documentation Coverage
cat docs/usage/component-guide.md
# Found: Radio component missing from docs

# Step 3: Verify Props/API
cat src/seancn/components/button.jsx
# Actual props: children, onClick, disabled, type
# Docs props: children, onClick, disabled, type ✅

# Step 4: Verify Examples
cat src/seancn/examples/search/SearchBar.jsx
# Example uses correct API ✅

# Step 5: Fix Discrepancies
# Created 12-item todo list
# Fixed: Added Radio to docs
# Fixed: Removed incorrect type prop from Input docs
# Verified: All tests pass ✅
```

## Integration with Other Commands

- **[Gemba Walk](./gemba-walk.md)** - Use to verify actual code behavior before validating docs
- **[Kaizen Improvement](./kaizen-improvement.md)** - Use to improve documentation incrementally
- **[Component Testing](./component-testing.md)** - Use to verify examples work

## Expert Insights

**Why this matters**: Outdated or incorrect documentation causes bugs and confusion. Validating docs ensures they match reality.

**Key principle**: "The code is the source of truth" - Documentation should match code, not the other way around.

**Remember**: Validate regularly, not just once. Documentation drifts over time. Regular validation keeps it accurate.

## Command Execution Pattern

**CRITICAL**: Documentation validation commands must:
1. **Create 10+ item todo list** - Not just reports
2. **Execute todos** - Fix discrepancies at source
3. **Verify fixes** - Test that fixes work
4. **Complete todos** - Mark todos as done

**Principle**: Fix discrepancies at source, don't just document them. Todos track progress, fixes eliminate discrepancies.

