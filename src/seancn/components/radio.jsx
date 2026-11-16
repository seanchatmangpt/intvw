/**
 * @module Radio
 * @description Radio button for single selection from a group. Use same name for grouping.
 * @typedef {Object} RadioProps
 * @property {string} name - Group name (same for all radios in group)
 * @property {boolean} checked - Checked state
 * @property {(event: React.ChangeEvent<HTMLInputElement>) => void} onChange - Change handler
 * @example
 * function SizeSelector() {
 *   const [size, setSize] = useState('medium');
 *   return (
 *     <div>
 *       <Radio name="size" checked={size === 'small'} onChange={() => setSize('small')} />
 *       <label>Small</label>
 *       <Radio name="size" checked={size === 'medium'} onChange={() => setSize('medium')} />
 *       <label>Medium</label>
 *       <Radio name="size" checked={size === 'large'} onChange={() => setSize('large')} />
 *       <label>Large</label>
 *     </div>
 *   );
 * }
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

