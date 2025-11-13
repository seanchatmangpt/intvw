import { Checkbox, Label, HorizontalContainer } from "../../components";
import { useState } from "react";

/**
 * Checkbox + label toggle pattern.
 * Uses: Checkbox, Label, HorizontalContainer
 */
export function ToggleRow() {
  const [enabled, setEnabled] = useState(false);

  return (
    <HorizontalContainer>
      <Checkbox
        checked={enabled}
        onChange={(e) => setEnabled(e.target.checked)}
      />
      <Label>Enable notifications</Label>
    </HorizontalContainer>
  );
}

