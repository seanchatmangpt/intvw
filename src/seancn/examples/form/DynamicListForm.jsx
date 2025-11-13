import {
  Input,
  Button,
  VerticalContainer,
  HorizontalContainer,
} from "../../components";
import { useList } from "../../hooks/useList";
import { useControlled } from "../../hooks/useControlled";

/**
 * Dynamic list builder.
 * Uses: Input, Button, VerticalContainer, HorizontalContainer
 * Hooks: useList, useControlled
 */
export function DynamicListForm() {
  const newItem = useControlled("");
  const { list: items, add, remove } = useList([]);

  const handleAdd = () => {
    if (newItem.value.trim()) {
      add(newItem.value);
      newItem.setValue("");
    }
  };

  return (
    <VerticalContainer>
      <HorizontalContainer>
        <Input
          value={newItem.value}
          onChange={newItem.onChange}
          placeholder="Enter item"
        />
        <Button onClick={handleAdd}>Add</Button>
      </HorizontalContainer>
      <VerticalContainer>
        {items.map((item, index) => (
          <HorizontalContainer key={index}>
            <Input value={item} onChange={() => {}} disabled />
            <Button onClick={() => remove(index)}>Remove</Button>
          </HorizontalContainer>
        ))}
      </VerticalContainer>
    </VerticalContainer>
  );
}

