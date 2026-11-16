/**
 * @module Table
 * @description Compound table component. Use TableHeader/TableBody/TableRow/TableHead/TableCell.
 * @typedef {Object} ChildrenProp
 * @property {React.ReactNode} [children] - Table content
 * @example
 * function DataTable({ data }) {
 *   return (
 *     <Table>
 *       <TableHeader>
 *         <TableRow><TableHead>Name</TableHead></TableRow>
 *       </TableHeader>
 *       <TableBody>
 *         {data.map((user) => (
 *           <TableRow key={user.id}><TableCell>{user.name}</TableCell></TableRow>
 *         ))}
 *       </TableBody>
 *     </Table>
 *   );
 * }
 * @param {ChildrenProp} props
 */
export function Table(props) {
  const { children } = props;
  return (
    <table className="w-full border border-collapse">
      {children}
    </table>
  );
}

/**
 * @module TableHeader
 * @description Table header section. Use inside Table, contains TableRow with TableHead.
 * @param {ChildrenProp} props
 */
export function TableHeader(props) {
  const { children } = props;
  return <thead>{children}</thead>;
}

/**
 * @module TableBody
 * @description Table body section. Use inside Table, contains TableRow with TableCell.
 * @param {ChildrenProp} props
 */
export function TableBody(props) {
  const { children } = props;
  return <tbody>{children}</tbody>;
}

/**
 * @module TableRow
 * @description Table row with hover state. Use in TableHeader (with TableHead) or TableBody (with TableCell).
 * @param {ChildrenProp} props
 */
export function TableRow(props) {
  const { children } = props;
  return (
    <tr className="border-b hover:bg-gray-50">
      {children}
    </tr>
  );
}

/**
 * @module TableHead
 * @description Table header cell with bold styling. Use in TableRow inside TableHeader.
 * @param {ChildrenProp} props
 */
export function TableHead(props) {
  const { children } = props;
  return (
    <th className="px-3 py-2 text-sm text-left bg-gray-100">
      {children}
    </th>
  );
}

/**
 * @module TableCell
 * @description Table data cell. Use in TableRow inside TableBody.
 * @param {ChildrenProp} props
 */
export function TableCell(props) {
  const { children } = props;
  return (
    <td className="px-3 py-2 text-sm">
      {children}
    </td>
  );
}
