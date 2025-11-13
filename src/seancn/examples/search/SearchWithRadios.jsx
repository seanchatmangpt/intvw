import { Input, Radio, HorizontalContainer, VerticalContainer } from "../../components";
import { useControlled } from "../../hooks/useControlled";

/**
 * Search bar with radio options.
 * Uses: Input, Radio, HorizontalContainer, VerticalContainer
 * Hooks: useControlled
 */
export function SearchWithRadios() {
  const search = useControlled("");
  const sortBy = useControlled("relevance");

  const sortOptions = [
    { value: "relevance", label: "Relevance" },
    { value: "date", label: "Date" },
    { value: "name", label: "Name" },
  ];

  return (
    <VerticalContainer>
      <HorizontalContainer>
        <Input
          value={search.value}
          onChange={search.onChange}
          placeholder="Search..."
        />
      </HorizontalContainer>
      <HorizontalContainer>
        <span className="text-sm">Sort by:</span>
        {sortOptions.map((option) => (
          <div key={option.value} className="flex items-center gap-2">
            <Radio
              name="sortBy"
              checked={sortBy.value === option.value}
              onChange={() => sortBy.setValue(option.value)}
            />
            <span className="text-sm">{option.label}</span>
          </div>
        ))}
      </HorizontalContainer>
    </VerticalContainer>
  );
}

