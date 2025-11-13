/**
 * @typedef {Object} ChildrenProp
 * @property {React.ReactNode} [children]
 */

/**
 * Horizontal row for things like a search bar + buttons.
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

