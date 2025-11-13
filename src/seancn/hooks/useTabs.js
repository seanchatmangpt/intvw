import { useState } from "react";

/**
 * Manage active tab index.
 *
 * @param {number} [initial=0]
 * @returns {{ active: number, setActive: (index: number) => void }}
 */
export function useTabs(initial = 0) {
  const [active, setActive] = useState(initial);
  return { active, setActive };
}

