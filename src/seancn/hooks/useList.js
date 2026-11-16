import { useState } from "react";

/**
 * @module useList
 * @description List management with add/remove/update. Returns {list, setList, add, remove, update}.
 * @template T
 * @param {T[]} [initial=[]] - Initial array
 * @returns {{ list: T[], setList: (next: T[]) => void, add: (item: T) => void, remove: (index: number) => void, update: (index: number, next: T) => void }}
 * @example
 * function TodoList() {
 *   const { list, add, remove } = useList([]);
 *   const [input, setInput] = useState('');
 *   const handleAdd = () => {
 *     if (input.trim()) {
 *       add({ id: Date.now(), text: input });
 *       setInput('');
 *     }
 *   };
 *   return <div>
 *     <input value={input} onChange={(e) => setInput(e.target.value)} />
 *     <button onClick={handleAdd}>Add</button>
 *     {list.map((todo, i) => <div key={todo.id}>{todo.text} <button onClick={() => remove(i)}>X</button></div>)}
 *   </div>;
 * }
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
