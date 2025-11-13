/**
 * @typedef {Object} RadioProps
 * @property {string} name
 * @property {boolean} checked
 * @property {(event: React.ChangeEvent<HTMLInputElement>) => void} onChange
 */

/**
 * Radio button.
 * @param {RadioProps} props
 */
export function Radio(props) {
  const { name, checked, onChange } = props;
  return (
    <input
      type="radio"
      name={name}
      checked={checked}
      onChange={onChange}
      className="w-4 h-4 rounded-full border cursor-pointer"
    />
  );
}

