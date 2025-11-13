# Common Pitfalls

Mistakes to avoid during frontend interviews.

## Code Quality Issues

### Poor Naming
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

### No Error Handling
```jsx
// ❌ Bad
function Component({ data }) {
  return <Table data={data} />;
}

// ✅ Good
function Component({ data }) {
  if (!data) return <div>Loading...</div>;
  if (data.length === 0) return <div>No data</div>;
  return <Table data={data} />;
}
```

### Ignoring Edge Cases
```jsx
// ❌ Bad
function SearchResults({ results }) {
  return results.map(r => <Result key={r.id} data={r} />);
}

// ✅ Good
function SearchResults({ results }) {
  if (!results) return <div>Loading...</div>;
  if (results.length === 0) return <div>No results found</div>;
  return results.map(r => <Result key={r.id} data={r} />);
}
```

## Process Issues

### Not Asking Questions
- ❌ Starting to code immediately
- ❌ Making assumptions
- ❌ Not clarifying requirements

**Fix**: Always ask questions first
- "What should happen when X?"
- "Are there any constraints?"
- "What's the expected data format?"

### Not Planning
- ❌ Jumping into code
- ❌ No structure
- ❌ No approach

**Fix**: Plan before coding
- Explain your approach
- Break down the problem
- Identify key components

### Not Testing
- ❌ Code doesn't work
- ❌ Bugs not caught
- ❌ Edge cases missed

**Fix**: Test as you go
- Verify each piece works
- Test edge cases
- Fix bugs immediately

## React-Specific Issues

### Wrong Hook Usage
```jsx
// ❌ Bad: Using useState for controlled input
const [value, setValue] = useState("");
<Input value={value} onChange={(e) => setValue(e.target.value)} />

// ✅ Good: Using useControlled
const input = useControlled("");
<Input value={input.value} onChange={input.onChange} />
```

### Missing Dependencies
```jsx
// ❌ Bad: Missing dependencies
useEffect(() => {
  fetchData(search);
}, []); // Missing search

// ✅ Good: Correct dependencies
useEffect(() => {
  fetchData(search);
}, [search]);
```

### Unnecessary Re-renders
```jsx
// ❌ Bad: Recomputes on every render
function Component({ data, search }) {
  const filtered = data.filter(item => item.name.includes(search));
  return <Table data={filtered} />;
}

// ✅ Good: Memoized
function Component({ data, search }) {
  const filtered = useMemo(() => 
    data.filter(item => item.name.includes(search)),
    [data, search]
  );
  return <Table data={filtered} />;
}
```

## Performance Issues

### No Debouncing
```jsx
// ❌ Bad: API call on every keystroke
function Search() {
  const [search, setSearch] = useState("");
  useEffect(() => {
    fetchAPI(search); // Called too often
  }, [search]);
}

// ✅ Good: Debounced
function Search() {
  const search = useControlled("");
  const debounced = useDebounce(search.value, 300);
  useEffect(() => {
    fetchAPI(debounced);
  }, [debounced]);
}
```

### Inefficient Filtering
```jsx
// ❌ Bad: Filters on every render
function Component({ data, filters }) {
  const filtered = data.filter(/* complex filter */);
  return <Table data={filtered} />;
}

// ✅ Good: Memoized
function Component({ data, filters }) {
  const filtered = useMemo(() => 
    data.filter(/* complex filter */),
    [data, filters]
  );
  return <Table data={filtered} />;
}
```

## Communication Issues

### Not Explaining
- ❌ Silent coding
- ❌ No explanation
- ❌ Hard to follow

**Fix**: Think aloud
- Explain your approach
- Describe what you're doing
- Discuss decisions

### Not Responding to Feedback
- ❌ Ignoring suggestions
- ❌ Defensive
- ❌ Not adapting

**Fix**: Be open
- Listen to feedback
- Ask for clarification
- Adapt your approach

## How to Avoid Pitfalls

### Before Coding
1. Ask questions
2. Plan your approach
3. Understand requirements
4. Identify edge cases

### While Coding
1. Write clean code
2. Test as you go
3. Handle errors
4. Think about edge cases

### After Coding
1. Review your code
2. Test edge cases
3. Check for bugs
4. Clean up if time

## Quick Checklist

Before submitting:
- [ ] Does it work?
- [ ] Are edge cases handled?
- [ ] Is code readable?
- [ ] Are there any bugs?
- [ ] Is it performant?
- [ ] Is it well-structured?

