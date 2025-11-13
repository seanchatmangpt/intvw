# Component Testing Workflow - Multi-Step Guide

## Purpose

This command guides agents through testing React components using React Testing Library, following seancn project standards and best practices.

## Workflow Overview

```
Step 1: Identify Component → Step 2: Write Tests → Step 3: Run Tests → Step 4: Fix Issues → Step 5: Verify Coverage
```

## Core Principles

### React Testing Library Best Practices
- ✅ **Query by role** - Use `getByRole`, `getByLabelText` over `getByTestId`
- ✅ **Test behavior** - Test what users see/do, not implementation
- ✅ **Accessibility** - Tests verify accessibility
- ✅ **User interactions** - Use `userEvent` for interactions

### seancn Standards
- ✅ **Behavior verification** - Tests verify observable outputs/state changes
- ✅ **No implementation details** - Don't test class names, internal state
- ✅ **Turtle ontology compliance** - Tests assert what ontology specifies
- ✅ **80/20 testing** - Test the 20% that catches 80% of bugs

## Step-by-Step Instructions

### Step 1: Identify Component to Test

**Action**: Determine which component needs testing.

**Questions to ask**:
- What component am I testing?
- What behavior should it have?
- What user interactions does it support?
- What edge cases exist?

**Example**: Testing `Button` component
- Should render button text
- Should call onClick when clicked
- Should be disabled when disabled prop is true
- Should have proper accessibility attributes

---

### Step 2: Write Component Tests

**Action**: Write tests following React Testing Library patterns.

#### 2.1: Basic Rendering Test

```jsx
import { render, screen } from '@testing-library/react';
import { Button } from '../components/button';

test('renders button with text', () => {
  render(<Button>Click me</Button>);
  const button = screen.getByRole('button', { name: /click me/i });
  expect(button).toBeInTheDocument();
});
```

#### 2.2: Interaction Test

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../components/button';

