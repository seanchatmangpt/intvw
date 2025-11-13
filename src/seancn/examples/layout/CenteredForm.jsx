import { VerticalContainer, Input, Button } from "../../components";

/**
 * Centered content layout.
 * Uses: VerticalContainer
 */
export function CenteredForm() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <VerticalContainer className="max-w-md w-full">
        <h2 className="text-base font-semibold mb-4">Centered Form</h2>
        <Input value="" onChange={() => {}} placeholder="Name" />
        <Input value="" onChange={() => {}} placeholder="Email" />
        <Button onClick={() => {}}>Submit</Button>
      </VerticalContainer>
    </div>
  );
}

