import { useState } from "react";

/**
 * @module useControlled
 * @description Two-way binding for form inputs/selects. Returns {value, setValue, onChange}.
 * @param {string} initial - Initial value
 * @returns {{ value: string, setValue: (value: string) => void, onChange: (event: React.ChangeEvent) => void }}
 * @example
 * function SearchInput() {
 *   const { value, onChange, setValue } = useControlled('');
 *   return (
 *     <div>
 *       <input
 *         type="text"
 *         value={value}
 *         onChange={onChange}
 *         placeholder="Search..."
 *       />
 *       <button onClick={() => setValue('')}>Clear</button>
 *     </div>
 *   );
 * }
 */
export function useControlled(initial) {
  const [value, setValue] = useState(initial);

  /**
   * @param {React.ChangeEvent<HTMLInputElement | HTMLSelectElement>} event
   */
  const onChange = (event) => {
    setValue(event.target.value);
  };

  return { value, setValue, onChange };
}
