import {
  Input,
  Select,
  Checkbox,
  Radio,
  Button,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  HorizontalContainer,
  VerticalContainer,
} from "../../../components";
import { useDebounce } from "../../../hooks/useDebounce";
import { useList } from "../../../hooks/useList";
import { useControlled } from "../../../hooks/useControlled";

/**
 * Complete table reference: search, filters, selection, sorting, and actions.
 * Uses: Input, Select, Checkbox, Radio, Button, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, HorizontalContainer, VerticalContainer
 * Hooks: useDebounce, useList, useControlled
 */
export function FullTable() {
  const search = useControlled("");
  const category = useControlled("all");
  const sortBy = useControlled("name");
  const debouncedSearch = useDebounce(search.value, 300);

  const { list: selectedIds, add, remove } = useList([]);

  const mockData = [
    { id: 1, name: "Chair", category: "furniture", status: "active", price: 100 },
    { id: 2, name: "Lamp", category: "lighting", status: "active", price: 50 },
    { id: 3, name: "Table", category: "furniture", status: "pending", price: 200 },
    { id: 4, name: "Sconce", category: "lighting", status: "active", price: 75 },
  ];

  const categoryOptions = [
    { label: "All Categories", value: "all" },
    { label: "Furniture", value: "furniture" },
    { label: "Lighting", value: "lighting" },
  ];

  const sortOptions = [
    { value: "name", label: "Name" },
    { value: "price", label: "Price" },
    { value: "status", label: "Status" },
  ];

  const filteredAndSorted = mockData
    .filter((item) => {
      const matchesSearch =
        debouncedSearch === "" ||
        item.name.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchesCategory = category.value === "all" || item.category === category.value;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy.value === "name") return a.name.localeCompare(b.name);
      if (sortBy.value === "price") return a.price - b.price;
      return a.status.localeCompare(b.status);
    });

  const toggleSelection = (id) => {
    if (selectedIds.includes(id)) {
      remove(selectedIds.indexOf(id));
    } else {
      add(id);
    }
  };

  return (
    <VerticalContainer className="gap-6">
      <HorizontalContainer>
        <Input
          value={search.value}
          onChange={search.onChange}
          placeholder="Search..."
        />
        <Select
          options={categoryOptions}
          value={category.value}
          onChange={category.onChange}
        />
        <Button onClick={() => {}}>Export</Button>
      </HorizontalContainer>

      <HorizontalContainer>
        <span className="text-sm">Sort by:</span>
        {sortOptions.map((option) => (
          <div key={option.value} className="flex items-center gap-2">
            <Radio
              name="sortBy"
              checked={sortBy.value === option.value}
              onChange={() => sortBy.setValue(option.value)}
            />
            <span className="text-sm">{option.label}</span>
          </div>
        ))}
      </HorizontalContainer>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox
                checked={selectedIds.length === filteredAndSorted.length}
                onChange={() => {
                  if (selectedIds.length === filteredAndSorted.length) {
                    selectedIds.forEach((id) => {
                      const index = selectedIds.indexOf(id);
                      if (index !== -1) remove(index);
                    });
                  } else {
                    filteredAndSorted.forEach((item) => {
                      if (!selectedIds.includes(item.id)) {
                        add(item.id);
                      }
                    });
                  }
                }}
              />
            </TableHead>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredAndSorted.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <Checkbox
                  checked={selectedIds.includes(item.id)}
                  onChange={() => toggleSelection(item.id)}
                />
              </TableCell>
              <TableCell>{item.id}</TableCell>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.category}</TableCell>
              <TableCell>{item.status}</TableCell>
              <TableCell>${item.price}</TableCell>
              <TableCell>
                <HorizontalContainer>
                  <Button onClick={() => {}}>Edit</Button>
                  <Button onClick={() => {}}>Delete</Button>
                </HorizontalContainer>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </VerticalContainer>
  );
}

