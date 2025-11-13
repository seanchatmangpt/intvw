import { HorizontalContainer, Button } from "../../components";

/**
 * Action and control toolbar.
 * Uses: HorizontalContainer
 */
export function Toolbar() {
  return (
    <HorizontalContainer className="justify-between">
      <div className="flex items-center gap-2">
        <Button onClick={() => {}}>New</Button>
        <Button onClick={() => {}}>Edit</Button>
        <Button onClick={() => {}}>Delete</Button>
      </div>
      <div className="flex items-center gap-2">
        <Button onClick={() => {}}>Export</Button>
        <Button onClick={() => {}}>Settings</Button>
      </div>
    </HorizontalContainer>
  );
}

