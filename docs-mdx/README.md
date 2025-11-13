# MDX Documentation

This directory contains MDX documentation files for the seancn component library.

## Structure

The documentation structure follows the Turtle ontology defined for the MDX documentation site:

- **Top-level pages**: `index.mdx`, `getting-started.mdx`
- **Component pages**: `components/atoms/*.mdx`
- **Example pages**: `examples/*/index.mdx` and individual example pages

## Usage

### Importing MDX Files

MDX files can be imported directly in React components:

```jsx
import IndexPage from '../docs-mdx/index.mdx';

function App() {
  return <IndexPage />;
}
```

### Using Components in MDX

MDX files can import and use React components:

```mdx
import { Button } from '../../src/seancn/components';

# My Page

<Button>Click Me</Button>
```

## Building

MDX files are processed by Vite during build. The `@mdx-js/rollup` plugin handles MDX compilation.

## Development

To view MDX files during development, import them in your React app:

```jsx
import { MDXProvider } from '@mdx-js/react';
import IndexPage from './docs-mdx/index.mdx';

function App() {
  return (
    <MDXProvider>
      <IndexPage />
    </MDXProvider>
  );
}
```

