/**
 * @module HorizontalContainer
 * @description Horizontal row layout with gap. Use for toolbars, search bars with buttons.
 * @typedef {Object} ChildrenProp
 * @property {React.ReactNode} [children] - Content
 * @example
 * function SearchToolbar() {
 *   const { value, onChange } = useControlled('');
 *   return (
 *     <HorizontalContainer>
 *       <Input value={value} onChange={onChange} placeholder="Search..." />
 *       <Button onClick={() => console.log(value)}>Search</Button>
 *       <Button>Clear</Button>
 *     </HorizontalContainer>
 *   );
 * }
 * @param {ChildrenProp} props
 */
export function HorizontalContainer(props) {
  const { children } = props;
  return (
    <div className="flex flex-row items-center gap-2 w-full">
      {children}
    </div>
  );
}

