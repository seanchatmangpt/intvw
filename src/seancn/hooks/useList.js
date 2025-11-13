import { useState } from "react";

/**
 * @template T
 * @typedef {Object} UseListResult
 * @property {T[]} list
 * @property {(next: T[]) => void} setList
 * @property {(item: T) => void} add
 * @property {(index: number) => void} remove
 * @property {(index: number, next: T) => void} update
 */

/**
 * List management hook.
 *
 * @template T
 * @param {T[]} [initial=[]]
 * @returns {UseListResult<T>}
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

