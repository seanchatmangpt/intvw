import { VerticalContainer, MainContent } from "../../components";

/**
 * Sidebar + main content.
 * Uses: VerticalContainer, MainContent
 */
export function SidebarLayout() {
  return (
    <div className="flex flex-row gap-4">
      <VerticalContainer className="w-64">
        <div className="p-4 border bg-gray-50">
          <h3 className="text-sm font-medium mb-2">Sidebar</h3>
          <div className="text-xs">Navigation items</div>
        </div>
      </VerticalContainer>
      <MainContent>
        <div>Main content area</div>
      </MainContent>
    </div>
  );
}

