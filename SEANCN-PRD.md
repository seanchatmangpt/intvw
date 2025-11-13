Perfect, let’s canonize it as **`seancn`**: your own shadcn-style kit that uses a **Tailwind-clone utility layer** (same class names, no Tailwind installed).

I’ll give you:

1. `seancn.css` – your Tailwind-style utilities.
2. Core `seancn` components wired to those utilities: `Button`, `Input`, `Label`, `Card`, `Table`, `Toolbar`.
3. A quick example of usage.

You can drop this straight into a React project and say:

> “I built a small seancn UI library for my interview work.”

---

## 1. `seancn.css` – Tailwind-clone utilities

Create `src/seancn.css` and import it once in `main.jsx` or `index.jsx`:

```css
/* layout */
.flex        { display: flex; }
.inline-flex { display: inline-flex; }
.flex-col    { flex-direction: column; }
.items-center{ align-items: center; }
.items-start { align-items: flex-start; }
.items-end   { align-items: flex-end; }
.justify-center { justify-content: center; }
.justify-between{ justify-content: space-between; }
.justify-start  { justify-content: flex-start; }
.justify-end    { justify-content: flex-end; }
.flex-wrap      { flex-wrap: wrap; }

/* spacing */
.gap-1 { gap: 0.25rem; }
.gap-2 { gap: 0.5rem; }
.gap-3 { gap: 0.75rem; }
.gap-4 { gap: 1rem; }

.p-2  { padding: 0.5rem; }
.p-3  { padding: 0.75rem; }
.p-4  { padding: 1rem; }
.px-2 { padding-left: 0.5rem; padding-right: 0.5rem; }
.px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
.py-1 { padding-top: 0.25rem; padding-bottom: 0.25rem; }
.py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }

/* width / max-width */
.w-full   { width: 100%; }
.max-w-md { max-width: 28rem; }
.max-w-lg { max-width: 32rem; }
.max-w-xl { max-width: 36rem; }
.max-w-3xl{ max-width: 48rem; }

/* border / radius */
.border     { border: 1px solid #000; }
.border-b   { border-bottom: 1px solid #000; }
.rounded    { border-radius: 0.25rem; }
.rounded-md { border-radius: 0.375rem; }

/* text */
.text-xs    { font-size: 0.75rem; }
.text-sm    { font-size: 0.875rem; }
.text-base  { font-size: 1rem; }
.font-medium   { font-weight: 500; }
.font-semibold { font-weight: 600; }
.text-muted { color: #555; }

/* surface colors */
.bg-surface { background-color: #f7f7f7; }
.bg-muted   { background-color: #e5e5e5; }
.bg-white   { background-color: #ffffff; }

/* shadow */
.shadow-sm  { box-shadow: 0 1px 2px rgba(0,0,0,0.08); }

/* vertical align */
.align-middle { vertical-align: middle; }
```

In `main.jsx`:

```jsx
import "./seancn.css";
```

---

## 2. `seancn` components

Put these in `src/seancn/…`. All neutral, no asset semantics.

### 2.1 `seancn/button.jsx`

```jsx
export function Button({ children, className = "", ...props }) {
  return (
    <button
      className={
        "inline-flex items-center justify-center px-3 py-2 border rounded-md bg-surface text-sm " +
        "hover:bg-muted " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}
```

### 2.2 `seancn/input.jsx`

```jsx
export function Input({ className = "", ...props }) {
  return (
    <input
      className={
        "border rounded px-2 py-1 text-sm w-full " + className
      }
      {...props}
    />
  );
}
```

### 2.3 `seancn/label.jsx`

```jsx
export function Label({ children, className = "", ...props }) {
  return (
    <label
      className={"text-xs font-medium text-muted " + className}
      {...props}
    >
      {children}
    </label>
  );
}
```

### 2.4 `seancn/select.jsx`

```jsx
export function Select({ className = "", children, ...props }) {
  return (
    <select
      className={
        "border rounded px-2 py-1 text-sm " + className
      }
      {...props}
    >
      {children}
    </select>
  );
}
```

