/**
 * @typedef {Object} SelectOption
 * @property {string} label
 * @property {string} value
 */

/**
 * @typedef {Object} SelectProps
 * @property {SelectOption[]} options
 * @property {string} value
 * @property {(event: React.ChangeEvent<HTMLSelectElement>) => void} onChange
 */

/**
 * Basic select.
 * @param {SelectProps} props
 */
export function Select(props) {
  const { options, value, onChange } = props;
  return (
    <select
      value={value}
      onChange={onChange}
      className="w-full border rounded px-3 h-9 cursor-pointer"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

