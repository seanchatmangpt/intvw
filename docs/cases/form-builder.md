# Business Case: Dynamic Form Builder

Build a form builder that allows users to create dynamic forms by adding/removing fields.

## Requirements

### Core Features
1. **Field Management**
   - Add new form fields
   - Remove existing fields
   - Reorder fields (drag and drop or up/down buttons)
   - Edit field properties

2. **Field Types**
   - Text input
   - Textarea
   - Select dropdown
   - Checkbox
   - Radio buttons
   - Date picker

3. **Field Properties**
   - Field label
   - Field type
   - Required/optional
   - Placeholder text
   - Default value
   - Validation rules

4. **Form Preview**
   - Live preview of the form
   - Test form submission
   - Show validation errors

5. **Form Actions**
   - Save form configuration
   - Export form JSON
   - Clear all fields
   - Duplicate form

## Implementation Guide

### Step 1: Define Field Structure
```jsx
const fieldTypes = [
  { value: "text", label: "Text Input" },
  { value: "textarea", label: "Textarea" },
  { value: "select", label: "Select" },
  { value: "checkbox", label: "Checkbox" },
  { value: "radio", label: "Radio" },
  { value: "date", label: "Date" },
];
```

### Step 2: Manage Form Fields
```jsx
import { useList } from "./seancn/hooks/useList";

function FormBuilder() {
  const { list: fields, add, remove, update } = useList([]);
  
  const addField = () => {
    add({
      id: Date.now(),
      type: "text",
      label: "New Field",
      required: false,
      placeholder: "",
      defaultValue: "",
    });
  };
  
  const removeField = (index) => {
    remove(index);
  };
  
  const updateField = (index, updates) => {
    update(index, { ...fields[index], ...updates });
  };
}
```

### Step 3: Field Editor Component
```jsx
import { Input, Select, Checkbox, Button, VerticalContainer, HorizontalContainer } from "./seancn/components";
import { useControlled } from "./seancn/hooks/useControlled";

function FieldEditor({ field, index, onUpdate, onRemove }) {
  const label = useControlled(field.label);
  const type = useControlled(field.type);
  const required = useControlled(field.required);
  const placeholder = useControlled(field.placeholder);
  
  const handleUpdate = () => {
    onUpdate(index, {
      label: label.value,
      type: type.value,
      required: required.value,
      placeholder: placeholder.value,
    });
  };
  
  return (
    <VerticalContainer>
      <HorizontalContainer>
        <Input value={label.value} onChange={label.onChange} placeholder="Field Label" />
        <Select
          options={fieldTypes}
          value={type.value}
          onChange={type.onChange}
        />
        <Checkbox
          checked={required.value}
          onChange={(e) => required.setValue(e.target.checked)}
        />
        <span>Required</span>
        <Button onClick={handleUpdate}>Update</Button>
        <Button onClick={() => onRemove(index)}>Remove</Button>
      </HorizontalContainer>
      <Input
        value={placeholder.value}
        onChange={placeholder.onChange}
        placeholder="Placeholder text"
      />
    </VerticalContainer>
  );
}
```

### Step 4: Form Preview
```jsx
function FormPreview({ fields }) {
  const formData = {};
  fields.forEach(field => {
    formData[field.id] = useControlled(field.defaultValue || "");
  });
  
  const renderField = (field) => {
    switch (field.type) {
      case "text":
        return (
          <Input
            value={formData[field.id].value}
            onChange={formData[field.id].onChange}
            placeholder={field.placeholder}
            required={field.required}
          />
        );
      case "select":
        return (
          <Select
            options={field.options || []}
            value={formData[field.id].value}
            onChange={formData[field.id].onChange}
          />
        );
      // ... other field types
      default:
        return null;
    }
  };
  
  return (
    <VerticalContainer>
      {fields.map((field, index) => (
        <div key={field.id}>
          <Label>{field.label}{field.required && " *"}</Label>
          {renderField(field)}
        </div>
      ))}
      <Button onClick={() => console.log(formData)}>Submit</Button>
    </VerticalContainer>
  );
}
```

### Step 5: Two-Panel Layout
```jsx
import { HorizontalContainer, VerticalContainer } from "./seancn/components";

function FormBuilder() {
  return (
    <HorizontalContainer className="gap-4">
      <div className="flex-1">
        <h2>Form Builder</h2>
        <VerticalContainer>
          {fields.map((field, index) => (
            <FieldEditor
              key={field.id}
              field={field}
              index={index}
              onUpdate={updateField}
              onRemove={removeField}
            />
          ))}
          <Button onClick={addField}>Add Field</Button>
        </VerticalContainer>
      </div>
      <div className="flex-1">
        <h2>Preview</h2>
        <FormPreview fields={fields} />
      </div>
    </HorizontalContainer>
  );
}
```

### Step 6: Form Actions
```jsx
function FormBuilder() {
  const handleSave = () => {
    const formConfig = {
      fields: fields,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem("formConfig", JSON.stringify(formConfig));
  };
  
  const handleExport = () => {
    const json = JSON.stringify(fields, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "form.json";
    a.click();
  };
  
  const handleClear = () => {
    fields.forEach((_, index) => remove(index));
  };
  
  return (
    <HorizontalContainer>
      <Button onClick={handleSave}>Save</Button>
      <Button onClick={handleExport}>Export JSON</Button>
      <Button onClick={handleClear}>Clear All</Button>
    </HorizontalContainer>
  );
}
```

## Advanced Features

### Field Reordering
```jsx
function FormBuilder() {
  const moveField = (index, direction) => {
    if (direction === "up" && index > 0) {
      const field = fields[index];
      remove(index);
      // Insert at index - 1
      const newFields = [...fields];
      newFields.splice(index - 1, 0, field);
      setFields(newFields);
    } else if (direction === "down" && index < fields.length - 1) {
      const field = fields[index];
      remove(index);
      const newFields = [...fields];
      newFields.splice(index + 1, 0, field);
      setFields(newFields);
    }
  };
}
```

### Validation Rules
```jsx
function FieldEditor({ field, onUpdate }) {
  const validation = useControlled(field.validation || "");
  
  const validationOptions = [
    { value: "none", label: "None" },
    { value: "email", label: "Email" },
    { value: "number", label: "Number" },
    { value: "minLength", label: "Min Length" },
  ];
  
  // Add validation rule to field
}
```

## Evaluation Criteria

### Must Have
- ✅ Add/remove fields works
- ✅ Field properties editable
- ✅ Form preview works
- ✅ Multiple field types supported

### Should Have
- ✅ Field reordering
- ✅ Save/export functionality
- ✅ Validation rules
- ✅ Clean UI/UX

### Nice to Have
- ✅ Drag and drop
- ✅ Field templates
- ✅ Form templates
- ✅ Advanced validation

## Time Estimate

- **Basic Version**: 60-90 minutes
- **Full Features**: 90-120 minutes
- **Polished**: 120-150 minutes

## Tips

1. Start with basic add/remove fields
2. Add field editor UI
3. Implement form preview
4. Add field types incrementally
5. Add save/export last
6. Handle edge cases (empty form, invalid fields)

