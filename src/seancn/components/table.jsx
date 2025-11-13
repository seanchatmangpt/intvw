/**
 * @typedef {Object} ChildrenProp
 * @property {React.ReactNode} [children]
 */

/**
 * =========================
 * TABLE COMPOUND COMPONENTS
 * =========================
 * <Table>
 *   <TableHeader>
 *     <TableRow>
 *       <TableHead>...</TableHead>
 *     </TableRow>
 *   </TableHeader>
 *   <TableBody>
 *     <TableRow>
 *       <TableCell>...</TableCell>
 *     </TableRow>
 *   </TableBody>
 * </Table>
 */

/**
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
 * @param {ChildrenProp} props
 */
export function TableHeader(props) {
  const { children } = props;
  return <thead>{children}</thead>;
}

/**
 * @param {ChildrenProp} props
 */
export function TableBody(props) {
  const { children } = props;
  return <tbody>{children}</tbody>;
}

/**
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
