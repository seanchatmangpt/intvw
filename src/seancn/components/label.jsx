/**
 * @module Label
 * @description Form label with muted styling. Use for input/select labels.
 * @typedef {Object} ChildrenProp
 * @property {React.ReactNode} [children] - Label text
 * @example
 * function FormField() {
 *   const { value, onChange } = useControlled('');
 *   return (
 *     <div>
 *       <Label htmlFor="email">Email</Label>
 *       <Input
 *         id="email"
 *         value={value}
 *         onChange={onChange}
 *         placeholder="Enter email"
 *       />
 *     </div>
 *   );
 * }
 * @param {ChildrenProp & { className?: string }} props
 */
export function Label({ children, className = "", ...props }) {
  return (
    <label
      className={"text-xs font-medium text-muted " + className}
      {...props}
    >
      {children}
    </label>
  );
}

