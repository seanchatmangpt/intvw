/**
 * @typedef {Object} ChildrenProp
 * @property {React.ReactNode} [children]
 */

/**
 * @param {ChildrenProp} props
 */
export function PageSection(props) {
  const { children } = props;
  return (
    <section className="w-full flex flex-col gap-4">
      {children}
    </section>
  );
}

