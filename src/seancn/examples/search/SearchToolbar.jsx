import { Input, Select, Button, HorizontalContainer } from "../../components";
import { useDebounce } from "../../hooks/useDebounce";
import { useControlled } from "../../hooks/useControlled";

/**
 * Search controls + actions toolbar.
 * Uses: HorizontalContainer, Input, Select, Button
 * Hooks: useDebounce
 */
export function SearchToolbar() {
  const search = useControlled("");
  const category = useControlled("all");
  const _debouncedSearch = useDebounce(search.value, 300);

  const categoryOptions = [
    { label: "All", value: "all" },
    { label: "Furniture", value: "furniture" },
    { label: "Lighting", value: "lighting" },
  ];

  return (
    <HorizontalContainer className="justify-between">
      <div className="flex items-center gap-2">
        <Input
          value={search.value}
          onChange={search.onChange}
          placeholder="Search..."
        />
        <Select
          options={categoryOptions}
          value={category.value}
          onChange={category.onChange}
        />
      </div>
      <div className="flex items-center gap-2">
        <Button onClick={() => {}}>Clear</Button>
        <Button onClick={() => {}}>Export</Button>
      </div>
    </HorizontalContainer>
  );
}

