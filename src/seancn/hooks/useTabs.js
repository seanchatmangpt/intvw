import { useState } from "react";

/**
 * @module useTabs
 * @description
 * A simple, focused hook for managing tab state. Tracks which tab is currently active
 * by index. Perfect for tabbed interfaces, navigation, and any scenario where you need
 * to switch between multiple views. Covers 80% of tab management use cases with minimal
 * complexity.
 *
 * ## Quick Start
 *
 * ```jsx
 * import { useTabs } from '@seancn/hooks';
 *
 * function TabbedInterface() {
 *   const { active, setActive } = useTabs(0);
 *
 *   return (
 *     <div>
 *       <button onClick={() => setActive(0)}>Tab 1</button>
 *       <button onClick={() => setActive(1)}>Tab 2</button>
 *       {active === 0 && <div>Content 1</div>}
 *       {active === 1 && <div>Content 2</div>}
 *     </div>
 *   );
 * }
 * ```
 *
 * ## Common Use Cases (80% of Value)
 *
 * ### 1. Basic Tabs
 * The most common pattern - simple tab navigation:
 *
 * ```jsx
 * function Tabs() {
 *   const { active, setActive } = useTabs(0);
 *   const tabs = ['Home', 'About', 'Contact'];
 *
 *   return (
 *     <div>
 *       <div>
 *         {tabs.map((tab, index) => (
 *           <button
 *             key={index}
 *             onClick={() => setActive(index)}
 *             className={active === index ? 'active' : ''}
 *           >
 *             {tab}
 *           </button>
 *         ))}
 *       </div>
 *       <div>
 *         {active === 0 && <HomeContent />}
 *         {active === 1 && <AboutContent />}
 *         {active === 2 && <ContactContent />}
 *       </div>
 *     </div>
 *   );
 * }
 * ```
 *
 * ### 2. Dynamic Tab Content
 * Render content based on active tab:
 *
 * ```jsx
 * function DynamicTabs({ sections }) {
 *   const { active, setActive } = useTabs(0);
 *
 *   return (
 *     <div>
 *       <nav>
 *         {sections.map((section, i) => (
 *           <button
 *             key={section.id}
 *             onClick={() => setActive(i)}
 *             aria-selected={active === i}
 *           >
 *             {section.title}
 *           </button>
 *         ))}
 *       </nav>
 *       <main>
 *         {sections[active]?.content}
 *       </main>
 *     </div>
 *   );
 * }
 * ```
 *
 * ### 3. URL-Synced Tabs
 * Sync tab state with URL hash:
 *
 * ```jsx
 * function URLTabs() {
 *   const { active, setActive } = useTabs(0);
 *
 *   useEffect(() => {
 *     const hash = window.location.hash.slice(1);
 *     const index = tabs.findIndex(t => t.id === hash);
 *     if (index >= 0) setActive(index);
 *   }, []);
 *
 *   const handleTabChange = (index) => {
 *     setActive(index);
 *     window.location.hash = tabs[index].id;
 *   };
 *
 *   return (
 *     <div>
 *       {tabs.map((tab, i) => (
 *         <button key={tab.id} onClick={() => handleTabChange(i)}>
 *           {tab.label}
 *         </button>
 *       ))}
 *     </div>
 *   );
 * }
 * ```
 *
 * ### 4. Keyboard Navigation
 * Add keyboard support for accessibility:
 *
 * ```jsx
 * function AccessibleTabs() {
 *   const { active, setActive } = useTabs(0);
 *   const tabs = ['Tab 1', 'Tab 2', 'Tab 3'];
 *
 *   const handleKeyDown = (e, index) => {
 *     if (e.key === 'ArrowRight') {
 *       setActive((index + 1) % tabs.length);
 *     } else if (e.key === 'ArrowLeft') {
 *       setActive((index - 1 + tabs.length) % tabs.length);
 *     }
 *   };
 *
 *   return (
 *     <div role="tablist">
 *       {tabs.map((tab, i) => (
 *         <button
 *           key={i}
 *           role="tab"
 *           aria-selected={active === i}
 *           onClick={() => setActive(i)}
 *           onKeyDown={(e) => handleKeyDown(e, i)}
 *         >
 *           {tab}
 *         </button>
 *       ))}
 *     </div>
 *   );
 * }
 * ```
 *
 * ### 5. Conditional Tab Rendering
 * Show/hide tabs based on conditions:
 *
 * ```jsx
 * function ConditionalTabs({ user }) {
 *   const { active, setActive } = useTabs(0);
 *   const tabs = [
 *     { id: 'public', label: 'Public', show: true },
 *     { id: 'private', label: 'Private', show: user?.isAdmin },
 *   ].filter(tab => tab.show);
 *
 *   return (
 *     <div>
 *       {tabs.map((tab, i) => (
 *         <button key={tab.id} onClick={() => setActive(i)}>
 *           {tab.label}
 *         </button>
 *       ))}
 *       {tabs[active] && <Content tab={tabs[active]} />}
 *     </div>
 *   );
 * }
 * ```
 *
 * ## API Reference
 *
 * ### Parameters
 * - `initial` (number, optional): Initial active tab index. Defaults to 0 (first tab).
 *
 * ### Returns
 * An object with:
 * - `active` (number): Current active tab index
 * - `setActive` (function): Set active tab: `(index: number) => void`
 *
 * ## How It Works
 *
 * 1. **Initialization**: Sets active tab to `initial` (default: 0)
 * 2. **State Management**: Uses React's `useState` for simple state tracking
 * 3. **Updates**: `setActive` updates the active index
 * 4. **Rendering**: Components use `active` to conditionally render content
 *
 * ## When to Use
 *
 * ✅ **Use when:**
 * - Building tabbed interfaces
 * - Creating navigation between views
 * - Managing which section/content to display
 * - Building accordion-like interfaces
 * - Any scenario with mutually exclusive views
 *
 * ❌ **Don't use when:**
 * - You need complex tab state (history, persistence)
 * - Building router-based navigation (use React Router)
 * - You need tab animations/transitions (extend or use libraries)
 * - Managing nested tabs (consider composition)
 *
 * ## Best Practices
 *
 * 1. **Accessibility**: Always include ARIA attributes:
 *   ```jsx
 *   <button
 *     role="tab"
 *     aria-selected={active === index}
 *     onClick={() => setActive(index)}
 *   >
 *     {tab.label}
 *   </button>
 *   ```
 *
 * 2. **Keyboard Navigation**: Add arrow key support:
 *   ```jsx
 *   const handleKeyDown = (e) => {
 *     if (e.key === 'ArrowRight') setActive((active + 1) % tabs.length);
 *     if (e.key === 'ArrowLeft') setActive((active - 1 + tabs.length) % tabs.length);
 *   };
 *   ```
 *
 * 3. **Bounds Checking**: Validate index when setting:
 *   ```jsx
 *   const handleSetActive = (index) => {
 *     if (index >= 0 && index < tabs.length) {
 *       setActive(index);
 *     }
 *   };
 *   ```
 *
 * 4. **Initial State**: Set meaningful initial tab:
 *   ```jsx
 *   // Good: Explicit initial tab
 *   const { active, setActive } = useTabs(0);
 *
 *   // Also good: Based on props/state
 *   const { active, setActive } = useTabs(defaultTabIndex);
 *   ```
 *
 * 5. **Content Rendering**: Use array indexing for content:
 *   ```jsx
 *   const contents = [<Home />, <About />, <Contact />];
 *   return <div>{contents[active]}</div>;
 *   ```
 *
 * ## Performance Notes
 *
 * - **Lightweight**: Minimal overhead, uses React's useState
 * - **Efficient**: Only re-renders when active tab changes
 * - **Suitable for**: Any number of tabs (performance depends on content rendering)
 *
 * ## Common Patterns
 *
 * ### Pattern 1: Array-Based Tabs
 * ```jsx
 * const tabs = ['Tab 1', 'Tab 2', 'Tab 3'];
 * const { active, setActive } = useTabs(0);
 * {tabs.map((tab, i) => (
 *   <button key={i} onClick={() => setActive(i)}>{tab}</button>
 * ))}
 * ```
 *
 * ### Pattern 2: Object-Based Tabs
 * ```jsx
 * const tabs = [
 *   { id: 'home', label: 'Home', content: <Home /> },
 *   { id: 'about', label: 'About', content: <About /> },
 * ];
 * const { active, setActive } = useTabs(0);
 * {tabs[active]?.content}
 * ```
 *
 * ### Pattern 3: Conditional Rendering
 * ```jsx
 * {active === 0 && <Component1 />}
 * {active === 1 && <Component2 />}
 * {active === 2 && <Component3 />}
 * ```
 *
 * ## Accessibility Considerations
 *
 * For full accessibility, include:
 *
 * ```jsx
 * <div role="tablist">
 *   {tabs.map((tab, i) => (
 *     <button
 *       key={i}
 *       role="tab"
 *       aria-selected={active === i}
 *       aria-controls={`panel-${i}`}
 *       id={`tab-${i}`}
 *       onClick={() => setActive(i)}
 *     >
 *       {tab.label}
 *     </button>
 *   ))}
 * </div>
 * {tabs.map((tab, i) => (
 *   <div
 *     key={i}
 *     role="tabpanel"
 *     id={`panel-${i}`}
 *     aria-labelledby={`tab-${i}`}
 *     hidden={active !== i}
 *   >
 *     {tab.content}
 *   </div>
 * ))}
 * ```
 *
 * @param {number} [initial=0] - Initial active tab index
 * @returns {{ active: number, setActive: (index: number) => void }} Object with active index and setter
 * @example
 * // Basic tabs
 * const { active, setActive } = useTabs(0);
 * <button onClick={() => setActive(0)}>Tab 1</button>
 * <button onClick={() => setActive(1)}>Tab 2</button>
 * {active === 0 && <Content1 />}
 * {active === 1 && <Content2 />}
 *
 * @example
 * // With array
 * const tabs = ['Home', 'About'];
 * const { active, setActive } = useTabs(0);
 * {tabs.map((tab, i) => (
 *   <button key={i} onClick={() => setActive(i)}>{tab}</button>
 * ))}
 *
 * @example
 * // Custom initial
 * const { active, setActive } = useTabs(2); // Start on third tab
 */
export function useTabs(initial = 0) {
  const [active, setActive] = useState(initial);
  return { active, setActive };
}

