/**
 * @typedef {Object} ButtonProps
 * @property {React.ReactNode} [children]
 * @property {(event: React.MouseEvent<HTMLButtonElement>) => void} [onClick]
 * @property {boolean} [disabled]
 * @property {"button" | "submit" | "reset"} [type]
 */

/**
 * Basic button.
 * @param {ButtonProps} props
 */
export function Button(props) {
  const { children, onClick, disabled, type = "button" } = props;
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className="inline-flex items-center justify-center px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {children}
    </button>
  );
}

