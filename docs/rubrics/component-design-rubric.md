# Component Design Rubric

How to design and build reusable React components.

## Component Structure (25%)

### Single Responsibility
- ✅ **One Purpose**: Component does one thing well
- ✅ **Clear Intent**: Purpose is obvious from name
- ✅ **Focused**: Not trying to do too much
- ✅ **Composable**: Works well with other components

### Example
```jsx
// ❌ Bad: Does too much
function SearchTableWithFiltersAndPagination() { }

// ✅ Good: Single purpose
function SearchBar() { }
function DataTable() { }
function Pagination() { }
```

## Props Design (25%)

### API Design
- ✅ **Clear Props**: Props are intuitive
- ✅ **Type Safety**: JSDoc types or TypeScript
- ✅ **Defaults**: Sensible default values
- ✅ **Flexibility**: Allows customization

### Props Example
```jsx
// ✅ Good props design
/**
 * @typedef {Object} ButtonProps
 * @property {React.ReactNode} [children]
 * @property {(event: React.MouseEvent) => void} [onClick]
 * @property {boolean} [disabled]
 */
export function Button({ children, onClick, disabled = false }) {
  // ...
}
```

## Reusability (20%)

### Generic vs Specific
- ✅ **Generic**: Works for multiple use cases
- ✅ **Configurable**: Customizable via props
- ✅ **Composable**: Can be combined with others
- ✅ **Not Over-Engineered**: Simple when possible

### Example
```jsx
// ✅ Good: Reusable
function Input({ value, onChange, placeholder, disabled }) {
  return <input value={value} onChange={onChange} ... />;
}

// ❌ Bad: Too specific
function UserNameInput({ userId, onUserNameChange }) {
  // Only works for user names
}
```

## State Management (15%)

### State Location
- ✅ **Lifted**: State at appropriate level
- ✅ **Local**: Component-specific state stays local
- ✅ **Controlled**: Supports controlled pattern
- ✅ **Uncontrolled**: Supports uncontrolled when needed

### Example
```jsx
// ✅ Good: Supports controlled pattern
function Input({ value, onChange }) {
  return <input value={value} onChange={onChange} />;
}

// Usage
const input = useControlled("");
<Input value={input.value} onChange={input.onChange} />
```

## Performance (10%)

### Optimization
- ✅ **Memoization**: useMemo/useCallback when needed
- ✅ **Re-renders**: Minimizes unnecessary re-renders
- ✅ **Efficient**: No obvious performance issues
- ✅ **Lazy**: Code splitting when appropriate

### Example
```jsx
// ✅ Good: Memoized expensive computation
const filtered = useMemo(() => 
  data.filter(item => item.name.includes(search)),
  [data, search]
);
```

## Accessibility (5%)

### A11y Basics
- ✅ **Semantic HTML**: Uses correct HTML elements
- ✅ **Labels**: Proper label associations
- ✅ **Keyboard**: Keyboard navigation works
- ✅ **ARIA**: ARIA attributes when needed

## Documentation (5%)

### Code Documentation
- ✅ **JSDoc**: Component and props documented
- ✅ **Examples**: Usage examples in comments
- ✅ **Clear**: Documentation is clear and helpful
- ✅ **Up-to-date**: Documentation matches code

### Example
```jsx
/**
 * Text input component with controlled value.
 * 
 * @param {InputProps} props
 * @example
 * const input = useControlled("");
 * <Input value={input.value} onChange={input.onChange} />
 */
export function Input(props) {
  // ...
}
```

## Component Design Checklist

### Before Building
- [ ] What is the component's single purpose?
- [ ] What props does it need?
- [ ] Should it be controlled or uncontrolled?
- [ ] How will it be used?
- [ ] What edge cases exist?

### During Building
- [ ] Is the code readable?
- [ ] Are props well-named?
- [ ] Is state managed correctly?
- [ ] Are edge cases handled?
- [ ] Is it performant?

### After Building
- [ ] Is it documented?
- [ ] Does it work in all cases?
- [ ] Is it easy to use?
- [ ] Is it reusable?
- [ ] Would others understand it?

## Common Patterns

### Controlled Component
```jsx
function ControlledInput({ value, onChange }) {
  return <input value={value} onChange={onChange} />;
}
```

### Compound Components
```jsx
function Table({ children }) { return <table>{children}</table>; }
function TableHeader({ children }) { return <thead>{children}</thead>; }
function TableBody({ children }) { return <tbody>{children}</tbody>; }
```

### Layout Components
```jsx
function Container({ children, direction = "row" }) {
  return <div className={`flex flex-${direction}`}>{children}</div>;
}
```

## Red Flags

### Design Issues
- ❌ Component does too much
- ❌ Props are confusing
- ❌ Not reusable
- ❌ Too specific

### Implementation Issues
- ❌ Poor state management
- ❌ Performance problems
- ❌ Not accessible
- ❌ No documentation

## Interview Tips

1. **Start Simple**: Build basic version first
2. **Add Props**: Make it configurable
3. **Handle Edge Cases**: Empty states, errors
4. **Document**: Add JSDoc comments
5. **Test**: Verify it works
6. **Refactor**: Clean up if time allows

