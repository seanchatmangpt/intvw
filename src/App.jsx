import { useState, useEffect } from "react";

export default function App() {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((res) => res.json())
      .then(setRows)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <DataTable rows={rows} />
    </div>
  );
}

export function DataTable({ rows }) {
  const sx = {
    table: {
      width: "100%",
      borderCollapse: "collapse",
    },
    th: {
      border: "1px solid #000",
      padding: "4px 6px",
      textAlign: "left",
    },
    td: {
      border: "1px solid #000",
      padding: "4px 6px",
    },
    row: {},
    headRow: {},
  };

  return (
    <div
      style={{
        maxWidth: "800px",
      }}
    >
      <SearchForm />
      <table style={sx.table}>
        <thead>
          <tr style={sx.headRow}>
            <th style={sx.th}>a</th>
            <th style={sx.th}>b</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={sx.row}>
              <td style={sx.td}>{r.id}</td>
              <td style={sx.td}>{r.title}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SearchForm({ val, onChangeVal, onSubmitVal }) {
  const sxForm = {
    form: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      margin: "0.5rem 0",
    },
    input: {
      padding: "0.35rem 0.5rem",
      border: "1px solid #000",
      borderRadius: "0.25rem",
      fontSize: "0.9rem",
      flex: "1",
    },
    btn: {
      padding: "0.35rem 0.75rem",
      border: "1px solid #000",
      borderRadius: "0.25rem",
      background: "#f5f5f5",
      cursor: "pointer",
    },
  };

  return (
    <div>
      <form
        style={sxForm.form}
        onSubmit={(e) => {
          e.preventDefault();
          onSubmitVal && onSubmitVal();
        }}
      >
        <input
          style={sxForm.input}
          value={val}
          onChange={(e) => onChangeVal && onChangeVal(e.target.value)}
        />
        <button style={sxForm.btn} type="submit">
          ok
        </button>
      </form>
    </div>
  );
}
