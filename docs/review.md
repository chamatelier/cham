# Code Review — Chạm Atelier Homepage

Date: 2026-09-02
Stack: Astro 7 · Tailwind CSS 4 · TypeScript · Bun

## Overall Assessment

The project is well-structured and production-ready. The i18n system, content collections, and component architecture are clean. Below are findings organized by severity.

## 🔴 High Priority

### 1. Header nav link classes are duplicated ~8 times

File: `src/components/Header.astro`

The same `class:list` conditional active-state pattern is copy-pasted for every nav link (desktop + mobile = ~14 blocks). Extract a helper:

```astro
---
const navLinkClass = (path: string) => [
  "py-1 transition-colors relative",
  isActive(path)
    ? "font-bold text-stone-950 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-stone-900"
    : "text-stone-600 hover:text-stone-950"
];
---
```

This reduces ~200 lines of duplicated markup and makes future style changes one-line edits.

### 2. Dark mode CSS exists but is disabled and dead

Files: `src/styles/theme.css`, `src/styles/global.css`, `src/layouts/Layout.astro`

- `theme.css` defines `[data-theme="dark"]` variables
- `global.css` defines `@custom-variant dark`
- `Layout.astro` hardcodes `data-theme="light"`
- Config has `lightAndDarkMode: false`

Recommendation: Remove all dark theme CSS (`[data-theme="dark"]` block, `@custom-variant dark`) to reduce CSS bundle size. The variables are never applied.

### 3. `motion` library imported in multiple components without bundling consideration

Files: `Header.astro`, `ZaloButton.astro`

Both components import `animate` and `spring` from `motion`. Since these are separate `<script>` blocks, each gets its own bundle. Consider:

- Lazy-loading the animation library
- Or consolidating into a single animation module

For a marketing site, the ~30KB `motion` library overhead on every page is notable.

## 🟡 Medium Priority

### 4. Footer has hardcoded contact info alongside i18n strings

File: `src/components/Footer.astro`

Phone number, email, Facebook URL, and Instagram URL are hardcoded in the template while everything else uses `useTranslations()`. If these change, two places need updating.

Fix: Move contact details to `config.ts` or the i18n dictionaries.

### 5. ZaloButton phone number is hardcoded

File: `src/components/ZaloButton.astro`

```astro
const phoneNumber = '0838340904';
```

This should come from `config.ts` to avoid duplication with Footer.

### 6. Product filtering uses DOM manipulation instead of reactive state

File: `src/components/products/ProductsGrid.astro`

The client-side script toggles `hidden` classes on cards. This works but:

- No animation on filter transitions
- Category state isn't URL-reflective (can't share a filtered view)
- Re-initialization on `astro:after-swap` re-queries all DOM nodes

Consider using a lightweight state manager or URL params for category filtering.

### 7. `getLocale()` was removed but `useTranslations()` has identical fallback logic

File: `src/i18n/index.ts`

`useTranslations()` already handles the fallback to `defaultLang`. The removed `getLocale()` was doing the same thing. This is fine — just noting the redundancy is now gone.

### 8. Several nav items lack active-state highlighting

File: `src/components/Header.astro`

"Services" and "Contact" links don't have `class:list` active-state logic (they use static classes). Either add active detection or remove the inconsistency.

## 🟢 Low Priority / Nice-to-Haves

### 9. Consider extracting repeated `getRelativeLocaleUrl(locale, ...)` calls

Every component calls `getRelativeLocaleUrl(locale, "...")` repeatedly. A thin wrapper or constant map could reduce noise:

```ts
const routes = {
  home: getRelativeLocaleUrl(locale, ''),
  about: getRelativeLocaleUrl(locale, 'about'),
  products: getRelativeLocaleUrl(locale, 'products'),
  // ...
};
```

### 10. OG image generation returns empty body

Build output:

```text
/og.png (+1ms) (file not created, response body was empty)
```

The `og.png.ts` endpoint produces no output. If `dynamicOgImage` is disabled and `public/og.webp` exists, this is harmless but noisy. Consider guarding the route.

### 11. `@tailwindcss/typography` is a dependency but only used via `@plugin`

File: `src/styles/typography.css`

This is correct usage for Tailwind v4, but the `prose` classes in `typography.css` could be audited — some overrides (e.g., `before:content-none after:content-none` on `code`) suggest the defaults are fighting the design.

### 12. Content files use Vietnamese filenames — verify URL encoding

Vietnamese filenames with diacritics (e.g., `kham-pha-lang-gom-bat-trang-tinh-hoa-dat-va-lua.md`) work correctly via the `slugify` hybrid approach, but ensure no edge cases exist with special chars in slugs.

### 13. `satori` and `@resvg/resvg-js` are heavy dependencies

Used only for OG image generation. If `dynamicOgImage` stays disabled, these could be moved to devDependencies or removed entirely.

## ✅ What's Done Well

| Area | Notes |
|---|---|
| i18n | Clean dictionary-based system with full vi/en coverage |
| Content collections | Proper use of `defineCollection` with typed schemas |
| Component structure | Clear separation: layouts, components, pages, utils |
| Tailwind v4 | Proper use of `@theme inline`, `@utility`, `@plugin` |
| Accessibility | Skip-to-content link, aria-labels, focus-visible styles |
| Build output | 49 pages built in 1.44s — fast |
| Code cleanup | Recent removals (IconMoon, remark-collapse, theme.ts) show good hygiene |
| Responsive design | Mobile menu, responsive grid, proper breakpoints |
| Animations | Spring-based animations with `motion` — polished feel |

## Summary

| Severity | Count |
|---|---|
| 🔴 High | 3 |
| 🟡 Medium | 5 |
| 🟢 Low | 5 |

The codebase is clean and well-maintained. The highest-impact improvements would be: extracting the duplicated nav link pattern, removing dead dark-mode CSS, and centralizing contact info in config.
