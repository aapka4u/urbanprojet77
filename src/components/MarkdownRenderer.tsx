'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import type { Components } from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

/**
 * Custom components for ReactMarkdown
 * Handles internal links and styling
 */
const components: Components = {
  // Handle links - use Next.js Link for internal links
  a: ({ href, children, ...props }) => {
    const isInternal = href?.startsWith('/');

    if (isInternal && href) {
      return (
        <Link
          href={href}
          className="text-blue-600 hover:text-blue-700 underline font-medium transition-colors"
          {...props}
        >
          {children}
        </Link>
      );
    }

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-700 underline transition-colors"
        {...props}
      >
        {children}
      </a>
    );
  },

  // Style headings
  h1: ({ children }) => (
    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 mt-4 leading-tight">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-6 pb-2 border-b border-gray-100">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mt-8 mb-3">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-lg font-semibold text-gray-800 mt-6 mb-2">
      {children}
    </h4>
  ),

  // Style paragraphs
  p: ({ children }) => (
    <p className="text-gray-700 mb-6 leading-relaxed text-lg">
      {children}
    </p>
  ),

  // Style lists
  ul: ({ children }) => (
    <ul className="list-disc list-inside space-y-3 mb-8 text-gray-700 text-lg ml-2">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside space-y-3 mb-8 text-gray-700 text-lg ml-2">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="pl-2">
      {children}
    </li>
  ),

  // Style strong/bold
  strong: ({ children }) => (
    <strong className="font-semibold text-gray-900">
      {children}
    </strong>
  ),

  // Style blockquotes
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-blue-500 pl-6 italic text-gray-600 my-8 bg-gray-50 py-4 rounded-r-lg">
      {children}
    </blockquote>
  ),

  // Style horizontal rules
  hr: () => (
    <hr className="my-12 border-t border-gray-200" />
  ),

  // Style tables (Requires remark-gfm)
  table: ({ children }) => (
    <div className="overflow-x-auto my-8 border border-gray-200 rounded-lg shadow-sm">
      <table className="min-w-full divide-y divide-gray-200">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-gray-50">
      {children}
    </thead>
  ),
  tbody: ({ children }) => (
    <tbody className="bg-white divide-y divide-gray-200">
      {children}
    </tbody>
  ),
  tr: ({ children }) => (
    <tr className="hover:bg-gray-50 transition-colors">
      {children}
    </tr>
  ),
  th: ({ children }) => (
    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
      {children}
    </td>
  ),

  // Style code blocks
  code: ({ className, children }) => {
    const isInline = !className;

    if (isInline) {
      return (
        <code className="bg-gray-100 text-gray-800 px-1.5 py-0.5 rounded text-sm font-mono border border-gray-200">
          {children}
        </code>
      );
    }

    return (
      <code className={`${className} block bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto text-sm font-mono my-6 shadow-md`}>
        {children}
      </code>
    );
  },

  // Style pre blocks
  pre: ({ children }) => (
    <pre className="bg-transparent p-0 mb-0">
      {children}
    </pre>
  ),
};

export function MarkdownRenderer({ content, className = '' }: MarkdownRendererProps) {
  return (
    <div className={`prose prose-lg max-w-none ${className}`}>
      <ReactMarkdown 
        components={components} 
        remarkPlugins={[remarkGfm]}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

export default MarkdownRenderer;
