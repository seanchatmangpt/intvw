# Hooks Guide

Complete reference for all seancn React hooks.

## useControlled

Simple two-way binding for form inputs.

```jsx
import { useControlled } from "./seancn/hooks/useControlled";

function MyComponent() {
  const input = useControlled("");
  
  return (
    <Input
      value={input.value}
      onChange={input.onChange}
    />
  );
}
```

**Returns:**
- `value: string` - Current value
- `setValue: (value: string) => void` - Direct setter
- `onChange: (event) => void` - Event handler

**Use when:**
- Building controlled inputs
- Managing form state
- Need simple string state

## useDebounce

Debounce any value with delay.

```jsx
import { useDebounce } from "./seancn/hooks/useDebounce";
import { useControlled } from "./seancn/hooks/useControlled";

function SearchComponent() {
  const input = useControlled("");
  const debounced = useDebounce(input.value, 300);
  
  useEffect(() => {
    // API call with debounced value
    fetchData(debounced);
  }, [debounced]);
  
  return <Input value={input.value} onChange={input.onChange} />;
}
```

**Parameters:**
- `value: T` - Value to debounce
- `delay: number` - Delay in milliseconds

**Returns:**
- `debouncedValue: T` - Debounced value

**Use when:**
- Search inputs
- API calls on input change
- Reducing expensive operations

## useThrottle

Throttle any value with delay.

```jsx
import { useThrottle } from "./seancn/hooks/useThrottle";

function ScrollComponent() {
  const [scrollY, setScrollY] = useState(0);
  const throttled = useThrottle(scrollY, 100);
  
  // throttled updates at most every 100ms
}
```

**Parameters:**
- `value: T` - Value to throttle
- `delay: number` - Delay in milliseconds

**Returns:**
- `throttledValue: T` - Throttled value

**Use when:**
- Scroll events
- Resize events
- Mouse move events
- Need rate limiting (not debouncing)

## useInterval

Interval with start/stop control.

```jsx
import { useInterval } from "./seancn/hooks/useInterval";

function Timer() {
  const [count, setCount] = useState(0);
  const { start, stop } = useInterval(() => {
    setCount(c => c + 1);
  }, 1000);
  
  return (
    <div>
      <div>Count: {count}</div>
      <Button onClick={start}>Start</Button>
      <Button onClick={stop}>Stop</Button>
    </div>
  );
}
```

**Parameters:**
- `callback: () => void` - Function to call
- `ms: number` - Interval in milliseconds

**Returns:**
- `start: () => void` - Start interval
- `stop: () => void` - Stop interval

**Use when:**
- Timers
- Polling
- Auto-refresh
- Countdowns

## useFetch

Basic fetch hook with loading/error states.

```jsx
import { useFetch } from "./seancn/hooks/useFetch";

function DataComponent() {
  const { data, loading, error } = useFetch("/api/data");
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return <div>{JSON.stringify(data)}</div>;
}
```

**Parameters:**
- `url: string | null` - API endpoint
- `deps?: any[]` - Dependency array for refetching

**Returns:**
- `data: T | null` - Fetched data
- `loading: boolean` - Loading state
- `error: Error | null` - Error object

**Use when:**
- Fetching API data
- Need loading/error states
- Simple GET requests

## useList

List management with add/remove/update.

```jsx
import { useList } from "./seancn/hooks/useList";

function TodoList() {
  const { list, add, remove, update } = useList([]);
  
  return (
    <div>
      {list.map((item, index) => (
        <div key={index}>
          {item}
          <Button onClick={() => remove(index)}>Delete</Button>
        </div>
      ))}
      <Button onClick={() => add("New item")}>Add</Button>
    </div>
  );
}
```

**Parameters:**
- `initial?: T[]` - Initial list

**Returns:**
- `list: T[]` - Current list
- `setList: (list: T[]) => void` - Direct setter
- `add: (item: T) => void` - Add item
- `remove: (index: number) => void` - Remove by index
- `update: (index: number, item: T) => void` - Update by index

**Use when:**
- Dynamic lists
- Todo items
- Form arrays
- Managing collections

## useTabs

Tab index management.

```jsx
import { useTabs } from "./seancn/hooks/useTabs";

function TabComponent() {
  const { active, setActive } = useTabs(0);
  
  return (
    <div>
      <Button onClick={() => setActive(0)}>Tab 1</Button>
      <Button onClick={() => setActive(1)}>Tab 2</Button>
      {active === 0 && <div>Tab 1 Content</div>}
      {active === 1 && <div>Tab 2 Content</div>}
    </div>
  );
}
```

**Parameters:**
- `initial?: number` - Initial tab index (default: 0)

**Returns:**
- `active: number` - Current tab index
- `setActive: (index: number) => void` - Set active tab

**Use when:**
- Tab navigation
- Pagination
- Step wizards
- Index-based selection

## Hook Combinations

### Search with Debouncing
```jsx
const input = useControlled("");
const debounced = useDebounce(input.value, 300);
const { data } = useFetch(debounced ? `/api/search?q=${debounced}` : null);
```

### Dynamic Form with List
```jsx
const { list: fields, add, remove } = useList([]);
const newField = useControlled("");

<Button onClick={() => {
  add(newField.value);
  newField.setValue("");
}}>Add Field</Button>
```

### Pagination with Tabs
```jsx
const { active: page, setActive: setPage } = useTabs(0);
const pageSize = 10;
const startIndex = page * pageSize;
const pageData = data.slice(startIndex, startIndex + pageSize);
```

