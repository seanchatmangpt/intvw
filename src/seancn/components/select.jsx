/**
 * @module Select
 * @description Dropdown select with options array. Use with useControlled hook for two-way binding.
 * @typedef {Object} SelectOption
 * @property {string} label - Display text
 * @property {string} value - Option value
 * @typedef {Object} SelectProps
 * @property {SelectOption[]} options - Array of options
 * @property {string} value - Selected value
 * @property {(event: React.ChangeEvent<HTMLSelectElement>) => void} onChange - Change handler
 * @example
 * function CountrySelect() {
 *   const { value, onChange } = useControlled('us');
 *   const options = [
 *     { label: 'United States', value: 'us' },
 *     { label: 'United Kingdom', value: 'uk' },
 *   ];
 *   return (
 *     <div>
 *       <Select options={options} value={value} onChange={onChange} />
 *       <div>Selected: {value}</div>
 *     </div>
 *   );
 * }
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

