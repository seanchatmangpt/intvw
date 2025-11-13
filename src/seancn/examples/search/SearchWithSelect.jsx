import { Input, Select, Button, HorizontalContainer } from "../../components";
import { useDebounce } from "../../hooks/useDebounce";
import { useControlled } from "../../hooks/useControlled";

/**
 * Search bar with category select.
 * Uses: Input, Select, Button, HorizontalContainer
 * Hooks: useDebounce, useControlled
 */
export function SearchWithSelect() {
  const search = useControlled("");
  const category = useControlled("all");
  const _debouncedSearch = useDebounce(search.value, 300);

  const categoryOptions = [
    { label: "All Categories", value: "all" },
    { label: "Furniture", value: "furniture" },
    { label: "Lighting", value: "lighting" },
    { label: "Decor", value: "decor" },
  ];

  const handleSearch = () => {
    // Perform search with _debouncedSearch and category.value
  };

  return (
    <HorizontalContainer>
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
      <Button onClick={handleSearch}>Search</Button>
    </HorizontalContainer>
  );
}

