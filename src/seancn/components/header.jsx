/**
 * @typedef {Object} HeaderProps
 * @property {React.ReactNode} [left]
 * @property {React.ReactNode} [right]
 */

/**
 * Top navigation bar.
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

