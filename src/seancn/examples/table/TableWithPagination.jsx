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
import { useTabs } from "../../hooks/useTabs";

/**
 * Table with paging controls.
 * Uses: Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Button, HorizontalContainer
 * Hooks: useTabs
 */
export function TableWithPagination() {
  const { active: currentPage, setActive: setCurrentPage } = useTabs(0);
  const pageSize = 5;

  const mockData = Array.from({ length: 23 }, (_, i) => ({
    id: i + 1,
    name: `Item ${i + 1}`,
    category: `Category ${(i % 3) + 1}`,
  }));

  const totalPages = Math.ceil(mockData.length / pageSize);
  const startIndex = currentPage * pageSize;
  const endIndex = startIndex + pageSize;
  const pageData = mockData.slice(startIndex, endIndex);

  return (
    <VerticalContainer>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageData.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.id}</TableCell>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.category}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <HorizontalContainer className="justify-between">
        <Button
          disabled={currentPage === 0}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </Button>
        <span className="text-sm">
          Page {currentPage + 1} of {totalPages}
        </span>
        <Button
          disabled={currentPage >= totalPages - 1}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </Button>
      </HorizontalContainer>
    </VerticalContainer>
  );
}

