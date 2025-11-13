import {
  Input,
  Select,
  Checkbox,
  Radio,
  Label,
  Button,
  PageSection,
  VerticalContainer,
  HorizontalContainer,
} from "../../../components";
import { useList } from "../../../hooks/useList";
import { useDebounce } from "../../../hooks/useDebounce";
import { useThrottle } from "../../../hooks/useThrottle";
import { useControlled } from "../../../hooks/useControlled";

/**
 * Complete form reference: rows, selects, checkboxes, radios, dynamic lists.
 * Uses: Input, Select, Checkbox, Radio, Label, Button, PageSection, VerticalContainer, HorizontalContainer
 * Hooks: useList, useDebounce, useThrottle, useControlled
 */
export function FullForm() {
  const firstName = useControlled("");
  const lastName = useControlled("");
  const email = useControlled("");
  const category = useControlled("");
  const newsletter = useControlled(false);
  const notificationType = useControlled("email");
  const newTag = useControlled("");

  const _debouncedEmail = useDebounce(email.value, 300);
  const _throttledFirstName = useThrottle(firstName.value, 500);

  const { list: tags, add, remove } = useList([]);

  const categoryOptions = [
    { label: "Select category...", value: "" },
    { label: "Furniture", value: "furniture" },
    { label: "Lighting", value: "lighting" },
    { label: "Decor", value: "decor" },
  ];

  const notificationOptions = [
    { value: "email", label: "Email" },
    { value: "sms", label: "SMS" },
    { value: "push", label: "Push" },
  ];

  const handleAddTag = () => {
    if (newTag.value.trim()) {
      add(newTag.value);
      newTag.setValue("");
    }
  };

  const handleSubmit = () => {
    // Handle form submission
  };

  return (
    <PageSection>
      <VerticalContainer className="gap-6">
        <div className="flex flex-col gap-2">
          <Label>First Name</Label>
          <Input
            value={firstName.value}
            onChange={firstName.onChange}
            placeholder="First name"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label>Last Name</Label>
          <Input
            value={lastName.value}
            onChange={lastName.onChange}
            placeholder="Last name"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label>Email</Label>
          <Input
            value={email.value}
            onChange={email.onChange}
            placeholder="Email"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label>Category</Label>
          <Select
            options={categoryOptions}
            value={category.value}
            onChange={category.onChange}
          />
        </div>

        <HorizontalContainer>
          <Checkbox
            checked={newsletter.value}
            onChange={(e) => newsletter.setValue(e.target.checked)}
          />
          <Label>Subscribe to newsletter</Label>
        </HorizontalContainer>

        <VerticalContainer>
          <Label>Notification Type</Label>
          <HorizontalContainer>
            {notificationOptions.map((option) => (
              <div key={option.value} className="flex items-center gap-2">
                <Radio
                  name="notificationType"
                  checked={notificationType.value === option.value}
                  onChange={() => notificationType.setValue(option.value)}
                />
                <span className="text-sm">{option.label}</span>
              </div>
            ))}
          </HorizontalContainer>
        </VerticalContainer>

        <VerticalContainer>
          <Label>Tags</Label>
          <HorizontalContainer>
            <Input
              value={newTag.value}
              onChange={newTag.onChange}
              placeholder="Add tag"
            />
            <Button onClick={handleAddTag}>Add</Button>
          </HorizontalContainer>
          <VerticalContainer>
            {tags.map((tag, index) => (
              <HorizontalContainer key={index}>
                <Input value={tag} onChange={() => {}} disabled />
                <Button onClick={() => remove(index)}>Remove</Button>
              </HorizontalContainer>
            ))}
          </VerticalContainer>
        </VerticalContainer>

        <HorizontalContainer>
          <Button onClick={handleSubmit}>Submit</Button>
          <Button onClick={() => {}}>Cancel</Button>
        </HorizontalContainer>
      </VerticalContainer>
    </PageSection>
  );
}

