# Component Guide

Complete reference for all seancn components.

## Layout Components

### AppShell
Top-level application frame.

```jsx
import { AppShell, Header, MainContent } from "./seancn/components";

<AppShell
  header={<Header left="Logo" right="User" />}
>
  <MainContent>
    {/* Your content */}
  </MainContent>
</AppShell>
```

**Props:**
- `header?: ReactNode` - Header component
- `children?: ReactNode` - Main content

### Header
Top navigation bar.

```jsx
<Header
  left={<div>Logo</div>}
  right={<div>Actions</div>}
/>
```

**Props:**
- `left?: ReactNode` - Left side content
- `right?: ReactNode` - Right side content

### MainContent
Scrollable main content area.

```jsx
<MainContent>
  {/* Content */}
</MainContent>
```

### PageSection
Section wrapper with spacing.

```jsx
<PageSection>
  {/* Section content */}
</PageSection>
```

### HorizontalContainer
Horizontal row layout.

```jsx
<HorizontalContainer>
  <Input />
  <Button>Search</Button>
</HorizontalContainer>
```

### VerticalContainer
Vertical stack layout.

```jsx
<VerticalContainer>
  <Input />
  <Table />
</VerticalContainer>
```

## Form Components

### Input
Text input with controlled value.

```jsx
<Input
  value={value}
  onChange={(e) => setValue(e.target.value)}
  placeholder="Enter text..."
  disabled={false}
/>
```

**Props:**
- `value: string` - Controlled value
- `onChange: (event) => void` - Change handler
- `placeholder?: string` - Placeholder text
- `disabled?: boolean` - Disabled state

### Select
Dropdown select with options.

```jsx
<Select
  options={[
    { label: "Option 1", value: "opt1" },
    { label: "Option 2", value: "opt2" },
  ]}
  value={selectedValue}
  onChange={(e) => setSelectedValue(e.target.value)}
/>
```

**Props:**
- `options: Array<{label: string, value: string}>` - Select options
- `value: string` - Selected value
- `onChange: (event) => void` - Change handler

### Checkbox
Checkbox input.

```jsx
<Checkbox
  checked={isChecked}
  onChange={(e) => setIsChecked(e.target.checked)}
/>
```

**Props:**
- `checked: boolean` - Checked state
- `onChange: (event) => void` - Change handler

### Radio
Radio button input.

```jsx
<Radio
  name="group"
  checked={selected === "option1"}
  onChange={() => setSelected("option1")}
/>
```

**Props:**
- `name: string` - Radio group name
- `checked: boolean` - Checked state
- `onChange: (event) => void` - Change handler

### Label
Form label.

```jsx
<Label>Field Name</Label>
<Label className="custom-class">Custom Label</Label>
```

**Props:**
- `children?: ReactNode` - Label text
- `className?: string` - Additional CSS classes
- `...props` - Additional label attributes (e.g., htmlFor)

## Action Components

### Button
Primary action button.

```jsx
<Button
  onClick={() => handleClick()}
  disabled={false}
  type="button"
>
  Click Me
</Button>
```

**Props:**
- `onClick?: (event) => void` - Click handler
- `disabled?: boolean` - Disabled state
- `type?: "button" | "submit" | "reset"` - Button type
- `children?: ReactNode` - Button content

## Table Components

### Table
Root table wrapper.

```jsx
<Table>
  <TableHeader>
    {/* Headers */}
  </TableHeader>
  <TableBody>
    {/* Rows */}
  </TableBody>
</Table>
```

### TableHeader
Table header section.

```jsx
<TableHeader>
  <TableRow>
    <TableHead>Column 1</TableHead>
    <TableHead>Column 2</TableHead>
  </TableRow>
</TableHeader>
```

### TableBody
Table body section.

```jsx
<TableBody>
  {data.map((item) => (
    <TableRow key={item.id}>
      <TableCell>{item.name}</TableCell>
    </TableRow>
  ))}
</TableBody>
```

### TableRow
Table row.

```jsx
<TableRow>
  <TableCell>Data</TableCell>
</TableRow>
```

### TableHead
Table header cell.

```jsx
<TableHead>Column Name</TableHead>
```

### TableCell
Table data cell.

```jsx
<TableCell>{value}</TableCell>
```

## Complete Table Example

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
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item) => (
          <TableRow key={item.id}>
            <TableCell>{item.id}</TableCell>
            <TableCell>{item.name}</TableCell>
            <TableCell>{item.status}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

