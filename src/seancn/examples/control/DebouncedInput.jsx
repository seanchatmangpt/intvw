import { Input } from "../../components";
import { useDebounce } from "../../hooks/useDebounce";
import { useControlled } from "../../hooks/useControlled";

/**
 * Debounced controlled input.
 * Uses: Input
 * Hooks: useDebounce, useControlled
 */
export function DebouncedInput() {
  const input = useControlled("");
  const debouncedValue = useDebounce(input.value, 300);

  return (
    <div className="flex flex-col gap-2">
      <Input
        value={input.value}
        onChange={input.onChange}
        placeholder="Type to search (debounced)..."
      />
      <div className="text-sm text-gray-600">
        Debounced value: {debouncedValue}
      </div>
    </div>
  );
}

