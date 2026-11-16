/**
 * @module MainContent
 * @description Main content area with padding and overflow. Use inside AppShell.
 * @typedef {Object} ChildrenProp
 * @property {React.ReactNode} [children] - Content
 * @example
 * function App() {
 *   return (
 *     <AppShell header={<Header />}>
 *       <MainContent>
 *         <PageSection>
 *           <h2>Dashboard</h2>
 *           <p>Content goes here</p>
 *         </PageSection>
 *       </MainContent>
 *     </AppShell>
 *   );
 * }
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

