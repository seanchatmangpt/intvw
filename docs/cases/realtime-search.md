# Business Case: Real-time Search

Build a real-time search interface with API integration, debouncing, and result display.

## Requirements

### Core Features
1. **Search Input**
   - Real-time search as user types
   - Debounced API calls (300ms delay)
   - Clear search button
   - Search history (optional)

2. **API Integration**
   - Fetch results from API endpoint
   - Handle loading states
   - Handle error states
   - Cancel pending requests

3. **Results Display**
   - Show search results in list/table
   - Highlight search terms
   - Show "no results" message
   - Show result count

4. **Advanced Features**
   - Filter results by category
   - Sort results
   - Pagination for large result sets
   - Recent searches

## Mock API

```jsx
// Simulated API
async function searchAPI(query) {
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay
  
  const mockResults = [
    { id: 1, title: "Result 1", category: "A", description: "Description 1" },
    { id: 2, title: "Result 2", category: "B", description: "Description 2" },
    // ...
  ];
  
  return mockResults.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase())
  );
}
```

## Implementation Guide

### Step 1: Basic Search with Debouncing
```jsx
import { Input, Button, HorizontalContainer } from "./seancn/components";
import { useControlled } from "./seancn/hooks/useControlled";
import { useDebounce } from "./seancn/hooks/useDebounce";

function RealtimeSearch() {
  const search = useControlled("");
  const debouncedSearch = useDebounce(search.value, 300);
  
  return (
    <HorizontalContainer>
      <Input
        value={search.value}
        onChange={search.onChange}
        placeholder="Search..."
      />
      {search.value && (
        <Button onClick={() => search.setValue("")}>Clear</Button>
      )}
    </HorizontalContainer>
  );
}
```

### Step 2: Add API Integration
```jsx
import { useFetch } from "./seancn/hooks/useFetch";

function RealtimeSearch() {
  const search = useControlled("");
  const debouncedSearch = useDebounce(search.value, 300);
  
  const { data: results, loading, error } = useFetch(
    debouncedSearch ? `/api/search?q=${debouncedSearch}` : null
  );
  
  return (
    <div>
      <Input value={search.value} onChange={search.onChange} />
      {loading && <div>Loading...</div>}
      {error && <div>Error: {error.message}</div>}
      {results && <ResultsList results={results} />}
    </div>
  );
}
```

### Step 3: Custom Hook for Search
```jsx
function useSearch(query) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    
    let cancelled = false;
    
    async function fetchResults() {
      setLoading(true);
      setError(null);
      
      try {
        const data = await searchAPI(query);
        if (!cancelled) {
          setResults(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    
    fetchResults();
    
    return () => {
      cancelled = true;
    };
  }, [query]);
  
  return { results, loading, error };
}

// Usage
function RealtimeSearch() {
  const search = useControlled("");
  const debounced = useDebounce(search.value, 300);
  const { results, loading, error } = useSearch(debounced);
}
```

### Step 4: Results Display
```jsx
import { VerticalContainer } from "./seancn/components";

function ResultsList({ results, searchTerm }) {
  if (results.length === 0) {
    return <div>No results found</div>;
  }
  
  return (
    <VerticalContainer>
      <div className="text-sm">Found {results.length} results</div>
      {results.map(result => (
        <ResultItem key={result.id} result={result} searchTerm={searchTerm} />
      ))}
    </VerticalContainer>
  );
}

function ResultItem({ result, searchTerm }) {
  const highlightText = (text, term) => {
    if (!term) return text;
    const regex = new RegExp(`(${term})`, "gi");
    return text.replace(regex, "<mark>$1</mark>");
  };
  
  return (
    <div className="p-4 border">
      <div dangerouslySetInnerHTML={{
        __html: highlightText(result.title, searchTerm)
      }} />
      <div className="text-sm text-gray-600">{result.description}</div>
    </div>
  );
}
```

### Step 5: Add Filters
```jsx
import { Select, HorizontalContainer } from "./seancn/components";
import { useControlled } from "./seancn/hooks/useControlled";

function RealtimeSearch() {
  const search = useControlled("");
  const category = useControlled("all");
  const debouncedSearch = useDebounce(search.value, 300);
  
  const { results, loading, error } = useSearch(debouncedSearch);
  
  const filteredResults = useMemo(() => {
    if (category.value === "all") return results;
    return results.filter(r => r.category === category.value);
  }, [results, category.value]);
  
  return (
    <VerticalContainer>
      <HorizontalContainer>
        <Input value={search.value} onChange={search.onChange} />
        <Select
          options={categoryOptions}
          value={category.value}
          onChange={category.onChange}
        />
      </HorizontalContainer>
      <ResultsList results={filteredResults} searchTerm={debouncedSearch} />
    </VerticalContainer>
  );
}
```

### Step 6: Add Search History
```jsx
import { useList } from "./seancn/hooks/useList";

function RealtimeSearch() {
  const { list: history, add } = useList([]);
  
  const handleSearch = (query) => {
    if (query && !history.includes(query)) {
      add(query);
    }
  };
  
  return (
    <div>
      <Input
        value={search.value}
        onChange={search.onChange}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch(search.value);
          }
        }}
      />
      {history.length > 0 && (
        <div>
          <div className="text-sm">Recent searches:</div>
          {history.map((term, index) => (
            <Button key={index} onClick={() => search.setValue(term)}>
              {term}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
```

## Advanced Features

### Pagination
```jsx
import { useTabs } from "./seancn/hooks/useTabs";

function RealtimeSearch() {
  const { active: page, setActive: setPage } = useTabs(0);
  const pageSize = 10;
  const pageResults = results.slice(page * pageSize, (page + 1) * pageSize);
}
```

### Sorting
```jsx
function RealtimeSearch() {
  const [sortBy, setSortBy] = useState("relevance");
  
  const sortedResults = useMemo(() => {
    return [...results].sort((a, b) => {
      if (sortBy === "relevance") return 0; // Already sorted by relevance
      if (sortBy === "date") return b.date - a.date;
      return a.title.localeCompare(b.title);
    });
  }, [results, sortBy]);
}
```

## Evaluation Criteria

### Must Have
- ✅ Search input works
- ✅ Debouncing works correctly
- ✅ API integration works
- ✅ Results display correctly
- ✅ Loading/error states handled

### Should Have
- ✅ Filters work
- ✅ Clear search works
- ✅ No results message
- ✅ Result count shown

### Nice to Have
- ✅ Search history
- ✅ Pagination
- ✅ Sorting
- ✅ Highlighting search terms

## Time Estimate

- **Basic Version**: 30-45 minutes
- **Full Features**: 60-90 minutes
- **Polished**: 90-120 minutes

## Tips

1. Start with basic search and debouncing
2. Add API integration
3. Add results display
4. Add filters and sorting
5. Handle all edge cases
6. Optimize performance

