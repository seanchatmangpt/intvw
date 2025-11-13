/**
 * @typedef {Object} AppShellProps
 * @property {React.ReactNode} [header]
 * @property {React.ReactNode} [children]
 */

/**
 * Top-level application frame.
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
