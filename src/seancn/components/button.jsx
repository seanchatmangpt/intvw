/**
 * @module Button
 * @description Button component with hover/disabled states. Use for actions and form submissions.
 * @typedef {Object} ButtonProps
 * @property {React.ReactNode} [children] - Button content
 * @property {(event: React.MouseEvent<HTMLButtonElement>) => void} [onClick] - Click handler
 * @property {boolean} [disabled] - Disabled state
 * @property {"button" | "submit" | "reset"} [type="button"] - Button type
 * @example
 * function ActionButtons() {
 *   const handleSave = () => console.log('Saved');
 *   return (
 *     <div>
 *       <Button onClick={handleSave}>Save</Button>
 *       <Button type="submit" disabled>Submit</Button>
 *       <Button onClick={() => console.log('Cancel')}>Cancel</Button>
 *     </div>
 *   );
 * }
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

