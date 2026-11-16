/**
 * @module VerticalContainer
 * @description Vertical stack layout with gap. Use for search bar + table, form sections.
 * @typedef {Object} ChildrenProp
 * @property {React.ReactNode} [children] - Content
 * @example
 * function SearchPage() {
 *   const { value, onChange } = useControlled('');
 *   return (
 *     <VerticalContainer>
 *       <HorizontalContainer>
 *         <Input value={value} onChange={onChange} placeholder="Search..." />
 *         <Button>Search</Button>
 *       </HorizontalContainer>
 *       <Table>...</Table>
 *     </VerticalContainer>
 *   );
 * }
 * @param {ChildrenProp} props
 */
export function VerticalContainer(props) {
  const { children } = props;
  return (
    <div className="flex flex-col gap-4 w-full h-full">
      {children}
    </div>
  );
}

