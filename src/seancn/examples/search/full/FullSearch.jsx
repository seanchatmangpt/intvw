import {
  Input,
  Select,
  Checkbox,
  Radio,
  Button,
  HorizontalContainer,
  VerticalContainer,
} from "../../../components";
import { useDebounce } from "../../../hooks/useDebounce";
import { useList } from "../../../hooks/useList";
import { useThrottle } from "../../../hooks/useThrottle";
import { useControlled } from "../../../hooks/useControlled";

/**
 * Maximal search composition containing all search patterns in one reference.
 * Uses: Input, Select, Checkbox, Radio, Button, HorizontalContainer, VerticalContainer
 * Hooks: useDebounce, useList, useThrottle, useControlled
 */
export function FullSearch() {
  const search = useControlled("");
  const category = useControlled("all");
  const _debouncedSearch = useDebounce(search.value, 300);
  const _throttledSearch = useThrottle(search.value, 500);

  const { list: activeFilters, add, remove } = useList([]);

  const categoryOptions = [
    { label: "All Categories", value: "all" },
    { label: "Furniture", value: "furniture" },
    { label: "Lighting", value: "lighting" },
    { label: "Decor", value: "decor" },
  ];

  const sortOptions = [
    { value: "relevance", label: "Relevance" },
    { value: "date", label: "Date" },
    { value: "name", label: "Name" },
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
    <VerticalContainer className="gap-6">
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
        <Button onClick={() => {}}>Search</Button>
        <Button onClick={() => {}}>Clear</Button>
      </HorizontalContainer>

      <HorizontalContainer>
        <span className="text-sm">Sort by:</span>
        {sortOptions.map((option) => (
          <div key={option.value} className="flex items-center gap-2">
            <Radio
              name="sortBy"
              checked={category.value === option.value}
              onChange={() => category.setValue(option.value)}
            />
            <span className="text-sm">{option.label}</span>
          </div>
        ))}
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

