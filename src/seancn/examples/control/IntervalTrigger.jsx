import { Button, HorizontalContainer } from "../../components";
import { useInterval } from "../../hooks/useInterval";
import { useState } from "react";

/**
 * Interval start/stop pattern.
 * Uses: Button, HorizontalContainer
 * Hooks: useInterval
 */
export function IntervalTrigger() {
  const [count, setCount] = useState(0);
  const { start, stop } = useInterval(() => {
    setCount((prev) => prev + 1);
  }, 1000);

  return (
    <HorizontalContainer>
      <div className="text-sm">Count: {count}</div>
      <Button onClick={start}>Start</Button>
      <Button onClick={stop}>Stop</Button>
      <Button onClick={() => setCount(0)}>Reset</Button>
    </HorizontalContainer>
  );
}

