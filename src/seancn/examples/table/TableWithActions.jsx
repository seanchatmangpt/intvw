import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Button,
  HorizontalContainer,
  VerticalContainer,
} from "../../components";

/**
 * Table with per-row actions.
 * Uses: Table, Button, HorizontalContainer
 */
export function TableWithActions() {
  const mockData = [
    { id: 1, name: "Item 1", status: "active" },
    { id: 2, name: "Item 2", status: "pending" },
    { id: 3, name: "Item 3", status: "active" },
  ];

  const handleEdit = () => {
    // Handle edit action
  };

  const handleDelete = () => {
    // Handle delete action
  };

  return (
    <VerticalContainer>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockData.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.id}</TableCell>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.status}</TableCell>
              <TableCell>
                <HorizontalContainer>
                  <Button onClick={() => handleEdit(item.id)}>Edit</Button>
                  <Button onClick={() => handleDelete(item.id)}>Delete</Button>
                </HorizontalContainer>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </VerticalContainer>
  );
}

