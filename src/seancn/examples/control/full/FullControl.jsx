import {
  Input,
  Select,
  Checkbox,
  Radio,
  Button,
  HorizontalContainer,
  VerticalContainer,
} from "../../../components";
import { useDebounce } from "../../../hooks/useDebounce";
import { useThrottle } from "../../../hooks/useThrottle";
import { useInterval } from "../../../hooks/useInterval";
import { useControlled } from "../../../hooks/useControlled";
import { useList } from "../../../hooks/useList";
import { useState } from "react";

/**
 * Full reference for all input control patterns.
 * Uses: Input, Select, Checkbox, Radio, Button, HorizontalContainer, VerticalContainer
 * Hooks: useDebounce, useThrottle, useInterval, useControlled, useList
 */
export function FullControl() {
  const debouncedInput = useControlled("");
  const throttledInput = useControlled("");
  const selectValue = useControlled("");
  const checkboxValue = useControlled(false);
  const radioValue = useControlled("option1");
  const [intervalCount, setIntervalCount] = useState(0);

  const debounced = useDebounce(debouncedInput.value, 300);
  const throttled = useThrottle(throttledInput.value, 500);

  const { start, stop } = useInterval(() => {
    setIntervalCount((prev) => prev + 1);
  }, 1000);

  const { list: items, add, remove } = useList([]);

  const selectOptions = [
    { label: "Select option...", value: "" },
    { label: "Option 1", value: "option1" },
    { label: "Option 2", value: "option2" },
  ];

  const radioOptions = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3" },
  ];

  return (
    <VerticalContainer className="gap-6">
      <div className="flex flex-col gap-2">
        <label className="text-sm">Debounced Input</label>
        <Input
          value={debouncedInput.value}
          onChange={debouncedInput.onChange}
          placeholder="Type (debounced 300ms)..."
        />
        <div className="text-xs text-gray-600">Value: {debounced}</div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm">Throttled Input</label>
        <Input
          value={throttledInput.value}
          onChange={throttledInput.onChange}
          placeholder="Type (throttled 500ms)..."
        />
        <div className="text-xs text-gray-600">Value: {throttled}</div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm">Select</label>
        <Select
          options={selectOptions}
          value={selectValue.value}
          onChange={selectValue.onChange}
        />
      </div>

      <HorizontalContainer>
        <Checkbox
          checked={checkboxValue.value}
          onChange={(e) => checkboxValue.setValue(e.target.checked)}
        />
        <label className="text-sm">Checkbox option</label>
      </HorizontalContainer>

      <div className="flex flex-col gap-2">
        <label className="text-sm">Radio Group</label>
        <HorizontalContainer>
          {radioOptions.map((option) => (
            <div key={option.value} className="flex items-center gap-2">
              <Radio
                name="radioGroup"
                checked={radioValue.value === option.value}
                onChange={() => radioValue.setValue(option.value)}
              />
              <span className="text-sm">{option.label}</span>
            </div>
          ))}
        </HorizontalContainer>
      </div>

      <HorizontalContainer>
        <div className="text-sm">Interval Count: {intervalCount}</div>
        <Button onClick={start}>Start Interval</Button>
        <Button onClick={stop}>Stop Interval</Button>
        <Button onClick={() => setIntervalCount(0)}>Reset</Button>
      </HorizontalContainer>
    </VerticalContainer>
  );
}

