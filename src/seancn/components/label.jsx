/**
 * @typedef {Object} ChildrenProp
 * @property {React.ReactNode} [children]
 */

/**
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

