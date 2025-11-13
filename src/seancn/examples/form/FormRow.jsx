import { Label, Input, HorizontalContainer } from "../../components";

/**
 * Label + input row.
 * Uses: Label, Input, HorizontalContainer
 */
export function FormRow() {
  return (
    <HorizontalContainer>
      <Label>Name</Label>
      <Input value="" onChange={() => {}} placeholder="Enter name" />
    </HorizontalContainer>
  );
}

