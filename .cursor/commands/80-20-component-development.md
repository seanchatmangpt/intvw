# 80/20 Component Development - Focus on High-Value Features

## Purpose

This command guides agents through building React components using 80/20 thinking, focusing on the 20% of features that deliver 80% of value while maintaining quality standards.

## Workflow Overview

```
Step 1: Identify Requirements → Step 2: Prioritize Features → Step 3: Build MVP → Step 4: Add High-Value Features → Step 5: Polish
```

## Core Principle: 80/20 Rule

**The 80/20 rule**: 20% of features deliver 80% of value. Value includes quality, consistency, and maintainability - these are not optional.

**Quality-First Principle**:
- **Quality is HIGH VALUE**, not optional
- **Consistency is HIGH VALUE** - using seancn components is high value
- **Maintainability is HIGH VALUE** - clean code prevents defects
- **Prevent defects AND waste** - don't fix them later

## Step-by-Step Instructions

### Step 1: Identify Requirements

**Action**: Understand what needs to be built.

#### 1.1: Core Requirements

**Questions to ask**:
- What is the main purpose?
- What are the must-have features?
- What are the nice-to-have features?
- What are the constraints?

**Example**: Building a SearchTable component
- **Must-have**: Search input, table display, basic filtering
- **Nice-to-have**: Sorting, pagination, export
- **Constraints**: 60-minute interview, use seancn components

#### 1.2: Break Down Features

**Action**: List all possible features, then prioritize.

**Feature list**:
1. Search input with debouncing
2. Table with data display
3. Category filter
4. Status filter
5. Sorting by columns
6. Pagination
7. Export to CSV
8. Row selection
9. Bulk actions

---

### Step 2: Prioritize Features (80/20)

**Action**: Identify the 20% of features that deliver 80% of value.

#### 2.1: 80/20 Matrix

**High Impact, High Value (Do First - 20% that delivers 80%)**:
1. Search input with debouncing - Core functionality
2. Table with data display - Core functionality
3. Basic filtering - Core functionality

**High Impact, Medium Value (Do if Time)**:
4. Sorting - Adds significant value
5. Pagination - Important for large datasets

**Low Impact, High Value (Foundation Work)**:
6. Clean code structure - Maintainability
7. Error handling - Quality

**Low Impact, Low Value (Skip)**:
8. Export to CSV - Nice but not critical
9. Row selection - Can add later
10. Bulk actions - Can add later

#### 2.2: Feature Priority List

**MVP (Must Have)**:
- [ ] Search input
- [ ] Table display
- [ ] Basic filtering

**V1 (Should Have)**:
- [ ] Sorting
- [ ] Pagination

**V2 (Nice to Have)**:
- [ ] Export
- [ ] Selection
- [ ] Bulk actions

---

### Step 3: Build MVP

**Action**: Build the minimum viable product with core features.

#### 3.1: Setup Structure

```jsx
import { Input, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, VerticalContainer } from "./seancn/components";
import { useControlled } from "./seancn/hooks/useControlled";
import { useDebounce } from "./seancn/hooks/useDebounce";

function SearchTable({ data }) {
  // Core state
  const search = useControlled("");
  const debouncedSearch = useDebounce(search.value, 300);
  
  // Filter logic
  const filtered = data.filter(item => 
    item.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );
  
  return (
    <VerticalContainer>
      <Input
        value={search.value}
        onChange={search.onChange}
        placeholder="Search..."
      />
      <Table>
        {/* Table content */}
      </Table>
    </VerticalContainer>
  );
}
```

#### 3.2: Implement Core Features

**Priority order**:
1. **Search input** - Get basic search working
2. **Table display** - Show filtered data
3. **Basic filtering** - Add category filter

**Checklist**:
- [ ] Search works
- [ ] Table displays data
- [ ] Filtering works
- [ ] Edge cases handled (empty results)

---

### Step 4: Add High-Value Features

**Action**: Add features that provide significant value.

#### 4.1: Add Sorting

**Value**: High - Makes table much more useful

```jsx
const [sortColumn, setSortColumn] = useState(null);
const [sortDirection, setSortDirection] = useState("asc");

const sorted = useMemo(() => {
  if (!sortColumn) return filtered;
  return [...filtered].sort((a, b) => {
    // Sort logic
  });
}, [filtered, sortColumn, sortDirection]);
```

#### 4.2: Add Pagination

**Value**: High - Essential for large datasets

```jsx
import { useTabs } from "./seancn/hooks/useTabs";

const { active: page, setActive: setPage } = useTabs(0);
const pageSize = 10;
const pageData = sorted.slice(page * pageSize, (page + 1) * pageSize);
```

---

### Step 5: Polish

**Action**: Add finishing touches if time allows.

#### 5.1: Error Handling

**Value**: High - Prevents crashes

```jsx
if (!data || data.length === 0) {
  return <div>No data available</div>;
}

if (filtered.length === 0) {
  return <div>No results found</div>;
}
```

#### 5.2: Loading States

**Value**: Medium - Better UX

```jsx
if (loading) {
  return <div>Loading...</div>;
}
```

#### 5.3: Code Quality

**Value**: High - Maintainability

- Clean variable names
- Proper JSDoc comments
- Consistent formatting
- No duplication

---

## Example: Complete Component Development

### Requirements
Build a ProductTable component:
- Display products in table
- Search by name
- Filter by category
- Sort by price
- Pagination

### 80/20 Prioritization

**MVP (20% - 80% value)**:
1. Table display
2. Search by name
3. Filter by category

**V1 (Additional value)**:
4. Sort by price
5. Pagination

**V2 (Nice to have)**:
6. Export
7. Selection

### Implementation Timeline

**0-20 min**: MVP
- Table structure
- Search input
- Basic filtering

**20-40 min**: V1
- Sorting
- Pagination

**40-60 min**: Polish
- Error handling
- Loading states
- Code cleanup

---

## Best Practices

1. **Start with MVP** - Get core working first
2. **Prioritize by value** - Focus on high-impact features
3. **Maintain quality** - Quality is not optional
4. **Iterate quickly** - Add features incrementally
5. **Test as you go** - Verify each feature works
6. **Handle edge cases** - Empty states, errors
7. **Keep it simple** - Don't over-engineer

## Documentation References

- **[Component Guide](../../docs/usage/component-guide.md)**
- **[Patterns Guide](../../docs/usage/patterns-guide.md)**
- **[Code Quality Rubric](../../docs/rubrics/code-quality-rubric.md)**

## Quick Reference

```jsx
// MVP Structure
function Component({ data }) {
  // Core state (20% - 80% value)
  const search = useControlled("");
  const debounced = useDebounce(search.value, 300);
  
  // Core logic
  const filtered = data.filter(/* ... */);
  
  // Core UI
  return (
    <VerticalContainer>
      <Input value={search.value} onChange={search.onChange} />
      <Table>{/* ... */}</Table>
    </VerticalContainer>
  );
}
```

