import { Input } from "../../components";
import { useThrottle } from "../../hooks/useThrottle";
import { useControlled } from "../../hooks/useControlled";

/**
 * Throttled input pattern.
 * Uses: Input
 * Hooks: useThrottle, useControlled
 */
export function ThrottledInput() {
  const input = useControlled("");
  const throttledValue = useThrottle(input.value, 500);

  return (
    <div className="flex flex-col gap-2">
      <Input
        value={input.value}
        onChange={input.onChange}
        placeholder="Type to search (throttled)..."
      />
      <div className="text-sm text-gray-600">
        Throttled value: {throttledValue}
      </div>
    </div>
  );
}

