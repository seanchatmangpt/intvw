import { useState } from "react";

/**
 * @module useControlled
 * @description Two-way binding for form inputs/selects. Returns {value, setValue, onChange}.
 * @param {string} initial - Initial value
 * @returns {{ value: string, setValue: (value: string) => void, onChange: (event: React.ChangeEvent) => void }}
 * @example
 * const { value, onChange } = useControlled('');
 * <input value={value} onChange={onChange} />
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
