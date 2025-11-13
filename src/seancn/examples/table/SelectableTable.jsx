import {
  Checkbox,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  VerticalContainer,
} from "../../components";
import { useList } from "../../hooks/useList";

/**
 * Table with row selection checkboxes.
 * Uses: Checkbox, Table, TableHeader, TableBody, TableRow, TableHead, TableCell
 * Hooks: useList
 */
export function SelectableTable() {
  const { list: selectedIds, add, remove } = useList([]);

  const mockData = [
    { id: 1, name: "Item 1", category: "A" },
    { id: 2, name: "Item 2", category: "B" },
    { id: 3, name: "Item 3", category: "A" },
    { id: 4, name: "Item 4", category: "C" },
  ];

  const toggleSelection = (id) => {
    if (selectedIds.includes(id)) {
      remove(selectedIds.indexOf(id));
    } else {
      add(id);
    }
  };

  const toggleAll = () => {
    if (selectedIds.length === mockData.length) {
      selectedIds.forEach((id) => {
        const index = selectedIds.indexOf(id);
        if (index !== -1) remove(index);
      });
    } else {
      mockData.forEach((item) => {
        if (!selectedIds.includes(item.id)) {
          add(item.id);
        }
      });
    }
  };

  const allSelected = selectedIds.length === mockData.length;

  return (
    <VerticalContainer>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox checked={allSelected} onChange={toggleAll} />
            </TableHead>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockData.map((item) => (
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
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="text-sm">
        Selected: {selectedIds.length} of {mockData.length}
      </div>
    </VerticalContainer>
  );
}