test('calls onClick when clicked', async () => {
  const handleClick = jest.fn();
  const user = userEvent.setup();
  
  render(<Button onClick={handleClick}>Click me</Button>);
  const button = screen.getByRole('button');
  
  await user.click(button);
  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

#### 2.3: Props Test

```jsx
test('is disabled when disabled prop is true', () => {
  render(<Button disabled>Click me</Button>);
  const button = screen.getByRole('button');
  expect(button).toBeDisabled();
});
```

#### 2.4: Edge Cases Test

```jsx
test('handles empty children', () => {
  render(<Button></Button>);
  const button = screen.getByRole('button');
  expect(button).toBeInTheDocument();
});

test('handles missing onClick', () => {
  render(<Button>Click me</Button>);
  const button = screen.getByRole('button');
  expect(button).toBeInTheDocument();
  // Should not throw error
});
```

---

### Step 3: Run Tests

**Action**: Run tests to verify they work.

```bash
pnpm test -- --testNamePattern="Button"
```

**Expected Result**: Tests pass

**If tests fail**: Proceed to Step 4

**If tests pass**: Proceed to Step 5

---

### Step 4: Fix Test Issues

**Action**: Fix any test failures or errors.

#### 4.1: Fix Query Issues

**Problem**: `Unable to find role="button"`

**Fix**: 
- Add proper role to component
- Use correct query method
- Check component structure

```jsx
// Component needs role
<button role="button" {...props}>
  {children}
</button>
```

#### 4.2: Fix Assertion Issues

**Problem**: Assertion fails

**Fix**:
- Check expected vs actual values
- Verify component behavior
- Update test or implementation

#### 4.3: Fix Async Issues

**Problem**: Test fails with async operations

**Fix**:
- Use `waitFor` for async updates
- Use `findBy` queries for async elements
- Use `userEvent` async methods

```jsx
test('handles async update', async () => {
  render(<AsyncComponent />);
  const element = await screen.findByRole('status');
  expect(element).toBeInTheDocument();
});
```

---

### Step 5: Verify Coverage

**Action**: Ensure tests cover all important behavior.

#### 5.1: Coverage Checklist

- [ ] Component renders correctly
- [ ] User interactions work (click, type, etc.)
- [ ] Props work correctly
- [ ] Edge cases handled (empty, null, undefined)
- [ ] Accessibility verified (roles, labels)
- [ ] Error states handled

#### 5.2: Run Coverage Report

```bash
pnpm test -- --coverage
```

**Review**: Check coverage report for gaps

**Action**: Add tests for uncovered code paths

---

## Testing Patterns

### Pattern 1: Controlled Component Testing

```jsx
import { useControlled } from '../hooks/useControlled';

test('Input with useControlled hook', () => {
  function TestComponent() {
    const input = useControlled('');
    return (
      <Input
        value={input.value}
        onChange={input.onChange}
      />
    );
  }
  
  render(<TestComponent />);
  const input = screen.getByRole('textbox');
  expect(input).toHaveValue('');
});
```

### Pattern 2: Debounced Input Testing

```jsx
test('debounced input updates after delay', async () => {
  jest.useFakeTimers();
  const user = userEvent.setup({ delay: null });
  
  function TestComponent() {
    const input = useControlled('');
    const debounced = useDebounce(input.value, 300);
    return (
      <>
        <Input value={input.value} onChange={input.onChange} />
        <div data-testid="debounced">{debounced}</div>
      </>
    );
  }
  
  render(<TestComponent />);
  const input = screen.getByRole('textbox');
  
  await user.type(input, 'test');
  expect(screen.getByTestId('debounced')).toHaveTextContent('');
  
  jest.advanceTimersByTime(300);
  expect(screen.getByTestId('debounced')).toHaveTextContent('test');
  
  jest.useRealTimers();
});
```

### Pattern 3: Table Component Testing

```jsx
test('renders table with data', () => {
  const data = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
  ];
  
  render(
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map(item => (
          <TableRow key={item.id}>
            <TableCell>{item.id}</TableCell>
            <TableCell>{item.name}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
  
  expect(screen.getByRole('table')).toBeInTheDocument();
  expect(screen.getByText('Item 1')).toBeInTheDocument();
  expect(screen.getByText('Item 2')).toBeInTheDocument();
});
```

---

## Common Test Scenarios

### Testing Form Components

```jsx
test('form submission works', async () => {
  const handleSubmit = jest.fn();
  const user = userEvent.setup();
  
  render(
    <form onSubmit={handleSubmit}>
      <Input name="email" />
      <Button type="submit">Submit</Button>
    </form>
  );
  
  const emailInput = screen.getByRole('textbox', { name: /email/i });
  const submitButton = screen.getByRole('button', { name: /submit/i });
  
  await user.type(emailInput, 'test@example.com');
  await user.click(submitButton);
  
  expect(handleSubmit).toHaveBeenCalled();
});
```

### Testing Error States

```jsx
test('displays error message', () => {
  render(<Input error="Invalid input" />);
  expect(screen.getByText('Invalid input')).toBeInTheDocument();
});
```

### Testing Loading States

```jsx
test('shows loading state', () => {
  render(<Button loading>Submit</Button>);
  expect(screen.getByRole('button')).toBeDisabled();
  expect(screen.getByText(/loading/i)).toBeInTheDocument();
});
```

---

## Best Practices

1. **Query by role first** - Use `getByRole` over `getByTestId`
2. **Test behavior, not implementation** - Test what users see/do
3. **Use userEvent** - Simulate real user interactions
4. **Test edge cases** - Empty, null, undefined states
5. **Verify accessibility** - Roles, labels, keyboard navigation
6. **Keep tests simple** - One assertion per test when possible
7. **Test the 20%** - Focus on critical paths and edge cases

## Documentation References

- **[React Testing Library Docs](https://testing-library.com/docs/react-testing-library/intro/)**
- **[Component Guide](../../docs/usage/component-guide.md)**
- **[Project Standards](../../SEANCN-PRD.md)**

## Quick Reference

```bash
# Run specific test
pnpm test -- --testNamePattern="ComponentName"

# Run with coverage
pnpm test -- --coverage

# Run in watch mode
pnpm test -- --watch
```

