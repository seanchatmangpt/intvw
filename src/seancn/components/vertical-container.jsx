/**
 * @typedef {Object} ChildrenProp
 * @property {React.ReactNode} [children]
 */

/**
 * Vertical stack for things like search bar + table.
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

