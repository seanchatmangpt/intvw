/**
 * MDX Layout Component
 * 
 * Provides consistent layout for MDX documentation pages.
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - MDX content
 * @param {string} [props.title] - Page title
 */
export function MDXLayout({ children, title }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {title && <h1 className="text-3xl font-bold mb-6">{title}</h1>}
      <div className="prose prose-lg max-w-none">
        {children}
      </div>
    </div>
  );
}

