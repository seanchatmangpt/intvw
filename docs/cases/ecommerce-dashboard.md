# Business Case: E-commerce Dashboard

Build a product management dashboard for an e-commerce platform.

## Requirements

### Core Features
1. **Product List Table**
   - Display products with: ID, Name, Price, Category, Stock, Status
   - Support sorting by any column
   - Support filtering by category and status
   - Show 10 items per page with pagination

2. **Search Functionality**
   - Real-time search by product name
   - Debounced search (300ms delay)
   - Search across all product fields

3. **Bulk Actions**
   - Select multiple products with checkboxes
   - Bulk delete selected products
   - Bulk status update (active/inactive)

4. **Product Actions**
   - Edit button per row
   - Delete button per row
   - View details button per row

### Layout Requirements
- Header with app title and user menu
- Main content area with filters and table
- Responsive design (works on different screen sizes)

## Mock Data

```jsx
const mockProducts = [
  { id: 1, name: "Wireless Headphones", price: 99.99, category: "Electronics", stock: 50, status: "active" },
  { id: 2, name: "Coffee Maker", price: 79.99, category: "Appliances", stock: 30, status: "active" },
  { id: 3, name: "Desk Chair", price: 199.99, category: "Furniture", stock: 0, status: "inactive" },
  { id: 4, name: "Laptop Stand", price: 49.99, category: "Accessories", stock: 100, status: "active" },
  { id: 5, name: "Monitor", price: 299.99, category: "Electronics", stock: 25, status: "active" },
  // ... more products
];
```

## Implementation Guide

### Step 1: Setup Layout
```jsx
import { AppShell, Header, MainContent, VerticalContainer } from "./seancn/components";

function Dashboard() {
  return (
    <AppShell
      header={<Header left="E-commerce Dashboard" right="User" />}
    >
      <MainContent>
        <VerticalContainer>
          {/* Search and filters */}
          {/* Table */}
        </VerticalContainer>
      </MainContent>
    </AppShell>
  );
}
```

### Step 2: Add Search and Filters
```jsx
import { Input, Select, HorizontalContainer } from "./seancn/components";
import { useControlled } from "./seancn/hooks/useControlled";
import { useDebounce } from "./seancn/hooks/useDebounce";

function Dashboard() {
  const search = useControlled("");
  const category = useControlled("all");
  const status = useControlled("all");
  const debouncedSearch = useDebounce(search.value, 300);
  
  // Filter logic
  const filtered = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchesCategory = category.value === "all" || product.category === category.value;
    const matchesStatus = status.value === "all" || product.status === status.value;
    return matchesSearch && matchesCategory && matchesStatus;
  });
  
  return (
    <HorizontalContainer>
      <Input value={search.value} onChange={search.onChange} placeholder="Search products..." />
      <Select options={categoryOptions} value={category.value} onChange={category.onChange} />
      <Select options={statusOptions} value={status.value} onChange={status.onChange} />
    </HorizontalContainer>
  );
}
```

### Step 3: Add Table with Selection
```jsx
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Checkbox } from "./seancn/components";
import { useList } from "./seancn/hooks/useList";

function Dashboard() {
  const { list: selectedIds, add, remove } = useList([]);
  
  const toggleSelection = (id) => {
    if (selectedIds.includes(id)) {
      remove(selectedIds.indexOf(id));
    } else {
      add(id);
    }
  };
  
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>
            <Checkbox
              checked={selectedIds.length === filtered.length}
              onChange={toggleAll}
            />
          </TableHead>
          <TableHead>ID</TableHead>
          <TableHead>Name</TableHead>
          {/* ... */}
        </TableRow>
      </TableHeader>
      <TableBody>
        {filtered.map(product => (
          <TableRow key={product.id}>
            <TableCell>
              <Checkbox
                checked={selectedIds.includes(product.id)}
                onChange={() => toggleSelection(product.id)}
              />
            </TableCell>
            {/* ... */}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

### Step 4: Add Pagination
```jsx
import { useTabs } from "./seancn/hooks/useTabs";
import { Button, HorizontalContainer } from "./seancn/components";

function Dashboard() {
  const { active: page, setActive: setPage } = useTabs(0);
  const pageSize = 10;
  const totalPages = Math.ceil(filtered.length / pageSize);
  const pageData = filtered.slice(page * pageSize, (page + 1) * pageSize);
  
  return (
    <>
      <Table data={pageData} />
      <HorizontalContainer className="justify-between">
        <Button disabled={page === 0} onClick={() => setPage(page - 1)}>
          Previous
        </Button>
        <span>Page {page + 1} of {totalPages}</span>
        <Button disabled={page >= totalPages - 1} onClick={() => setPage(page + 1)}>
          Next
        </Button>
      </HorizontalContainer>
    </>
  );
}
```

### Step 5: Add Bulk Actions
```jsx
import { Button, HorizontalContainer } from "./seancn/components";

function Dashboard() {
  const handleBulkDelete = () => {
    // Delete selected products
    const remaining = products.filter(p => !selectedIds.includes(p.id));
    setProducts(remaining);
    selectedIds.forEach(id => remove(selectedIds.indexOf(id)));
  };
  
  return (
    <HorizontalContainer>
      {selectedIds.length > 0 && (
        <>
          <Button onClick={handleBulkDelete}>
            Delete Selected ({selectedIds.length})
          </Button>
          <Button onClick={handleBulkStatusUpdate}>
            Update Status
          </Button>
        </>
      )}
    </HorizontalContainer>
  );
}
```

## Evaluation Criteria

### Must Have
- ✅ Search functionality works
- ✅ Filters work correctly
- ✅ Table displays data
- ✅ Pagination works
- ✅ Selection works

### Should Have
- ✅ Bulk actions work
- ✅ Sorting works
- ✅ Clean code structure
- ✅ Error handling

### Nice to Have
- ✅ Loading states
- ✅ Empty states
- ✅ Optimizations
- ✅ Accessibility

## Time Estimate

- **Basic Version**: 30-45 minutes
- **Full Features**: 60-90 minutes
- **Polished**: 90-120 minutes

## Tips

1. Start with layout and basic table
2. Add search and filters
3. Add selection and pagination
4. Add bulk actions last
5. Handle edge cases (empty results, no selection)
6. Test as you build

