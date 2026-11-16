/**
 * @module Checkbox
 * @description Checkbox input for boolean selections. Use with useState for controlled state.
 * @typedef {Object} CheckboxProps
 * @property {boolean} checked - Checked state
 * @property {(event: React.ChangeEvent<HTMLInputElement>) => void} onChange - Change handler
 * @example
 * function TodoItem({ todo }) {
 *   const [checked, setChecked] = useState(todo.done);
 *   return (
 *     <div>
 *       <Checkbox
 *         checked={checked}
 *         onChange={(e) => setChecked(e.target.checked)}
 *       />
 *       <span>{todo.text}</span>
 *     </div>
 *   );
 * }
 * @param {CheckboxProps} props
 */
export function Checkbox(props) {
  const { checked, onChange } = props;
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="w-4 h-4 border rounded cursor-pointer"
    />
  );
}

