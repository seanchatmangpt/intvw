/**
 * @module AppShell
 * @description Top-level application frame with header and content. Use as root layout component.
 * @typedef {Object} AppShellProps
 * @property {React.ReactNode} [header] - Header content (typically Header component)
 * @property {React.ReactNode} [children] - Main content
 * @example
 * function App() {
 *   return (
 *     <AppShell
 *       header={<Header left={<h1>My App</h1>} right={<Button>Logout</Button>} />}
 *     >
 *       <MainContent>
 *         <PageSection>Content here</PageSection>
 *       </MainContent>
 *     </AppShell>
 *   );
 * }
 * @param {AppShellProps} props
 */
export function AppShell(props) {
  const { header, children } = props;
  return (
    <div className="flex flex-col w-full h-full">
      {header}
      {children}
    </div>
  );
}
