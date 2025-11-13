import { render, screen } from '@testing-library/react';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from './table';

describe('Table', () => {
  describe('Table_Render', () => {
    it('renders in DOM with table role', () => {
      render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Cell</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      
      const table = screen.getByRole('table');
      expect(table).toBeInTheDocument();
    });
  });

  describe('Table_HeaderStructure', () => {
    it('header row exists and header cells render with columnheader role', () => {
      render(
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Header 1</TableHead>
              <TableHead>Header 2</TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      );
      
      const headers = screen.getAllByRole('columnheader');
      expect(headers).toHaveLength(2);
      expect(headers[0]).toHaveTextContent('Header 1');
      expect(headers[1]).toHaveTextContent('Header 2');
    });
  });

  describe('Table_RowAndCellRender', () => {
    it('rows and cells render correctly', () => {
      render(
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Cell 1</TableCell>
              <TableCell>Cell 2</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Cell 3</TableCell>
              <TableCell>Cell 4</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
      
      const cells = screen.getAllByRole('cell');
      expect(cells).toHaveLength(4);
      expect(cells[0]).toHaveTextContent('Cell 1');
      expect(cells[1]).toHaveTextContent('Cell 2');
      expect(cells[2]).toHaveTextContent('Cell 3');
      expect(cells[3]).toHaveTextContent('Cell 4');
    });
  });
});

