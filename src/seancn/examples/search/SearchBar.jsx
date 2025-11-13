import { Input, Button, HorizontalContainer } from "../../components";
import { useDebounce } from "../../hooks/useDebounce";
import { useControlled } from "../../hooks/useControlled";

/**
 * Basic debounced search bar.
 * Uses: Input, Button, HorizontalContainer
 * Hooks: useDebounce, useControlled
 */
export function SearchBar() {
  const search = useControlled("");
  const _debouncedSearch = useDebounce(search.value, 300);

  const handleSearch = () => {
    // Perform search with _debouncedSearch value
  };

  return (
    <HorizontalContainer>
      <Input
        value={search.value}
        onChange={search.onChange}
        placeholder="Search..."
      />
      <Button onClick={handleSearch}>Search</Button>
    </HorizontalContainer>
  );
}