### 2.5 `seancn/checkbox.jsx`

```jsx
export function Checkbox({ className = "", ...props }) {
  return (
    <input
      type="checkbox"
      className={"border rounded " + className}
      {...props}
    />
  );
}
```

### 2.6 `seancn/card.jsx`

```jsx
export function Card({ children, className = "", ...props }) {
  return (
    <div
      className={
        "border rounded-md bg-white shadow-sm p-4 " + className
      }
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }) {
  return <div className={"mb-3 " + className}>{children}</div>;
}

export function CardTitle({ children, className = "" }) {
  return (
    <h2 className={"text-base font-semibold " + className}>
      {children}
    </h2>
  );
}

export function CardBody({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}
```

### 2.7 `seancn/table.jsx`

```jsx
export function Table({ className = "", ...props }) {
  return (
    <table
      className={"w-full border-collapse " + className}
      {...props}
    />
  );
}

export function THead(props) {
  return <thead {...props} />;
}

export function TBody(props) {
  return <tbody {...props} />;
}

export function TR(props) {
  return <tr {...props} />;
}

export function TH({ className = "", ...props }) {
  return (
    <th
      className={
        "border px-2 py-1 text-left text-xs font-medium bg-muted align-middle " +
        className
      }
      {...props}
    />
  );
}

export function TD({ className = "", ...props }) {
  return (
    <td
      className={
        "border px-2 py-1 text-sm align-middle " + className
      }
      {...props}
    />
  );
}
```

### 2.8 `seancn/toolbar.jsx`

```jsx
export function Toolbar({ children, className = "" }) {
  return (
    <div
      className={
        "flex flex-wrap items-center justify-between gap-2 mb-3 " +
        className
      }
    >
      {children}
    </div>
  );
}

export function ToolbarGroup({ children, className = "" }) {
  return (
    <div className={"flex flex-wrap items-center gap-2 " + className}>
      {children}
    </div>
  );
}
```

---

## 3. Example usage (for a 3D asset search shell)

Just to see it wired once:

```jsx
import { Card, CardHeader, CardTitle, CardBody } from "./seancn/card";
import { Toolbar, ToolbarGroup } from "./seancn/toolbar";
import { Label } from "./seancn/label";
import { Input } from "./seancn/input";
import { Select } from "./seancn/select";
import { Checkbox } from "./seancn/checkbox";
import { Table, THead, TBody, TR, TH, TD } from "./seancn/table";

export function AssetSearchShell({ rows }) {
  // state + derived logic here (query, filters, sort, etc.)

  return (
    <Card className="max-w-3xl w-full">
      <CardHeader>
        <CardTitle>assets</CardTitle>
      </CardHeader>
      <CardBody>
        <Toolbar>
          <ToolbarGroup>
            <Label>
              text
              <Input /* value/onChange */ />
            </Label>
            <Label>
              type
              <Select>{/* options */}</Select>
            </Label>
            <Label>
              status
              <Select>{/* options */}</Select>
            </Label>
          </ToolbarGroup>
          <ToolbarGroup>
            <Label className="flex items-center gap-1">
              <Checkbox /* checked/onChange */ />
              <span className="text-xs">approved only</span>
            </Label>
          </ToolbarGroup>
        </Toolbar>

        <Table>
          <THead>
            <TR>
              <TH>id</TH>
              <TH>name</TH>
              <TH>type</TH>
              <TH>status</TH>
            </TR>
          </THead>
          <TBody>
            {rows.map((r) => (
              <TR key={r.id}>
                <TD>{r.id}</TD>
                <TD>{r.name}</TD>
                <TD>{r.type}</TD>
                <TD>{r.status}</TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </CardBody>
    </Card>
  );
}
```

---

If you’d like, next I can:

* Turn this into **WebStorm file templates + live templates** (e.g. `seancn-card`, `seancn-table`), or
* Write the **minimal README blurb** you can show/mention: “This is `seancn`, a tiny UI layer I built to move faster in React interviews and asset tools.”
