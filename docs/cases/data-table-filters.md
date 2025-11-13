# Business Case: Data Table with Filters

Build a complex data table with advanced filtering, sorting, and search capabilities.

## Requirements

### Core Features
1. **Data Table**
   - Display data with multiple columns
   - Support sorting by any column (ascending/descending)
   - Show sort indicators (↑ ↓)
   - Responsive column widths

2. **Advanced Filtering**
   - Text search across all columns
   - Filter by specific column values
   - Multiple filters active simultaneously
   - Clear all filters button
   - Show active filter count

3. **Column Visibility**
   - Toggle column visibility
   - Remember user preferences
   - Show/hide all columns

4. **Export Functionality**
   - Export filtered data to CSV
   - Export current page only or all filtered data

### Data Requirements
- Handle 1000+ rows efficiently
- Virtual scrolling or pagination
- Loading states for large datasets

## Mock Data

```jsx
const mockData = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", status: "Active", lastLogin: "2024-01-15" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User", status: "Inactive", lastLogin: "2024-01-10" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Moderator", status: "Active", lastLogin: "2024-01-14" },
  // ... more rows
];
```

## Implementation Guide

### Step 1: Setup State Management
```jsx
import { useControlled } from "./seancn/hooks/useControlled";
import { useDebounce } from "./seancn/hooks/useDebounce";
import { useList } from "./seancn/hooks/useList";

function DataTable({ data }) {
  const search = useControlled("");
  const debouncedSearch = useDebounce(search.value, 300);
  const { list: activeFilters, add, remove } = useList([]);
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState("asc");
  
  // Filter and sort logic
}
```

### Step 2: Implement Filtering
```jsx
function DataTable({ data }) {
  const filtered = useMemo(() => {
    let result = data;
    
    // Text search
    if (debouncedSearch) {
      result = result.filter(row => 
        Object.values(row).some(value => 
          String(value).toLowerCase().includes(debouncedSearch.toLowerCase())
        )
      );
    }
    
    // Column filters
    activeFilters.forEach(filter => {
      result = result.filter(row => row[filter.column] === filter.value);
    });
    
    return result;
  }, [data, debouncedSearch, activeFilters]);
}
```

### Step 3: Implement Sorting
```jsx
function DataTable({ data }) {
  const sorted = useMemo(() => {
    if (!sortColumn) return filtered;
    
    return [...filtered].sort((a, b) => {
      const aVal = a[sortColumn];
      const bVal = b[sortColumn];
      
      if (sortDirection === "asc") {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });
  }, [filtered, sortColumn, sortDirection]);
  
  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
  };
}
```

### Step 4: Add Filter UI
```jsx
import { Input, Select, Button, HorizontalContainer, VerticalContainer } from "./seancn/components";

function DataTable({ data }) {
  const columnFilter = useControlled("");
  const filterValue = useControlled("");
  
  const handleAddFilter = () => {
    if (columnFilter.value && filterValue.value) {
      add({ column: columnFilter.value, value: filterValue.value });
      filterValue.setValue("");
    }
  };
  
  return (
    <VerticalContainer>
      <HorizontalContainer>
        <Input
          value={search.value}
          onChange={search.onChange}
          placeholder="Search all columns..."
        />
        <Select
          options={columnOptions}
          value={columnFilter.value}
          onChange={columnFilter.onChange}
        />
        <Input
          value={filterValue.value}
          onChange={filterValue.onChange}
          placeholder="Filter value"
        />
        <Button onClick={handleAddFilter}>Add Filter</Button>
        {activeFilters.length > 0 && (
          <Button onClick={() => activeFilters.forEach((_, i) => remove(i))}>
            Clear All ({activeFilters.length})
          </Button>
        )}
      </HorizontalContainer>
      {/* Table */}
    </VerticalContainer>
  );
}
```

### Step 5: Add Sort Indicators
```jsx
function TableHead({ column, sortColumn, sortDirection, onSort, children }) {
  return (
    <TableHead>
      <div onClick={() => onSort(column)} className="cursor-pointer">
        {children}
        {sortColumn === column && (
          <span>{sortDirection === "asc" ? " ↑" : " ↓"}</span>
        )}
      </div>
    </TableHead>
  );
}
```

### Step 6: Add Export
```jsx
function DataTable({ data }) {
  const handleExport = () => {
    const csv = [
      Object.keys(sorted[0]).join(","),
      ...sorted.map(row => Object.values(row).join(","))
    ].join("\n");
    
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.csv";
    a.click();
  };
  
  return (
    <HorizontalContainer>
      <Button onClick={handleExport}>Export CSV</Button>
    </HorizontalContainer>
  );
}
```

## Advanced Features

### Column Visibility
```jsx
function DataTable({ data }) {
  const { list: visibleColumns, add, remove } = useList(
    Object.keys(data[0] || {})
  );
  
  const toggleColumn = (column) => {
    if (visibleColumns.includes(column)) {
      remove(visibleColumns.indexOf(column));
    } else {
      add(column);
    }
  };
}
```

### Pagination for Large Datasets
```jsx
import { useTabs } from "./seancn/hooks/useTabs";

function DataTable({ data }) {
  const { active: page, setActive: setPage } = useTabs(0);
  const pageSize = 50;
  const totalPages = Math.ceil(sorted.length / pageSize);
  const pageData = sorted.slice(page * pageSize, (page + 1) * pageSize);
}
```

## Evaluation Criteria

### Must Have
- ✅ Search works across all columns
- ✅ Column filters work
- ✅ Sorting works
- ✅ Table displays correctly

### Should Have
- ✅ Multiple filters work together
- ✅ Sort indicators visible
- ✅ Export functionality
- ✅ Performance with large datasets

### Nice to Have
- ✅ Column visibility toggle
- ✅ Filter persistence
- ✅ Advanced sorting (multi-column)
- ✅ Virtual scrolling

## Time Estimate

- **Basic Version**: 45-60 minutes
- **Full Features**: 90-120 minutes
- **Polished**: 120-150 minutes

## Tips

1. Start with basic table and search
2. Add filtering incrementally
3. Implement sorting next
4. Add export last
5. Optimize for performance
6. Handle edge cases (empty data, no filters)

