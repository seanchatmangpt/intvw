/**
 * @typedef {Object} InputProps
 * @property {string} value
 * @property {(event: React.ChangeEvent<HTMLInputElement>) => void} onChange
 * @property {string} [placeholder]
 * @property {boolean} [disabled]
 */

/**
 * Text input.
 * @param {InputProps} props
 */
export function Input(props) {
  const { value, onChange, placeholder, disabled } = props;
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      className="w-full border rounded px-3 h-9 focus:outline-none focus:border-blue-600"
    />
  );
}

