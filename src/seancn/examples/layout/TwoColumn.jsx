import { HorizontalContainer } from "../../components";

/**
 * Two column layout.
 * Uses: HorizontalContainer
 */
export function TwoColumn() {
  return (
    <HorizontalContainer className="gap-4">
      <div className="flex-1 p-4 border bg-gray-50">
        <h3 className="text-sm font-medium mb-2">Column 1</h3>
        <div className="text-xs">Left column content</div>
      </div>
      <div className="flex-1 p-4 border bg-gray-50">
        <h3 className="text-sm font-medium mb-2">Column 2</h3>
        <div className="text-xs">Right column content</div>
      </div>
    </HorizontalContainer>
  );
}

