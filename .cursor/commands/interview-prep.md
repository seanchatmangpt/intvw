# Interview Preparation Workflow

## Purpose

This command guides agents through preparing for frontend technical interviews using the seancn framework, ensuring all components, examples, and documentation are ready.

## Workflow Overview

```
Step 1: Review Framework → Step 2: Practice Examples → Step 3: Review Rubrics → Step 4: Test Knowledge → Step 5: Final Check
```

## Step-by-Step Instructions

### Step 1: Review Framework

**Action**: Ensure familiarity with seancn components and hooks.

#### 1.1: Review Components

**Check**: All components are understood

**Action**: Review component guide
```bash
# Read component documentation
docs/usage/component-guide.md
```

**Components to know**:
- Layout: AppShell, Header, MainContent, PageSection, HorizontalContainer, VerticalContainer
- Form: Input, Select, Checkbox, Radio, Label
- Actions: Button
- Table: Table, TableHeader, TableBody, TableRow, TableHead, TableCell

#### 1.2: Review Hooks

**Check**: All hooks are understood

**Action**: Review hooks guide
```bash
# Read hooks documentation
docs/usage/hooks-guide.md
```

**Hooks to know**:
- useControlled - Two-way binding
- useDebounce - Debounce values
- useThrottle - Throttle values
- useInterval - Interval with start/stop
- useFetch - API fetching
- useList - List management
- useTabs - Tab/pagination management

#### 1.3: Review Patterns

**Check**: Common patterns are understood

**Action**: Review patterns guide
```bash
# Read patterns documentation
docs/usage/patterns-guide.md
```

**Patterns to know**:
- Search with debouncing
- Table with filtering
- Form with validation
- Dynamic lists
- Pagination

---

### Step 2: Practice Examples

**Action**: Practice implementing example components.

#### 2.1: Review Example Components

**Check**: Example components are reviewed

**Action**: Review examples
```bash
# Review example implementations
src/seancn/examples/
```

**Examples to practice**:
- Search patterns (SearchBar, SearchWithSelect, etc.)
- Table patterns (TableWithPagination, FilterableTable, etc.)
- Form patterns (FormRow, DynamicListForm, etc.)
- Control patterns (DebouncedInput, IntervalTrigger, etc.)
- Layout patterns (Toolbar, SidebarLayout, etc.)

#### 2.2: Practice Business Cases

**Action**: Implement business cases from documentation

**Cases to practice**:
- E-commerce Dashboard (`docs/cases/ecommerce-dashboard.md`)
- Data Table with Filters (`docs/cases/data-table-filters.md`)
- Form Builder (`docs/cases/form-builder.md`)
- Real-time Search (`docs/cases/realtime-search.md`)
- Admin Panel (`docs/cases/admin-panel.md`)

**Time yourself**: Practice within interview time limits (60-90 minutes)

---

### Step 3: Review Rubrics

**Action**: Understand what interviewers evaluate.

#### 3.1: Review Frontend Rubric

**Action**: Read frontend interview rubric
```bash
docs/rubrics/frontend-rubric.md
```

**Key areas**:
- Code Quality (30%)
- Problem Solving (25%)
- Implementation (25%)
- Communication (10%)
- Time Management (10%)

#### 3.2: Review Component Design Rubric

**Action**: Read component design rubric
```bash
docs/rubrics/component-design-rubric.md
```

**Key areas**:
- Component Structure (25%)
- Props Design (25%)
- Reusability (20%)
- State Management (15%)
- Performance (10%)
- Accessibility (5%)

#### 3.3: Review Code Quality Rubric

**Action**: Read code quality rubric
```bash
docs/rubrics/code-quality-rubric.md
```

**Key areas**:
- Readability (30%)
- Correctness (25%)
- Maintainability (20%)
- Performance (15%)
- Documentation (10%)

---

### Step 4: Test Knowledge

**Action**: Verify understanding through practice.

#### 4.1: Quick Start Test

**Action**: Implement a component from scratch in 10 minutes

**Challenge**: Build a SearchBar component with debouncing

**Checklist**:
- [ ] Uses seancn components
- [ ] Uses useControlled hook
- [ ] Uses useDebounce hook
- [ ] Handles edge cases
- [ ] Clean code

#### 4.2: Pattern Implementation Test

**Action**: Implement a common pattern

**Challenge**: Build a FilterableTable in 30 minutes

**Checklist**:
- [ ] Table displays data
- [ ] Search works
- [ ] Filters work
- [ ] Clean code structure
- [ ] Handles edge cases

#### 4.3: Business Case Test

**Action**: Implement a business case

**Challenge**: Build E-commerce Dashboard in 60 minutes

**Checklist**:
- [ ] All requirements met
- [ ] Clean code
- [ ] Proper state management
- [ ] Error handling
- [ ] Edge cases handled

---

### Step 5: Final Check

**Action**: Final verification before interview.

#### 5.1: Framework Readiness

**Checklist**:
- [ ] All components understood
- [ ] All hooks understood
- [ ] Common patterns memorized
- [ ] Example components reviewed

#### 5.2: Practice Readiness

**Checklist**:
- [ ] Can build components quickly
- [ ] Can implement patterns
- [ ] Can solve business cases
- [ ] Time management practiced

#### 5.3: Interview Readiness

**Checklist**:
- [ ] Rubrics understood
- [ ] Common pitfalls known
- [ ] Interview strategy clear
- [ ] Time management strategy clear

---

## Interview Tips

### Before Interview
- [ ] Review seancn components
- [ ] Practice with examples
- [ ] Review rubrics
- [ ] Prepare questions to ask

### During Interview
- [ ] Ask clarifying questions
- [ ] Explain your approach
- [ ] Build incrementally
- [ ] Test as you go
- [ ] Handle edge cases

### After Interview
- [ ] Reflect on performance
- [ ] Note areas to improve
- [ ] Update practice plan

## Documentation References

- **[Quick Start](../../docs/usage/quick-start.md)** - Get started quickly
- **[Component Guide](../../docs/usage/component-guide.md)** - Component reference
- **[Hooks Guide](../../docs/usage/hooks-guide.md)** - Hooks reference
- **[Patterns Guide](../../docs/usage/patterns-guide.md)** - Common patterns
- **[Interview Strategy](../../docs/tips/interview-strategy.md)** - Interview approach
- **[Common Pitfalls](../../docs/tips/common-pitfalls.md)** - Mistakes to avoid
- **[Time Management](../../docs/tips/time-management.md)** - Time strategies

## Quick Reference

```bash
# Review framework
cat docs/usage/component-guide.md
cat docs/usage/hooks-guide.md

# Practice examples
cd src/seancn/examples
# Review and practice

# Review rubrics
cat docs/rubrics/frontend-rubric.md

# Test knowledge
# Implement components from scratch
```

