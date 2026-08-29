# Development

## Check SEO

To check the site's SEO issues on the production build, run:

```bash
# clean dist and build then check SEO
rm -rf dist && bun run build && bunx @capgo/seo-checker --dist ./dist

# check SEO
bunx @capgo/seo-checker --dist ./dist
```

## Common SEO Issues & How to Fix Them

Below are the most common SEO issues flagged by `@capgo/seo-checker` in this project and guidelines on how to resolve them:

### 1. Heading Structure & Level Skips (`SEO00111`, `SEO00114`)

* Issue: Heading level skips to `h3`, `h4`, or `h5` without the intermediate levels (e.g., going directly from `h1` to `h4` or `h3`).
* Fix: Maintain a logical heading hierarchy. For example:
  - If a page has an `h1` (main title), the sub-sections must start with `h2`.
  - Sub-sub-sections under `h2` should be `h3`, and so on. Do not use headings for styling purposes; use CSS classes instead.

### 2. Title & Meta Description Too Short (`SEO00015`, `SEO00023`)

* Issue: `<title>` is less than 20–30 characters, or `<meta name='description'>` is less than 50 characters.
* Fix:
  - Ensure all page titles are descriptive and unique (e.g., `Giới thiệu | ISD Vietnam`).
  - Write engaging meta descriptions that are between 50 to 160 characters long.
  - Update `astro-paper.config.ts` or the frontmatter of content files (`src/content/pages/` or `src/content/posts/`) to extend descriptions.

### 3. Heading 1 (`<h1>`) Too Short or Excess Punctuation (`SEO00030`, `SEO00032`, `SEO00066`)

* Issue: The main `<h1>` is too short (e.g., "Thẻ", "Bài viết") or contains excessive punctuation (e.g. `TƯ VẤN/ĐÀO TẠO TIÊU CHUẨN, HỆ THỐNG...`).
* Fix:
  - Expand page headings to be more descriptive (e.g., change "Thẻ" to "Danh sách thẻ bài viết", change "Bài viết" to "Tất cả bài viết").
  - Minimize punctuation (like slashes `/` or multiple commas `,`) in the main page title/`<h1>`.

### 4. Image File Size Too Large (`SEO00162`)

* Issue: Image assets (like `/logo.png`) are larger than 150KB.
* Fix:
  - Compress images using tools like TinyPNG, or convert them to modern formats like WebP or AVIF.
  - Use Astro's built-in `<Image />` component from `astro:assets` to automatically optimize images during the build.

### 5. Thin Content (`SEO00186`, `SEO00190`)

* Issue: Pages have too few words (less than 50 words for utility pages, or less than 300 words for main content pages).
* Fix:
  - Add more unique, helpful text content to the main pages (e.g., `services`, `projects`, `contact`).
  - For utility/technical pages (like `404.html`, `search/index.html`, `archives/index.html`), thin content is normal and these can be ignored or marked with `<meta name="robots" content="noindex">` if they shouldn't be indexed.
