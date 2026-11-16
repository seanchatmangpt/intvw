/**
 * @module PageSection
 * @description Section container with vertical spacing. Use for grouping related content.
 * @typedef {Object} ChildrenProp
 * @property {React.ReactNode} [children] - Section content
 * @example
 * function Dashboard() {
 *   return (
 *     <PageSection>
 *       <h2>Dashboard</h2>
 *       <VerticalContainer>
 *         <Input placeholder="Search..." />
 *         <Table>...</Table>
 *       </VerticalContainer>
 *     </PageSection>
 *   );
 * }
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

