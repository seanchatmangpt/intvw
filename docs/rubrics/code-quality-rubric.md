# Code Quality Rubric

Standards for clean, maintainable code in interviews.

## Readability (30%)

### Naming
- ✅ **Variables**: Clear, descriptive names
- ✅ **Functions**: Action-oriented names
- ✅ **Components**: PascalCase, descriptive
- ✅ **Constants**: UPPER_SNAKE_CASE for constants

### Example
```jsx
// ❌ Bad
const s = "";
const d = useDebounce(s, 300);
const f = data.filter(x => x.n.includes(d));

// ✅ Good
const search = useControlled("");
const debouncedSearch = useDebounce(search.value, 300);
const filteredData = data.filter(item => 
  item.name.includes(debouncedSearch)
);
```

### Structure
- ✅ **Organization**: Logical file structure
- ✅ **Grouping**: Related code grouped together
- ✅ **Spacing**: Consistent spacing and indentation
- ✅ **Length**: Functions/components not too long

## Correctness (25%)

### Logic
- ✅ **Works**: Code runs without errors
- ✅ **Correct**: Produces expected results
- ✅ **Edge Cases**: Handles edge cases
- ✅ **Error Handling**: Graceful error handling

### Example
```jsx
// ✅ Good: Handles edge cases
function FilteredTable({ data }) {
  const search = useControlled("");
  const debounced = useDebounce(search.value, 300);
  
  const filtered = useMemo(() => {
    if (!debounced) return data;
    return data.filter(item => 
      item.name.toLowerCase().includes(debounced.toLowerCase())
    );
  }, [data, debounced]);
  
  if (filtered.length === 0) {
    return <div>No results found</div>;
  }
  
  return <Table data={filtered} />;
}
```

## Maintainability (20%)

### DRY Principle
- ✅ **No Duplication**: Code not repeated
- ✅ **Reusable**: Functions/components reusable
- ✅ **Abstraction**: Appropriate level of abstraction
- ✅ **Modular**: Well-separated concerns

### Example
```jsx
// ❌ Bad: Duplication
function Component1() {
  const [value, setValue] = useState("");
  const onChange = (e) => setValue(e.target.value);
  // ...
}

function Component2() {
  const [value, setValue] = useState("");
  const onChange = (e) => setValue(e.target.value);
  // ...
}

// ✅ Good: Reusable hook
function useControlled(initial) {
  const [value, setValue] = useState(initial);
  const onChange = (e) => setValue(e.target.value);
  return { value, setValue, onChange };
}
```

## Performance (15%)

### Efficiency
- ✅ **Algorithms**: Efficient algorithms
- ✅ **Memoization**: useMemo/useCallback when needed
- ✅ **Re-renders**: Minimizes unnecessary re-renders
- ✅ **Optimization**: No premature optimization

### Example
```jsx
// ✅ Good: Memoized expensive computation
const filtered = useMemo(() => 
  data.filter(item => item.name.includes(search)),
  [data, search]
);

// ✅ Good: Callback memoization
const handleClick = useCallback(() => {
  // handler
}, [dependencies]);
```

## Documentation (10%)

### Comments
- ✅ **JSDoc**: Function/component documentation
- ✅ **Complex Logic**: Comments for complex parts
- ✅ **Why, Not What**: Explains why, not what
- ✅ **Up-to-date**: Comments match code

### Example
```jsx
/**
 * Debounces a value with specified delay.
 * 
 * @template T
 * @param {T} value - Value to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {T} Debounced value
 */
export function useDebounce(value, delay) {
  // ...
}
```

## Code Quality Checklist

### Before Submitting
- [ ] Is code readable?
- [ ] Are names clear?
- [ ] Does it work correctly?
- [ ] Are edge cases handled?
- [ ] Is there duplication?
- [ ] Is it performant?
- [ ] Is it documented?
- [ ] Would I be proud of this?

### Common Issues to Avoid
- ❌ Magic numbers (use constants)
- ❌ Deep nesting (extract functions)
- ❌ Long functions (break down)
- ❌ Unclear names (be descriptive)
- ❌ No error handling (handle errors)
- ❌ No edge cases (handle empty states)

## Quality Standards

### Excellent
- Clean, readable code
- Handles all edge cases
- Well-documented
- Performant
- No duplication
- Production-ready

### Good
- Mostly clean code
- Handles most edge cases
- Some documentation
- Generally performant
- Minor duplication
- Mostly production-ready

### Needs Improvement
- Hard to read
- Missing edge cases
- No documentation
- Performance issues
- Significant duplication
- Not production-ready

## Interview Tips

1. **Write Clean Code**: Readability matters
2. **Handle Edge Cases**: Empty states, errors
3. **Avoid Duplication**: Extract reusable code
4. **Document Complex Parts**: JSDoc for functions
5. **Test Your Code**: Verify it works
6. **Refactor if Time**: Clean up before finishing

