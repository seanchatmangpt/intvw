import { renderHook, act } from '@testing-library/react';
import { useList } from './useList';

describe('useList', () => {
  describe('UseList_Initial', () => {
    it('returns initial list and list is empty by default', () => {
      const { result } = renderHook(() => useList());
      expect(result.current.list).toEqual([]);

      const { result: resultWithInitial } = renderHook(() =>
        useList([1, 2, 3])
      );
      expect(resultWithInitial.current.list).toEqual([1, 2, 3]);
    });
  });

  describe('UseList_Add', () => {
    it('add appends item and list length increases', () => {
      const { result } = renderHook(() => useList([1, 2]));

      act(() => {
        result.current.add(3);
      });

      expect(result.current.list).toEqual([1, 2, 3]);
      expect(result.current.list).toHaveLength(3);
    });
  });

  describe('UseList_Remove', () => {
    it('remove deletes item at index, list length decreases, and other items unchanged', () => {
      const { result } = renderHook(() => useList([1, 2, 3, 4]));

      act(() => {
        result.current.remove(1);
      });

      expect(result.current.list).toEqual([1, 3, 4]);
      expect(result.current.list).toHaveLength(3);
    });
  });

  describe('UseList_Update', () => {
    it('update replaces item at index and other items unchanged', () => {
      const { result } = renderHook(() => useList([1, 2, 3]));

      act(() => {
        result.current.update(1, 99);
      });

      expect(result.current.list).toEqual([1, 99, 3]);
      expect(result.current.list[0]).toBe(1);
      expect(result.current.list[2]).toBe(3);
    });
  });

  describe('UseList_SetList', () => {
    it('setList replaces entire list and list reflects new value', () => {
      const { result } = renderHook(() => useList([1, 2, 3]));

      act(() => {
        result.current.setList([10, 20]);
      });

      expect(result.current.list).toEqual([10, 20]);
      expect(result.current.list).toHaveLength(2);
    });
  });
});

