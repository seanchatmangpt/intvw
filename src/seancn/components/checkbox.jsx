/**
 * @typedef {Object} CheckboxProps
 * @property {boolean} checked
 * @property {(event: React.ChangeEvent<HTMLInputElement>) => void} onChange
 */

/**
 * Checkbox.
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

