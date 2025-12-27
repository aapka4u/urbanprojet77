# Contributing Guidelines

Guidelines for contributing to URBAN PROJET 77 website development.

## Table of Contents

- [Development Setup](#development-setup)
- [Code Style](#code-style)
- [Git Workflow](#git-workflow)
- [Component Guidelines](#component-guidelines)
- [Testing](#testing)
- [Documentation](#documentation)

---

## Development Setup

### Prerequisites

- Node.js 18+ or 20+
- npm or yarn
- Git
- Code editor (VS Code recommended)

### Initial Setup

```bash
# Clone repository
git clone <repository-url>
cd urbanprojet77

# Install dependencies
npm install

# Configure environment
cp .env.local.example .env.local
# Edit .env.local with your credentials

# Start development server
npm run dev
```

---

## Code Style

### TypeScript

- **Always use TypeScript** for new files
- **Define interfaces** for props and data structures
- **Use type inference** where appropriate
- **Avoid `any`** - use proper types

**Example:**
```typescript
interface ComponentProps {
  title: string;
  optional?: boolean;
}

export function Component({ title, optional = false }: ComponentProps) {
  // ...
}
```

### React Components

- **Use functional components** with hooks
- **Add `'use client'`** only when needed (hooks, event handlers)
- **Keep components small** and focused
- **Extract reusable logic** into hooks

**Example:**
```typescript
'use client';

import { useState } from 'react';

export function MyComponent() {
  const [state, setState] = useState(false);
  // ...
}
```

### Styling

- **Use Tailwind CSS** for all styling
- **Mobile-first** approach
- **Responsive classes:** `md:`, `lg:`, `xl:`
- **Consistent spacing:** Use Tailwind spacing scale

**Example:**
```tsx
<div className="container mx-auto px-4 py-8 md:py-12">
  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
    Title
  </h1>
</div>
```

### File Naming

- **Components:** PascalCase (`Header.tsx`, `ContactForm.tsx`)
- **Utilities:** camelCase (`analytics.ts`, `seo.ts`)
- **Hooks:** camelCase with `use` prefix (`useConsent.ts`)
- **Constants:** camelCase (`constants.ts`)

---

## Git Workflow

### Branch Naming

- `feature/feature-name` - New features
- `fix/bug-description` - Bug fixes
- `docs/documentation-update` - Documentation
- `refactor/component-name` - Code refactoring

### Commit Messages

Follow conventional commits:

```
type(scope): subject

body (optional)

footer (optional)
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code refactoring
- `test`: Tests
- `chore`: Maintenance

**Examples:**
```
feat(components): add MobileStickyCTA component

fix(analytics): correct consent check in trackConversion

docs(readme): update deployment instructions
```

### Pull Request Process

1. **Create branch** from `main`
2. **Make changes** and commit
3. **Test locally** (`npm run dev`, `npm run build`)
4. **Run QA checks** (`npm run qa`)
5. **Create pull request** with description
6. **Review feedback** and make changes
7. **Merge** after approval

---

## Component Guidelines

### Component Structure

```typescript
'use client'; // Only if needed

import { dependencies } from '@/lib/...';

interface ComponentProps {
  // Props definition
}

export function Component({ prop1, prop2 }: ComponentProps) {
  // Hooks
  // State
  // Effects
  // Handlers
  // Render
  return (
    // JSX
  );
}

export default Component;
```

### Props Interface

Always define props interface:

```typescript
interface MyComponentProps {
  title: string;           // Required
  description?: string;     // Optional
  variant?: 'primary' | 'secondary'; // With default
}
```

### Accessibility

- **ARIA labels** for interactive elements
- **Semantic HTML** (use proper tags)
- **Keyboard navigation** support
- **Focus states** visible
- **Alt text** for images

**Example:**
```tsx
<button
  onClick={handleClick}
  aria-label="Close menu"
  className="focus:ring-2 focus:ring-blue-500"
>
  <span className="sr-only">Close</span>
  <CloseIcon />
</button>
```

### Performance

- **Lazy load** images below fold
- **Use Next.js Image** component
- **Code splitting** for large components
- **Memoization** for expensive computations

---

## Testing

### Manual Testing Checklist

Before submitting PR:

- [ ] **Local build** succeeds (`npm run build`)
- [ ] **QA checks** pass (`npm run qa`)
- [ ] **Dev server** runs without errors
- [ ] **Mobile responsive** (test on mobile device)
- [ ] **Accessibility** (keyboard navigation, screen reader)
- [ ] **Analytics** tracking works (if applicable)
- [ ] **Forms** submit correctly
- [ ] **Links** work correctly
- [ ] **Images** load properly
- [ ] **No console errors**

### Testing Commands

```bash
# Development
npm run dev              # Test locally

# Build
npm run build           # Verify build succeeds

# QA
npm run qa              # Run quality checks

# SEO
npm run seo:crawl       # Check SEO issues
```

---

## Documentation

### Code Comments

- **Document complex logic**
- **Explain "why" not "what"**
- **Use JSDoc** for functions

**Example:**
```typescript
/**
 * Tracks phone click with beacon transport
 * Uses sendBeacon to ensure tracking before navigation
 */
export function trackPhoneClick() {
  trackConversion('phone_click', {
    event_category: 'engagement',
  }, true); // Use beacon
}
```

### Component Documentation

When adding new components:

1. **Add to COMPONENTS.md** with:
   - Description
   - Props interface
   - Usage examples
   - Dependencies

2. **Add JSDoc** comments in component file

### README Updates

Update README.md when:
- Adding new features
- Changing setup process
- Adding new dependencies
- Changing deployment process

---

## Adding New Features

### Feature Checklist

- [ ] **Plan feature** (discuss if major change)
- [ ] **Create branch** (`feature/feature-name`)
- [ ] **Implement feature**
- [ ] **Add tests** (manual or automated)
- [ ] **Update documentation**
- [ ] **Test on mobile**
- [ ] **Check accessibility**
- [ ] **Run QA checks**
- [ ] **Create PR** with description

### Component Addition

When adding new component:

1. **Create component file** in `src/components/`
2. **Add TypeScript interface** for props
3. **Follow component structure** guidelines
4. **Add to COMPONENTS.md**
5. **Export from** component file
6. **Use in pages** as needed

### Utility Addition

When adding new utility:

1. **Create utility file** in `src/lib/`
2. **Export functions** with JSDoc
3. **Add to API.md** documentation
4. **Use TypeScript** types
5. **Handle errors** gracefully

---

## Code Review

### Review Checklist

- [ ] Code follows style guidelines
- [ ] TypeScript types are correct
- [ ] No console errors or warnings
- [ ] Accessibility considerations
- [ ] Mobile responsive
- [ ] Performance optimized
- [ ] Documentation updated
- [ ] Tests pass

### Review Comments

- **Be constructive** and specific
- **Suggest improvements** with examples
- **Ask questions** if unclear
- **Approve** when ready

---

## Common Patterns

### Conditional Rendering

```tsx
{condition && <Component />}

{condition ? <ComponentA /> : <ComponentB />}
```

### Event Handlers

```tsx
const handleClick = () => {
  // Handler logic
  trackEvent('click');
};

<button onClick={handleClick}>Click</button>
```

### Loading States

```tsx
const [loading, setLoading] = useState(false);

if (loading) {
  return <LoadingSpinner />;
}

return <Content />;
```

### Error Handling

```tsx
try {
  await operation();
} catch (error) {
  console.error('Error:', error);
  // Handle error gracefully
}
```

---

## Best Practices

### Do's

✅ Use TypeScript for type safety
✅ Follow existing code patterns
✅ Write accessible code
✅ Test on mobile devices
✅ Document complex logic
✅ Use semantic HTML
✅ Optimize images
✅ Handle errors gracefully

### Don'ts

❌ Don't use `any` type
❌ Don't commit `.env.local`
❌ Don't skip QA checks
❌ Don't ignore accessibility
❌ Don't hardcode values (use constants)
❌ Don't commit console.logs
❌ Don't skip documentation

---

## Questions?

- Check existing documentation
- Review similar code in codebase
- Ask in PR comments
- Contact: contact@urbanprojet77.com

---

**Thank you for contributing!** 🎉

