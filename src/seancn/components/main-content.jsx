/**
 * @typedef {Object} ChildrenProp
 * @property {React.ReactNode} [children]
 */

/**
 * @param {ChildrenProp} props
 */
export function MainContent(props) {
  const { children } = props;
  return (
    <main className="flex-1 overflow-auto p-4 w-full">
      {children}
    </main>
  );
}

