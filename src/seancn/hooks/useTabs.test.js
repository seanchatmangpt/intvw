import { renderHook, act } from '@testing-library/react';
import { useTabs } from './useTabs';

describe('useTabs', () => {
  describe('UseTabs_Initial', () => {
    it('active matches initial and active is zero by default', () => {
      const { result } = renderHook(() => useTabs());
      expect(result.current.active).toBe(0);

      const { result: resultWithInitial } = renderHook(() => useTabs(2));
      expect(resultWithInitial.current.active).toBe(2);
    });
  });

  describe('UseTabs_SetActive', () => {
    it('active updates on setActive and active reflects new index', () => {
      const { result } = renderHook(() => useTabs(0));

      act(() => {
        result.current.setActive(3);
      });

      expect(result.current.active).toBe(3);

      act(() => {
        result.current.setActive(1);
      });

      expect(result.current.active).toBe(1);
    });
  });
});

