---
name: astro-syntax
description: Best practices and guidelines for writing clean and correct Astro syntax, handling frontmatter, imports, layouts, conditional rendering, and components.
---

# Astro Syntax & Component Development Guide

This skill provides guidelines and best practices for writing high-quality Astro components (`.astro` files) in this workspace.

## 1. File Structure

Every Astro component consists of two main parts: the Component Script (frontmatter) and the Component Template (HTML/JSX).

```astro
---
// 1. Component Script (TypeScript/JavaScript)
// Imports, props definition, data fetching, logic
import Header from './Header.astro';

interface Props {
  title: string;
  description?: string;
}

const { title, description = "Default description" } = Astro.props;
---

<!-- 2. Component Template (HTML / JSX-like) -->
<article>
  <h1>{title}</h1>
  {description && <p>{description}</p>}
  <Header />
</article>
```

## 2. Frontmatter Best Practices

- Strict TypeScript: Always type `Astro.props` using a TypeScript `interface Props`.
- Top-level Imports: Keep all imports at the very top of the frontmatter section.
- No Client-side Code: Do not define client-side event listeners or reference window/document objects inside the frontmatter (it runs strictly at build/server time).

## 3. Template Syntax Rules

### Class Name Attribute

- Always use standard `class` (instead of React's `className`) in Astro template tags.
- Use `class:list` for conditional/array/object class styling:
  ```astro
  <div class:list={['base-class', { 'active-class': isActive }]} />
  ```

### Conditional & Loop Rendering

- Use standard JS logical expressions (`&&`, `? :`) and `.map()` for lists:
  ```astro
  <ul>
    {items.map((item) => <li>{item.name}</li>)}
  </ul>
  ```

### HTML Comments vs JS Comments

- Inside HTML sections, use standard HTML comments `<!-- comment -->`.
- Inside curly braces `{}` within HTML, use JS comments `/* comment */`.

## 4. Scripts & Styles

### Scoped CSS

- Astro `<style>` tags are scoped by default. Do not use global styling unless using `is:global` or explicitly needed.
- CSS variables can be passed from frontmatter/props to style tags:
  ```astro
  ---
  const { themeColor } = Astro.props;
  ---
  <div class="box">Content</div>
  <style define:vars={{ themeColor }}>
    .box {
      color: var(--themeColor);
    }
  </style>
  ```

### Client-side Scripts

- Use standard `<script>` tags for client-side behavior. Astro bundles and optimizes them automatically.
- Do not add inline event handlers (e.g. `onclick="..."`) inside HTML tags. Instead, select the element and add listeners inside a `<script>` tag.
