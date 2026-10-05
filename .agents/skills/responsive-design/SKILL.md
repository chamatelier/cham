---
name: responsive-design
description: Build, refactor, and review responsive websites and components with a mobile-first approach across all device viewports.
tags: ["web", "design", "css"]
---

# Responsive Web Design Skill

## Purpose

Build, refactor, and review responsive websites and web applications that behave correctly across:

- Mobile phones (320px+)
- Tablets (768px+)
- Laptops / Desktops (1280px+)
- Large desktop / Ultrawide screens (1536px+)

This skill focuses on layout behavior and structural adaptability, not merely shrinking desktop designs. The goal is to produce interfaces that remain usable, accessible, and visually balanced at every viewport width.

## Core Principles

### Design for Behavior, Not Screenshots

Do not implement responsiveness by matching a small number of static breakpoints or screenshots. Instead, determine:

- Semantic structure: How is information structured for natural reading order and hierarchy?
- Fixed elements: Which elements must remain fixed in size or position?
- Shrinkable elements: Which elements can compress without losing functionality?
- Wrapping elements: Which rows should wrap into columns as viewport narrows?
- Restructuring vs. hiding: How should content be reorganized rather than hidden on mobile?
- Scroll regions: Which containers need independent horizontal or vertical scroll?
- Persistent visibility: Which actions/tools must stay accessible at all times?
- Layout mode shifts: When should an element transition (e.g., table to card list, horizontal bar to drawer)?

A responsive implementation should work at continuous widths that were never explicitly specified.

### Mobile-First by Default

Write base styles crafted for the smallest viewport (320px), then layer enhancements using progressive `min-width` media queries:

```css
/* Base styles (Mobile: 320px+) */
.container {
  display: flex;
  flex-direction: column;
  padding: 1rem;
}

/* Tablet: 768px+ */
@media (min-width: 768px) {
  .container {
    padding: 1.5rem;
  }
}

/* Desktop: 1280px+ */
@media (min-width: 1280px) {
  .container {
    flex-direction: row;
    padding: 2rem;
  }
}

/* Large Desktop: 1536px+ */
@media (min-width: 1536px) {
  .container {
    max-width: 1440px;
    margin-inline: auto;
  }
}
```

## Step-by-Step Responsive Workflow

Follow these steps when tasked with making a component or page responsive:

### Step 1: Identify Context & Styling System

- Target Identification: Ask the user which component or page to make responsive, or identify it directly from context.
- Read Code & Styles: Read the target file(s) and all related style files to understand the existing markup, layout hierarchy, and style definitions.
- Determine Styling Paradigm: Identify the project's styling approach (Tailwind CSS, CSS Modules, styled-components, vanilla CSS) and work strictly within that system.

### Step 2: Establish the Mobile-First Strategy & Breakpoints

Define breakpoints progressively:

- Base (320px+): Default mobile view. Single-column layouts, full-width inputs, touch-friendly interactions.
- Tablet (768px+): First breakpoint. Two-column grids, split views, expanded toolbars.
- Desktop (1280px+): Main desktop layout. Sidebars, multi-column grids, full navigation menus.
- Large Desktop (1536px+): Enhanced wide view. Constrained container widths (`max-width`), increased whitespace, or additional secondary panels.

### Step 3: Convert Fixed Layouts to Flexible Ones

- Fluid Dimensions: Replace fixed `px` widths with `max-width`, percentages, or viewport units (`vw`, `vh`, `dvh`).
- CSS Grid: Convert pixel-based grids to fluid layouts using `auto-fit` or `auto-fill` with `minmax()`:
  ```css
  .card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
    gap: 1.5rem;
  }
  ```
- Flexbox Wrapping: Use `flex-wrap: wrap` for content that should reflow as available space shrinks.
- Prevent Flex Overflow: Set appropriate `min-width: 0` on flex children to prevent long text or unbreakable content from overflowing the container:
  ```css
  .flex-child {
    flex: 1 1 0%;
    min-width: 0;
  }
  ```
- Fluid Sizing with `clamp()`: Use `clamp()` for fluid sizing where appropriate:
  ```css
  .hero-banner {
    padding: clamp(1rem, 2.5vw, 2rem);
  }
  ```

### Step 4: Implement Fluid Typography & Readability

