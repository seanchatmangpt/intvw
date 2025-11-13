import { PageSection, Label, Input, VerticalContainer } from "../../components";

/**
 * Group of multiple form rows.
 * Uses: PageSection, Label, Input
 */
export function FormSection() {
  return (
    <PageSection>
      <VerticalContainer>
        <div className="flex flex-col gap-2">
          <Label>First Name</Label>
          <Input value="" onChange={() => {}} placeholder="First name" />
        </div>
        <div className="flex flex-col gap-2">
          <Label>Last Name</Label>
          <Input value="" onChange={() => {}} placeholder="Last name" />
        </div>
        <div className="flex flex-col gap-2">
          <Label>Email</Label>
          <Input value="" onChange={() => {}} placeholder="Email" />
        </div>
      </VerticalContainer>
    </PageSection>
  );
}

