# Patterns Guide

Common UI patterns and how to implement them with seancn.

## Search Patterns

### Basic Search Bar
```jsx
import { Input, Button, HorizontalContainer } from "./seancn/components";
import { useControlled } from "./seancn/hooks/useControlled";

function SearchBar() {
  const search = useControlled("");
  
  return (
    <HorizontalContainer>
      <Input
        value={search.value}
        onChange={search.onChange}
        placeholder="Search..."
      />
      <Button onClick={() => handleSearch(search.value)}>
        Search
      </Button>
    </HorizontalContainer>
  );
}
```

### Debounced Search
```jsx
import { Input } from "./seancn/components";
import { useControlled } from "./seancn/hooks/useControlled";
import { useDebounce } from "./seancn/hooks/useDebounce";

function DebouncedSearch() {
  const input = useControlled("");
  const debounced = useDebounce(input.value, 300);
  
  useEffect(() => {
    if (debounced) {
      // Make API call
      fetchResults(debounced);
    }
  }, [debounced]);
  
  return <Input value={input.value} onChange={input.onChange} />;
}
```

### Search with Filters
```jsx
import { Input, Select, Checkbox, HorizontalContainer, VerticalContainer } from "./seancn/components";
import { useControlled } from "./seancn/hooks/useControlled";
import { useList } from "./seancn/hooks/useList";

function SearchWithFilters() {
  const search = useControlled("");
  const category = useControlled("all");
  const { list: filters, add, remove } = useList([]);
  
  return (
    <VerticalContainer>
      <HorizontalContainer>
        <Input value={search.value} onChange={search.onChange} />
        <Select
          options={categoryOptions}
          value={category.value}
          onChange={category.onChange}
        />
      </HorizontalContainer>
      <HorizontalContainer>
        {filterOptions.map((filter) => (
          <Checkbox
            key={filter.id}
            checked={filters.includes(filter.id)}
            onChange={(e) => {
              if (e.target.checked) add(filter.id);
              else remove(filters.indexOf(filter.id));
            }}
          />
        ))}
      </HorizontalContainer>
    </VerticalContainer>
  );
}
```

## Table Patterns

