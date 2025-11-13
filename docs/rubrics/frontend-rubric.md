# Frontend Interview Rubric

What interviewers evaluate during frontend technical interviews.

## Code Quality (30%)

### Clean Code
- ✅ **Variables**: Clear, descriptive names
- ✅ **Functions**: Single responsibility, well-named
- ✅ **Structure**: Logical organization, easy to follow
- ✅ **Comments**: JSDoc where helpful, not excessive

### Best Practices
- ✅ **React Patterns**: Proper hooks usage, component composition
- ✅ **State Management**: Appropriate state location, minimal re-renders
- ✅ **Performance**: Memoization when needed, efficient algorithms
- ✅ **Error Handling**: Graceful error states, user feedback

### Code Example
```jsx
// ❌ Bad
const [s, setS] = useState("");
const d = useDebounce(s, 300);

// ✅ Good
const search = useControlled("");
const debouncedSearch = useDebounce(search.value, 300);
```

## Problem Solving (25%)

### Understanding Requirements
- ✅ **Clarifies**: Asks questions before coding
- ✅ **Scope**: Understands what's in/out of scope
- ✅ **Edge Cases**: Identifies and handles edge cases
- ✅ **Constraints**: Works within given constraints

### Approach
- ✅ **Planning**: Explains approach before coding
- ✅ **Breakdown**: Breaks problem into smaller parts
- ✅ **Iteration**: Builds incrementally, tests as goes
- ✅ **Adaptation**: Adjusts approach when needed

### Example Questions to Ask
- "What should happen when the search is empty?"
- "Should the table support sorting?"
- "What's the expected data format?"
- "Are there any performance requirements?"

## Implementation (25%)

### Functionality
- ✅ **Works**: Code runs without errors
- ✅ **Complete**: Implements all requirements
- ✅ **Correct**: Logic is sound, produces expected results
- ✅ **Robust**: Handles edge cases gracefully

### React Skills
- ✅ **Hooks**: Uses appropriate hooks correctly
- ✅ **Components**: Well-structured, reusable components
- ✅ **Props**: Proper prop types and usage
- ✅ **State**: Correct state management patterns

### Example Checklist
```jsx
// ✅ Good implementation
function SearchTable({ data }) {
  const search = useControlled("");
  const debounced = useDebounce(search.value, 300);
  const filtered = useMemo(() => 
    data.filter(item => item.name.includes(debounced)),
    [data, debounced]
  );
  
  return (
    <VerticalContainer>
      <Input value={search.value} onChange={search.onChange} />
      <Table data={filtered} />
    </VerticalContainer>
  );
}
```

## Communication (10%)

### Verbal Communication
- ✅ **Explains**: Describes what they're doing
- ✅ **Asks**: Seeks clarification when needed
- ✅ **Responds**: Answers questions clearly
- ✅ **Collaborates**: Works well with interviewer

### Code Communication
- ✅ **Readable**: Code is self-documenting
- ✅ **Comments**: Strategic comments where helpful
- ✅ **Naming**: Names convey intent
- ✅ **Structure**: Organization tells a story

## Time Management (10%)

### Pacing
- ✅ **Starts**: Begins coding promptly
- ✅ **Progress**: Makes steady progress
- ✅ **Prioritizes**: Focuses on core features first
- ✅ **Finishes**: Completes within time limit

### Strategy
- ✅ **MVP First**: Builds minimum viable product
- ✅ **Iterates**: Adds features incrementally
- ✅ **Trade-offs**: Makes smart trade-offs
- ✅ **Scope**: Stays within scope

## Bonus Points

### Advanced Features
- ✅ **Optimization**: Performance optimizations
- ✅ **Accessibility**: A11y considerations
- ✅ **Testing**: Unit tests or test considerations
- ✅ **Documentation**: Clear documentation

### Problem-Specific
- ✅ **Creativity**: Creative solutions
- ✅ **Elegance**: Elegant, simple solutions
- ✅ **Extensibility**: Easy to extend
- ✅ **Production-Ready**: Production-quality code

## Red Flags

### Code Quality Issues
- ❌ Unreadable code
- ❌ No error handling
- ❌ Poor naming
- ❌ No structure

### Problem Solving Issues
- ❌ Doesn't ask questions
- ❌ Doesn't plan
- ❌ Doesn't handle edge cases
- ❌ Doesn't test

### Implementation Issues
- ❌ Code doesn't work
- ❌ Incomplete implementation
- ❌ Wrong React patterns
- ❌ Performance issues

### Communication Issues
- ❌ Doesn't explain approach
- ❌ Doesn't respond to feedback
- ❌ Doesn't collaborate
- ❌ Poor code comments

## Interview Tips

1. **Start with Questions**: Clarify requirements first
2. **Explain Your Approach**: Talk through your plan
3. **Build Incrementally**: Start simple, add features
4. **Test as You Go**: Verify each piece works
5. **Handle Edge Cases**: Think about empty states, errors
6. **Optimize Later**: Get it working first, optimize second
7. **Ask for Feedback**: Check if approach is right
8. **Stay Calm**: Take breaks if needed

## Self-Evaluation Checklist

Before submitting code, ask:
- [ ] Does it work?
- [ ] Is it readable?
- [ ] Are edge cases handled?
- [ ] Is it well-structured?
- [ ] Are there any obvious bugs?
- [ ] Is it performant enough?
- [ ] Would I be proud to show this?

