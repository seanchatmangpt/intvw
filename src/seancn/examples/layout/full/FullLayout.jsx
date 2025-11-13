import {
  AppShell,
  Header,
  VerticalContainer,
  HorizontalContainer,
  MainContent,
  PageSection,
} from "../../../components";

/**
 * Complete layout reference: full page shell, header, content stacks, sidebars.
 * Uses: AppShell, Header, VerticalContainer, HorizontalContainer, MainContent, PageSection
 */
export function FullLayout() {
  return (
    <AppShell
      header={
        <Header
          left={<div className="text-sm font-medium">Application</div>}
          right={
            <div className="flex items-center gap-2">
              <div className="text-xs">User</div>
              <div className="text-xs">Settings</div>
            </div>
          }
        />
      }
    >
      <MainContent>
        <VerticalContainer className="gap-8">
          <PageSection>
            <h1 className="text-base font-semibold mb-4">Page Title</h1>
            <HorizontalContainer>
              <div className="flex-1 p-4 border bg-gray-50">
                <h3 className="text-sm font-medium mb-2">Left Column</h3>
                <div className="text-xs">Content area</div>
              </div>
              <div className="flex-1 p-4 border bg-gray-50">
                <h3 className="text-sm font-medium mb-2">Right Column</h3>
                <div className="text-xs">Content area</div>
              </div>
            </HorizontalContainer>
          </PageSection>

          <PageSection>
            <h2 className="text-sm font-medium mb-4">Another Section</h2>
            <VerticalContainer>
              <div className="p-4 border bg-white">
                <div className="text-xs">Stacked content block 1</div>
              </div>
              <div className="p-4 border bg-white">
                <div className="text-xs">Stacked content block 2</div>
              </div>
            </VerticalContainer>
          </PageSection>
        </VerticalContainer>
      </MainContent>
    </AppShell>
  );
}

