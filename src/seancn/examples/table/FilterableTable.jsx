import {
  Input,
  Select,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  HorizontalContainer,
  VerticalContainer,
} from "../../components";
import { useDebounce } from "../../hooks/useDebounce";
import { useControlled } from "../../hooks/useControlled";

/**
 * Table filtered by search + selects.
 * Uses: Input, Select, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, VerticalContainer
 * Hooks: useDebounce, useControlled
 */
export function FilterableTable() {
  const search = useControlled("");
  const category = useControlled("all");
  const debouncedSearch = useDebounce(search.value, 300);

  // Mock data - in real app, useFetch would fetch from API
  const mockData = [
    { id: 1, name: "Chair", category: "furniture", status: "active" },
    { id: 2, name: "Lamp", category: "lighting", status: "active" },
    { id: 3, name: "Table", category: "furniture", status: "inactive" },
    { id: 4, name: "Sconce", category: "lighting", status: "active" },
  ];

  const categoryOptions = [
    { label: "All Categories", value: "all" },
    { label: "Furniture", value: "furniture" },
    { label: "Lighting", value: "lighting" },
  ];

  const filteredData = mockData.filter((item) => {
    const matchesSearch =
      debouncedSearch === "" ||
      item.name.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchesCategory = category.value === "all" || item.category === category.value;
    return matchesSearch && matchesCategory;
  });

  return (
    <VerticalContainer>
      <HorizontalContainer>
        <Input
          value={search.value}
          onChange={search.onChange}
          placeholder="Search items..."
        />
        <Select
          options={categoryOptions}
          value={category.value}
          onChange={category.onChange}
        />
      </HorizontalContainer>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredData.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.id}</TableCell>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.category}</TableCell>
              <TableCell>{item.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </VerticalContainer>
  );
}

