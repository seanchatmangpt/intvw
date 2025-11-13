import { VerticalContainer } from "../../components";

/**
 * Stacked content blocks.
 * Uses: VerticalContainer
 */
export function StackSection() {
  return (
    <VerticalContainer>
      <div className="p-4 border bg-white">
        <h3 className="text-sm font-medium mb-2">Section 1</h3>
        <div className="text-xs">First content block</div>
      </div>
      <div className="p-4 border bg-white">
        <h3 className="text-sm font-medium mb-2">Section 2</h3>
        <div className="text-xs">Second content block</div>
      </div>
      <div className="p-4 border bg-white">
        <h3 className="text-sm font-medium mb-2">Section 3</h3>
        <div className="text-xs">Third content block</div>
      </div>
    </VerticalContainer>
  );
}