- Dynamic Font Scaling: Use `clamp()` for font sizes that scale smoothly between breakpoints:
  ```css
  h1 {
    font-size: clamp(1.75rem, 1.25rem + 2.5vw, 3rem);
  }
  ```
- Proportional Typography: Ensure line heights and letter spacing adjust proportionally as sizes scale.
- Mobile Readability: Keep body text between 16px–18px minimum for readability on mobile and to prevent iOS Safari auto-zoom on inputs.
- Line Length (Measure): Limit line length to 60–80 characters on wide screens using `max-width: 65ch`:
  ```css
  p, .prose {
    max-width: 65ch;
    line-height: 1.6;
  }
  ```

### Step 5: Handle Responsive Images and Media

- Fluid Media Baseline: Add `max-width: 100%` and `height: auto` as a baseline for all images, videos, and media elements.
- Art Direction: Use `<picture>` with `<source>` elements for art direction across breakpoints.
- Resolution Switching: Add `srcset` and `sizes` attributes for resolution switching:
  ```html
  <picture>
    <source media="(min-width: 768px)" srcset="hero-desktop.webp">
    <img src="hero-mobile.webp" alt="Hero banner" loading="lazy" decoding="async">
  </picture>
  ```
- Lazy Loading: Lazy load below-the-fold images with `loading="lazy"`.
- Prevent Layout Shifts: Use `aspect-ratio` to reserve space and prevent layout shifts (CLS):
  ```css
  .aspect-video {
    aspect-ratio: 16 / 9;
    width: 100%;
    object-fit: cover;
  }
  ```

### Step 6: Optimize Touch Interactions for Mobile

- Tap Target Sizing: Ensure tap targets are at least 44x44px (WCAG 2.5.5):
  ```css
  .touch-target {
    min-width: 44px;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  ```
- Interactive Spacing: Add adequate spacing between interactive elements to avoid accidental taps.
- Click/Tap Alternatives: Replace hover-dependent interactions with click/tap alternatives.
- Hover Media Feature: Use `@media (hover: hover)` to scope hover styles strictly to devices that support them:
  ```css
  @media (hover: hover) and (pointer: fine) {
    .btn:hover {
      background-color: var(--btn-hover-bg);
    }
  }
  ```

### Step 7: Handle Navigation Responsively

- Mobile Navigation Pattern: Implement a hamburger menu or bottom navigation bar for mobile viewports.
- Accessible Menu Controls: Ensure the mobile menu is accessible:
  - Focus trap inside open menus/drawers
  - Escape key to close
  - Accessible attributes (`aria-expanded`, `aria-controls`, `aria-label`)
- Sticky Headers: Consider sticky headers with reduced height on scroll for mobile viewports to conserve vertical screen space.

### Step 8: Add Responsive Utility Styles

Add responsive utility styles if they do not already exist in the project:

- Screen-Reader-Only: Visually hidden class for screen-reader-only content:
  ```css
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
  ```
- Responsive Container: Container classes with responsive padding:
  ```css
  .container-responsive {
    width: 100%;
    margin-inline: auto;
    padding-inline: 1rem;
  }
  @media (min-width: 768px) {
    .container-responsive {
      padding-inline: 1.5rem;
    }
  }
  @media (min-width: 1280px) {
    .container-responsive {
      max-width: 1280px;
      padding-inline: 2rem;
    }
  }
  ```

### Step 9: Test Edge Cases

- No Horizontal Scroll: Verify no horizontal scrolling occurs at any viewport width (from 320px upwards).
- Text Overflow: Check that text does not overflow containers; apply `overflow-wrap: break-word` where necessary.
- Overlays & Modals: Ensure modals, dropdowns, and tooltips remain visible, accessible, and usable on small screens.
- Responsive Tables: Verify tables either scroll horizontally (`overflow-x: auto`), stack vertically into card-like blocks, or use a dedicated responsive pattern.

## Best Practices Checklist

- Mobile-First: Base styles for mobile; use `min-width` media queries to add complexity.
- Restructure Over Hiding: Avoid hiding content on mobile just to simplify; restructure instead.
- Real Device Testing: Test with real device widths, not just the browser's responsive mode.
- Relative Units: Use relative units (`rem`, `em`, `%`, `vw`, `vh`) over absolute units (`px`).
- Accessible At All Sizes: Ensure interactive elements and tap targets remain accessible at all sizes.
- Preserve Hierarchy: Preserve content hierarchy and natural reading order across all breakpoints.