### Basic Data Table
```jsx
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "./seancn/components";

function DataTable({ data }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item) => (
          <TableRow key={item.id}>
            <TableCell>{item.id}</TableCell>
            <TableCell>{item.name}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

### Filterable Table
```jsx
function FilterableTable({ data }) {
  const search = useControlled("");
  const category = useControlled("all");
  const debounced = useDebounce(search.value, 300);
  
  const filtered = data.filter(item => {
    const matchesSearch = item.name.includes(debounced);
    const matchesCategory = category.value === "all" || item.category === category.value;
    return matchesSearch && matchesCategory;
  });
  
  return (
    <VerticalContainer>
      <HorizontalContainer>
        <Input value={search.value} onChange={search.onChange} />
        <Select
          options={categoryOptions}
          value={category.value}
          onChange={category.onChange}
        />
      </HorizontalContainer>
      <Table>{/* ... */}</Table>
    </VerticalContainer>
  );
}
```

### Selectable Table
```jsx
function SelectableTable({ data }) {
  const { list: selected, add, remove } = useList([]);
  
  const toggleSelection = (id) => {
    if (selected.includes(id)) {
      remove(selected.indexOf(id));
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
              checked={selected.length === data.length}
              onChange={toggleAll}
            />
          </TableHead>
          {/* ... */}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item) => (
          <TableRow key={item.id}>
            <TableCell>
              <Checkbox
                checked={selected.includes(item.id)}
                onChange={() => toggleSelection(item.id)}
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

### Table with Pagination
```jsx
function PaginatedTable({ data }) {
  const { active: page, setActive: setPage } = useTabs(0);
  const pageSize = 10;
  const totalPages = Math.ceil(data.length / pageSize);
  const pageData = data.slice(page * pageSize, (page + 1) * pageSize);
  
  return (
    <VerticalContainer>
      <Table>{/* ... */}</Table>
      <HorizontalContainer className="justify-between">
        <Button
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </Button>
        <span>Page {page + 1} of {totalPages}</span>
        <Button
          disabled={page >= totalPages - 1}
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>
      </HorizontalContainer>
    </VerticalContainer>
  );
}
```

## Form Patterns

### Simple Form
```jsx
function SimpleForm() {
  const name = useControlled("");
  const email = useControlled("");
  
  const handleSubmit = () => {
    // Validate and submit
    if (name.value && email.value) {
      submitForm({ name: name.value, email: email.value });
    }
  };
  
  return (
    <VerticalContainer>
      <Input
        value={name.value}
        onChange={name.onChange}
        placeholder="Name"
      />
      <Input
        value={email.value}
        onChange={email.onChange}
        placeholder="Email"
      />
      <Button onClick={handleSubmit}>Submit</Button>
    </VerticalContainer>
  );
}
```

### Dynamic List Form
```jsx
function DynamicListForm() {
  const newItem = useControlled("");
  const { list: items, add, remove } = useList([]);
  
  return (
    <VerticalContainer>
      <HorizontalContainer>
        <Input
          value={newItem.value}
          onChange={newItem.onChange}
          placeholder="Add item"
        />
        <Button onClick={() => {
          add(newItem.value);
          newItem.setValue("");
        }}>
          Add
        </Button>
      </HorizontalContainer>
      {items.map((item, index) => (
        <HorizontalContainer key={index}>
          <Input value={item} disabled />
          <Button onClick={() => remove(index)}>Remove</Button>
        </HorizontalContainer>
      ))}
    </VerticalContainer>
  );
}
```

### Form with Validation
```jsx
function ValidatedForm() {
  const email = useControlled("");
  const [error, setError] = useState("");
  
  const validateEmail = (value) => {
    if (!value.includes("@")) {
      setError("Invalid email");
      return false;
    }
    setError("");
    return true;
  };
  
  const handleSubmit = () => {
    if (validateEmail(email.value)) {
      // Submit
    }
  };
  
  return (
    <VerticalContainer>
      <Input
        value={email.value}
        onChange={(e) => {
          email.onChange(e);
          if (error) validateEmail(e.target.value);
        }}
        placeholder="Email"
      />
      {error && <div className="text-sm text-red-600">{error}</div>}
      <Button onClick={handleSubmit}>Submit</Button>
    </VerticalContainer>
  );
}
```

## Layout Patterns

### App Shell
```jsx
function App() {
  return (
    <AppShell
      header={
        <Header
          left={<div>Logo</div>}
          right={<div>User Menu</div>}
        />
      }
    >
      <MainContent>
        <PageSection>
          {/* Page content */}
        </PageSection>
      </MainContent>
    </AppShell>
  );
}
```

### Two Column Layout
```jsx
function TwoColumnLayout() {
  return (
    <HorizontalContainer className="gap-4">
      <div className="flex-1">
        {/* Left column */}
      </div>
      <div className="flex-1">
        {/* Right column */}
      </div>
    </HorizontalContainer>
  );
}
```

### Toolbar Pattern
```jsx
function Toolbar() {
  return (
    <HorizontalContainer className="justify-between">
      <div className="flex items-center gap-2">
        <Button>New</Button>
        <Button>Edit</Button>
      </div>
      <div className="flex items-center gap-2">
        <Button>Export</Button>
        <Button>Settings</Button>
      </div>
    </HorizontalContainer>
  );
}
```

## Advanced Patterns

### Real-time Search with API
```jsx
function RealtimeSearch() {
  const input = useControlled("");
  const debounced = useDebounce(input.value, 300);
  const { data, loading, error } = useFetch(
    debounced ? `/api/search?q=${debounced}` : null
  );
  
  return (
    <div>
      <Input value={input.value} onChange={input.onChange} />
      {loading && <div>Loading...</div>}
      {error && <div>Error: {error.message}</div>}
      {data && <Results data={data} />}
    </div>
  );
}
```

### Multi-step Form
```jsx
function MultiStepForm() {
  const { active: step, setActive: setStep } = useTabs(0);
  const formData = {
    step1: useControlled(""),
    step2: useControlled(""),
    step3: useControlled(""),
  };
  
  return (
    <div>
      {step === 0 && <Step1 data={formData.step1} />}
      {step === 1 && <Step2 data={formData.step2} />}
      {step === 2 && <Step3 data={formData.step3} />}
      <Button onClick={() => setStep(step + 1)}>Next</Button>
    </div>
  );
}
```

