import { renderHook, act } from '@testing-library/react';
import { useControlled } from './useControlled';

describe('useControlled', () => {
  describe('UseControlled_Initial', () => {
    it('value matches initial and onChange is function', () => {
      const { result } = renderHook(() => useControlled('initial'));
      expect(result.current.value).toBe('initial');
      expect(typeof result.current.onChange).toBe('function');
      expect(typeof result.current.setValue).toBe('function');
    });
  });

  describe('UseControlled_OnChange', () => {
    it('onChange updates value and value reflects event target value', () => {
      const { result } = renderHook(() => useControlled('initial'));

      act(() => {
        result.current.onChange({
          target: { value: 'new value' },
        });
      });

      expect(result.current.value).toBe('new value');
    });
  });

  describe('UseControlled_SetValue', () => {
    it('setValue updates value and value reflects setValue', () => {
      const { result } = renderHook(() => useControlled('initial'));

      act(() => {
        result.current.setValue('direct update');
      });

      expect(result.current.value).toBe('direct update');
    });
  });
});

