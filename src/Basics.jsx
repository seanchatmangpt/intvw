// import { useState, useEffect } from "react";
import { useFetch } from "./seancn/hooks/useFetch.js";
import { useControlled } from "./seancn/hooks/useControlled.js";
import { HorizontalContainer } from "./seancn/index.js";
import { Input, Select, VerticalContainer } from "./seancn/components/index.js";

export default function App() {
  // const [rows, setRows] = useState([]);

  // useEffect(() => {
  //   fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
  //     .then((res) => res.json())
  //     .then(setRows)
  //     .catch((err) => setError(err.message));
  // }, []);

  const search = useControlled("");

  const { data, error, loading } = useFetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data) return null;

  const filteredRows = data.filter((row) => {
    return row.indexOf(search) > -1;
  });

  return (
    <VerticalContainer>
      <HorizontalContainer>
        <Input
          value={search.value}
          onChange={search.onChange}
          placeholder="Search items..."
        />
      </HorizontalContainer>
      <DataTable rows={filteredRows} />
    </VerticalContainer>
  );
}

export function DataTable({ rows }) {
  return (
    <div
      style={{
        maxWidth: "800px",
      }}
    >
      <table style={sx.table}>
        <thead>
          <tr style={sx.headRow}>
            <th style={sx.th}>a</th>
            <th style={sx.th}>b</th>
          </tr>
        </thead>
        <tbody>
          {rows?.map((r, i) => (
            <tr key={i} style={sx.row}>
              <td style={sx.td}>{r.id}</td>
              <td style={sx.td}>{r.title}</td>
            </tr>
          )) || null}
        </tbody>
      </table>
    </div>
  );
}
