# Code Review — Chạm Atelier Homepage

Date: 2026-10-08 (Updated from 2026-09-02)
Stack: Astro 7 · Tailwind CSS 4 · TypeScript · Bun

## Overall Assessment

The project is well-structured and production-ready. The i18n system, content collections, and component architecture are clean. Below are findings organized by severity (resolved items have been removed from the todo list).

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

This reduces duplicated markup and makes future style changes one-line edits.

## 🟡 Medium Priority

### 2. Footer has hardcoded contact info alongside i18n strings

File: `src/components/Footer.astro`

Phone number, email, Facebook URL, and Instagram URL are hardcoded in the template while everything else uses `useTranslations()`. If these change, two places need updating.

Fix: Move contact details to `config.ts` or the i18n dictionaries.

### 3. ZaloButton phone number is hardcoded

File: `src/components/ZaloButton.astro`

```astro
const phoneNumber = '0838340904';
```

This should come from `config.ts` to avoid duplication with Footer.

### 4. Product & News filtering uses DOM manipulation instead of reactive state

Files: `src/components/products/ProductsGrid.astro`, `src/components/news/NewsArticles.astro`

The client-side script toggles `hidden` classes on cards. This works but:

- No animation on filter transitions
- Category state isn't URL-reflective (can't share a filtered view)
- Re-initialization on `astro:after-swap` re-queries all DOM nodes

Consider using a lightweight state manager or URL params for category filtering.

### 5. Several nav items lack active-state highlighting

File: `src/components/Header.astro`

"Contact" link doesn't have `class:list` active-state logic (uses static classes), and mobile dropdown links do not dynamically highlight the current active route. Either add active detection or align styling.

## 🟢 Low Priority / Nice-to-Haves

### 6. Consider extracting repeated `getRelativeLocaleUrl(locale, ...)` calls

Every component calls `getRelativeLocaleUrl(locale, "...")` repeatedly. A thin wrapper or constant map could reduce noise:

```ts
const routes = {
  home: getRelativeLocaleUrl(locale, ''),
  about: getRelativeLocaleUrl(locale, 'about'),
  products: getRelativeLocaleUrl(locale, 'products'),
  // ...
};
```

## ✅ Resolved / Verified OK

| Item | Resolution |
|---|---|
| Dark mode CSS cleanup | Removed `[data-theme="dark"]` and `@custom-variant dark`. Single light theme enforced. |
| `getLocale()` redundancy | Removed; `useTranslations()` cleanly handles language fallback. |
| OG image generation empty body | Dynamic OG image endpoint removed in favor of static asset (`public/og.webp`); clean build with 0 warnings. |
| Tailwind Typography `@plugin` | Confirmed valid and standard Tailwind CSS v4 syntax; no conflict. |
| Vietnamese content filenames | Confirmed all markdown files use ASCII slug filenames (e.g. `kham-pha-lang-gom-...`); URL encoding verified. |

## ✅ What's Done Well

| Area | Notes |
|---|---|
| i18n | Clean dictionary-based system with full vi/en coverage |
| Content collections | Proper use of `defineCollection` with typed schemas |
| Component structure | Clear separation: layouts, components, pages, utils |
| Tailwind v4 | Proper use of `@theme inline`, `@utility`, `@plugin` |
| Accessibility | Skip-to-content link, aria-labels, focus-visible styles |
| Build output | 56 pages built cleanly in 1.2s — fast and zero warnings |
| Code cleanup | Dynamic OG image, dark mode CSS, and unused scripts cleaned up |
| Responsive design | Mobile menu, responsive grid, proper breakpoints |
| Animations | Spring-based animations with `motion` — polished feel |

## Summary

| Severity | Remaining Count |
|---|---|
| 🔴 High | 1 |
| 🟡 Medium | 4 |
| 🟢 Low | 1 |

The codebase is clean and well-maintained. The remaining improvements are: extracting the duplicated nav link helper in Header, centralizing contact info in config, and refining nav active states.
