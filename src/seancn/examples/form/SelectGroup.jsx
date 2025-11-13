import { Label, Select, VerticalContainer } from "../../components";
import { useControlled } from "../../hooks/useControlled";

/**
 * Select input with label.
 * Uses: Label, Select, VerticalContainer
 */
export function SelectGroup() {
  const category = useControlled("");

  const options = [
    { label: "Select category...", value: "" },
    { label: "Furniture", value: "furniture" },
    { label: "Lighting", value: "lighting" },
    { label: "Decor", value: "decor" },
  ];

  return (
    <VerticalContainer>
      <Label>Category</Label>
      <Select
        options={options}
        value={category.value}
        onChange={category.onChange}
      />
    </VerticalContainer>
  );
}

