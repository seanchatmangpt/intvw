import {
  Input,
  Select,
  Checkbox,
  HorizontalContainer,
  VerticalContainer,
} from "../../components";
import { useDebounce } from "../../hooks/useDebounce";
import { useList } from "../../hooks/useList";
import { useControlled } from "../../hooks/useControlled";

/**
 * Search bar with checkbox filters.
 * Uses: Input, Select, Checkbox, HorizontalContainer, VerticalContainer
 * Hooks: useDebounce, useList, useControlled
 */
export function SearchWithFilters() {
  const search = useControlled("");
  const category = useControlled("all");
  const _debouncedSearch = useDebounce(search.value, 300);

  const { list: activeFilters, add, remove } = useList([]);

  const categoryOptions = [
    { label: "All Categories", value: "all" },
    { label: "Furniture", value: "furniture" },
    { label: "Lighting", value: "lighting" },
  ];

  const filterOptions = [
    { id: "approved", label: "Approved Only" },
    { id: "featured", label: "Featured" },
    { id: "new", label: "New Items" },
  ];

  const toggleFilter = (filterId) => {
    if (activeFilters.includes(filterId)) {
      remove(activeFilters.indexOf(filterId));
    } else {
      add(filterId);
    }
  };

  return (
    <VerticalContainer>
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
      </HorizontalContainer>
      <HorizontalContainer>
        {filterOptions.map((filter) => (
          <div key={filter.id} className="flex items-center gap-2">
            <Checkbox
              checked={activeFilters.includes(filter.id)}
              onChange={() => toggleFilter(filter.id)}
            />
            <span className="text-sm">{filter.label}</span>
          </div>
        ))}
      </HorizontalContainer>
    </VerticalContainer>
  );
}

