# Quick Start Guide

Get up and running with seancn in 5 minutes.

## Installation

seancn is already set up in this project. Just import and use:

```jsx
import { Button, Input, Table } from "./seancn/components";
```

## Basic Example

```jsx
import { Button, Input, HorizontalContainer } from "./seancn/components";
import { useControlled } from "./seancn/hooks/useControlled";

function MyComponent() {
  const search = useControlled("");
  
  return (
    <HorizontalContainer>
      <Input
        value={search.value}
        onChange={search.onChange}
        placeholder="Search..."
      />
      <Button onClick={() => console.log(search.value)}>
        Search
      </Button>
    </HorizontalContainer>
  );
}
```

## Common Patterns

### Debounced Search
```jsx
import { useEffect } from "react";
import { Input } from "./seancn/components";
import { useControlled } from "./seancn/hooks/useControlled";
import { useDebounce } from "./seancn/hooks/useDebounce";

function SearchComponent() {
  const input = useControlled("");
  const debounced = useDebounce(input.value, 300);
  
  // Use debounced value for API calls
  useEffect(() => {
    if (debounced) {
      // Make API call
    }
  }, [debounced]);
  
  return <Input value={input.value} onChange={input.onChange} />;
}
```

### Table with Data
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

### Form with Validation
```jsx
import { Input, Select, Button, VerticalContainer } from "./seancn/components";
import { useControlled } from "./seancn/hooks/useControlled";

function MyForm() {
  const name = useControlled("");
  const category = useControlled("");
  
  const handleSubmit = () => {
    // Validate and submit
  };
  
  return (
    <VerticalContainer>
      <Input
        value={name.value}
        onChange={name.onChange}
        placeholder="Name"
      />
      <Select
        options={[
          { label: "Option 1", value: "opt1" },
          { label: "Option 2", value: "opt2" },
        ]}
        value={category.value}
        onChange={category.onChange}
      />
      <Button onClick={handleSubmit}>Submit</Button>
    </VerticalContainer>
  );
}
```

## Next Steps

- Read the [Component Guide](./component-guide.md) for detailed API docs
- Check [Patterns Guide](./patterns-guide.md) for common use cases
- Review [Example Components](../../src/seancn/examples/) for real implementations

