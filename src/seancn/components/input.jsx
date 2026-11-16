/**
 * @module Input
 * @description Text input with focus states. Use with useControlled hook for two-way binding.
 * @typedef {Object} InputProps
 * @property {string} value - Input value
 * @property {(event: React.ChangeEvent<HTMLInputElement>) => void} onChange - Change handler
 * @property {string} [placeholder] - Placeholder text
 * @property {boolean} [disabled] - Disabled state
 * @example
 * function SearchInput() {
 *   const { value, onChange } = useControlled('');
 *   return (
 *     <div>
 *       <Input
 *         value={value}
 *         onChange={onChange}
 *         placeholder="Search..."
 *       />
 *       <div>You typed: {value}</div>
 *     </div>
 *   );
 * }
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

