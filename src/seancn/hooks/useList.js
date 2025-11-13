import { useState } from "react";

/**
 * @module useList
 * @description
 * A comprehensive list management hook that provides common array operations with a clean,
 * React-friendly API. Perfect for managing dynamic lists, todo items, form arrays, and any
 * collection that needs add/remove/update operations. Covers 80% of list management use cases.
 *
 * ## Quick Start
 *
 * ```jsx
 * import { useList } from '@seancn/hooks';
 *
 * function TodoList() {
 *   const { list, add, remove, update } = useList([]);
 *
 *   return (
 *     <div>
 *       {list.map((todo, index) => (
 *         <div key={index}>
 *           {todo.text}
 *           <button onClick={() => remove(index)}>Delete</button>
 *         </div>
 *       ))}
 *       <button onClick={() => add({ text: 'New todo' })}>Add</button>
 *     </div>
 *   );
 * }
 * ```
 *
 * ## Common Use Cases (80% of Value)
 *
 * ### 1. Todo Lists
 * The classic use case - managing todo items:
 *
 * ```jsx
 * function TodoApp() {
 *   const { list, add, remove, update } = useList([]);
 *   const [input, setInput] = useState('');
 *
 *   const handleAdd = () => {
 *     if (input.trim()) {
 *       add({ id: Date.now(), text: input, done: false });
 *       setInput('');
 *     }
 *   };
 *
 *   const toggleTodo = (index) => {
 *     update(index, { ...list[index], done: !list[index].done });
 *   };
 *
 *   return (
 *     <div>
 *       <input value={input} onChange={(e) => setInput(e.target.value)} />
 *       <button onClick={handleAdd}>Add</button>
 *       {list.map((todo, i) => (
 *         <div key={todo.id}>
 *           <input
 *             type="checkbox"
 *             checked={todo.done}
 *             onChange={() => toggleTodo(i)}
 *           />
 *           {todo.text}
 *           <button onClick={() => remove(i)}>Delete</button>
 *         </div>
 *       ))}
 *     </div>
 *   );
 * }
 * ```
 *
 * ### 2. Dynamic Form Fields
 * Managing arrays of form inputs:
 *
 * ```jsx
 * function MultiEmailInput() {
 *   const { list, add, remove, update } = useList(['']);
 *
 *   return (
 *     <div>
 *       {list.map((email, index) => (
 *         <div key={index}>
 *           <input
 *             type="email"
 *             value={email}
 *             onChange={(e) => update(index, e.target.value)}
 *           />
 *           {list.length > 1 && (
 *             <button onClick={() => remove(index)}>Remove</button>
 *           )}
 *         </div>
 *       ))}
 *       <button onClick={() => add('')}>Add Email</button>
 *     </div>
 *   );
 * }
 * ```
 *
 * ### 3. Shopping Cart
 * Managing cart items:
 *
 * ```jsx
 * function ShoppingCart() {
 *   const { list, add, remove, update, setList } = useList([]);
 *
 *   const addToCart = (product) => {
 *     const existing = list.findIndex(p => p.id === product.id);
 *     if (existing >= 0) {
 *       update(existing, { ...list[existing], quantity: list[existing].quantity + 1 });
 *     } else {
 *       add({ ...product, quantity: 1 });
 *     }
 *   };
 *
 *   const clearCart = () => setList([]);
 *
 *   return (
 *     <div>
 *       {list.map((item, i) => (
 *         <div key={item.id}>
 *           {item.name} x{item.quantity}
 *           <button onClick={() => remove(i)}>Remove</button>
 *         </div>
 *       ))}
 *       <button onClick={clearCart}>Clear Cart</button>
 *     </div>
 *   );
 * }
 * ```
 *
 * ### 4. Tag Management
 * Adding and removing tags:
 *
 * ```jsx
 * function TagInput() {
 *   const { list, add, remove } = useList([]);
 *   const [input, setInput] = useState('');
 *
 *   const handleAdd = () => {
 *     if (input.trim() && !list.includes(input.trim())) {
 *       add(input.trim());
 *       setInput('');
 *     }
 *   };
 *
 *   return (
 *     <div>
 *       <input
 *         value={input}
 *         onChange={(e) => setInput(e.target.value)}
 *         onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
 *       />
 *       <button onClick={handleAdd}>Add Tag</button>
 *       <div>
 *         {list.map((tag, i) => (
 *           <span key={i}>
 *             {tag}
 *             <button onClick={() => remove(i)}>×</button>
 *           </span>
 *         ))}
 *       </div>
 *     </div>
 *   );
 * }
 * ```
 *
 * ### 5. Filterable Lists
 * Managing and filtering lists:
 *
 * ```jsx
 * function FilterableList() {
 *   const { list, add, remove } = useList(['Apple', 'Banana', 'Cherry']);
 *   const [filter, setFilter] = useState('');
 *
 *   const filtered = list.filter(item =>
 *     item.toLowerCase().includes(filter.toLowerCase())
 *   );
 *
 *   return (
 *     <div>
 *       <input
 *         value={filter}
 *         onChange={(e) => setFilter(e.target.value)}
 *         placeholder="Filter..."
 *       />
 *       <ul>
 *         {filtered.map((item, i) => {
 *           const originalIndex = list.indexOf(item);
 *           return (
 *             <li key={i}>
 *               {item}
 *               <button onClick={() => remove(originalIndex)}>Remove</button>
 *             </li>
 *           );
 *         })}
 *       </ul>
 *     </div>
 *   );
 * }
 * ```
 *
 * ## API Reference
 *
 * ### Parameters
 * - `initial` (T[], optional): Initial array value. Defaults to empty array.
 *
 * ### Returns
 * An object with:
 * - `list` (T[]): Current array value
 * - `setList` (function): Replace entire list: `(next: T[]) => void`
 * - `add` (function): Append item to end: `(item: T) => void`
 * - `remove` (function): Remove item at index: `(index: number) => void`
 * - `update` (function): Replace item at index: `(index: number, next: T) => void`
 *
 * ## How It Works
 *
 * All operations use functional updates to ensure React state updates correctly:
 *
 * - **add**: Appends to end using spread operator
 * - **remove**: Filters out item at specified index
 * - **update**: Maps array, replacing item at index
 * - **setList**: Direct state replacement
 *
 * All operations are immutable - they create new arrays rather than mutating existing ones.
 *
 * ## When to Use
 *
 * ✅ **Use when:**
 * - Managing dynamic lists (todos, items, tags)
 * - Building forms with array fields
 * - Creating shopping carts or collections
 * - Managing any array that needs add/remove/update
 * - You want a clean API for common list operations
 *
 * ❌ **Don't use when:**
 * - You need complex array operations (sorting, filtering - use array methods directly)
 * - Working with very large lists (consider virtualization)
 * - You need array methods not provided (map, filter, reduce - use on `list` directly)
 * - Performance is critical for large arrays (consider specialized solutions)
 *
 * ## Best Practices
 *
 * 1. **Keys in JSX**: Use stable keys when rendering:
 *   ```jsx
 *   // Good: Use unique IDs
 *   {list.map(item => <div key={item.id}>{item.name}</div>)}
 *
 *   // Acceptable for simple lists: Use index (but be aware of limitations)
 *   {list.map((item, i) => <div key={i}>{item}</div>)}
 *   ```
 *
 * 2. **Immutable Updates**: All operations are immutable, safe for React:
 *   ```jsx
 *   // This is safe - creates new array
 *   update(index, newValue);
 *   ```
 *
 * 3. **Combining Operations**: Chain operations as needed:
 *   ```jsx
 *   const handleReset = () => {
 *     setList([]); // Clear all
 *     add(defaultItem); // Add default
 *   };
 *   ```
 *
 * 4. **Type Safety**: Works with any type:
 *   ```jsx
 *   const strings = useList(['a', 'b']);
 *   const numbers = useList([1, 2, 3]);
 *   const objects = useList([{ id: 1, name: 'Item' }]);
 *   ```
 *
 * 5. **Index Management**: Be careful with indices after operations:
 *   ```jsx
 *   // Remove in reverse order to avoid index issues
 *   const removeMultiple = (indices) => {
 *     indices.sort((a, b) => b - a).forEach(i => remove(i));
 *   };
 *   ```
 *
 * ## Performance Notes
 *
 * - **Immutable**: All operations create new arrays (React-friendly)
 * - **Efficient**: Uses functional updates for optimal React rendering
 * - **Suitable for**: Small to medium lists (< 1000 items typically)
 * - **Large Lists**: For very large lists, consider virtualization libraries
 *
 * ## Common Patterns
 *
 * ### Pattern 1: Add with Validation
 * ```jsx
 * const handleAdd = () => {
 *   if (input.trim()) {
 *     add(input.trim());
 *     setInput('');
 *   }
 * };
 * ```
 *
 * ### Pattern 2: Update Nested Property
 * ```jsx
 * const toggleDone = (index) => {
 *   update(index, { ...list[index], done: !list[index].done });
 * };
 * ```
 *
 * ### Pattern 3: Remove with Confirmation
 * ```jsx
 * const handleRemove = (index) => {
 *   if (confirm('Delete?')) {
 *     remove(index);
 *   }
 * };
 * ```
 *
 * ### Pattern 4: Bulk Operations
 * ```jsx
 * const clearAll = () => setList([]);
 * const addMultiple = (items) => items.forEach(item => add(item));
 * ```
 *
 * ## Advanced Usage
 *
 * ### Combining with Other Hooks
 * ```jsx
 * function SmartList() {
 *   const { list, add } = useList([]);
 *   const [filter, setFilter] = useState('');
 *   const filtered = useMemo(() =>
 *     list.filter(item => item.includes(filter)),
 *     [list, filter]
 *   );
 *   // Filter without modifying original list
 * }
 * ```
 *
 * ### With useFetch
 * ```jsx
 * function FetchedList() {
 *   const { data } = useFetch('/api/items');
 *   const { list, add, remove } = useList(data || []);
 *
 *   useEffect(() => {
 *     if (data) setList(data);
 *   }, [data]);
 * }
 * ```
 *
 * @template T
 * @typedef {Object} UseListResult
 * @property {T[]} list - Current array value
 * @property {(next: T[]) => void} setList - Replace entire list
 * @property {(item: T) => void} add - Append item to end
 * @property {(index: number) => void} remove - Remove item at index
 * @property {(index: number, next: T) => void} update - Replace item at index
 *
 * @template T
 * @param {T[]} [initial=[]] - Initial array value
 * @returns {UseListResult<T>} Object with list and manipulation functions
 * @example
 * // Todo list
 * const { list, add, remove, update } = useList([]);
 * add({ text: 'Task', done: false });
 * update(0, { text: 'Updated', done: true });
 * remove(0);
 *
 * @example
 * // Form fields
 * const { list, add, remove, update } = useList(['']);
 * {list.map((value, i) => (
 *   <input key={i} value={value} onChange={(e) => update(i, e.target.value)} />
 * ))}
 *
 * @example
 * // Reset list
 * const { list, setList } = useList([1, 2, 3]);
 * setList([]); // Clear all
 */
export function useList(initial = []) {
  const [list, setList] = useState(initial);

  /**
   * @param {T} item
   */
  const add = (item) => {
    setList((prev) => [...prev, item]);
  };

  /**
   * @param {number} index
   */
  const remove = (index) => {
    setList((prev) => prev.filter((_, i) => i !== index));
  };

  /**
   * @param {number} index
   * @param {T} next
   */
  const update = (index, next) => {
    setList((prev) => prev.map((item, i) => (i === index ? next : item)));
  };

  return { list, setList, add, remove, update };
}

