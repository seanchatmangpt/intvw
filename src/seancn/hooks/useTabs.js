import { useState } from "react";

/**
 * @module useTabs
 * @description Manages active tab index. Returns {active, setActive}. Use for tabbed interfaces.
 * @param {number} [initial=0] - Initial active tab index
 * @returns {{ active: number, setActive: (index: number) => void }}
 * @example
 * function Tabs() {
 *   const { active, setActive } = useTabs(0);
 *   const tabs = ['Home', 'About', 'Contact'];
 *   return (
 *     <div>
 *       {tabs.map((tab, i) => (
 *         <button key={i} onClick={() => setActive(i)} className={active === i ? 'active' : ''}>{tab}</button>
 *       ))}
 *       {active === 0 && <HomeContent />}
 *       {active === 1 && <AboutContent />}
 *     </div>
 *   );
 * }
 */
export function useTabs(initial = 0) {
  const [active, setActive] = useState(initial);
  return { active, setActive };
}

