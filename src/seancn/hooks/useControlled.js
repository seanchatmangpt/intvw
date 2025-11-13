import { useState } from "react";

/**
 * Simple two-way binding for string values (inputs / selects).
 *
 * @param {string} initial
 * @returns {{ value: string, setValue: (value: string) => void, onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void }}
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

