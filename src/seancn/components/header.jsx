/**
 * @module Header
 * @description Top navigation bar with left/right sections. Use in AppShell header prop.
 * @typedef {Object} HeaderProps
 * @property {React.ReactNode} [left] - Left section content (logo, title)
 * @property {React.ReactNode} [right] - Right section content (actions, user menu)
 * @example
 * function AppHeader() {
 *   return (
 *     <Header
 *       left={<h1 className="text-xl font-bold">My App</h1>}
 *       right={
 *         <div>
 *           <Button>Settings</Button>
 *           <Button>Logout</Button>
 *         </div>
 *       }
 *     />
 *   );
 * }
 * @param {HeaderProps} props
 */
export function Header(props) {
  const { left, right } = props;
  return (
    <header className="flex items-center justify-between h-14 px-4 border-b bg-gray-100">
      <div>{left}</div>
      <div>{right}</div>
    </header>
  );
}

