# "Chạm" - AstroPaper

AstroPaper is a minimal, responsive, accessible and SEO-friendly Astro blog theme.

## Features

- Type-safe markdown
- Super fast performance
- Accessible (Keyboard/VoiceOver)
- Responsive (mobile ~ desktops)
- SEO-friendly
- Light & dark mode
- Static search ([Pagefind](https://pagefind.app/))
- Draft posts & pagination
- Sitemap & rss feed
- Collapsible table of contents
- Followed best practices
- Highly customizable
- i18n ready

## Project Structure

Inside of AstroPaper, you'll see the following folders and files:

```bash
/
├── public/
│   ├── pagefind/ # auto-generated on build
│   └── logo.webp
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   └── images/
│   ├── components/
│   ├── content/
│   │   ├── pages/
│   │   │   └── about.md
│   │   └── posts/
│   │       └── some-blog-posts.md
│   ├── i18n/
│   ├── layouts/
│   ├── pages/
│   ├── scripts/
│   ├── styles/
│   ├── types/
│   ├── utils/
│   ├── config.ts
│   └── content.config.ts
├── astro-paper.config.ts # user-defined configurations
└── astro.config.ts
```

## Running Locally

```bash
bun i
bun dev
```

## Commands

All commands are run from the root of the project, from a terminal:

| Command | Action |
|---|---|
| `bun i` | Installs dependencies |
| `bun dev` | Starts local dev server at `localhost:4321` |
| `bun build` | Type-checks, builds the site, runs Pagefind indexing, and copies the index to `public/pagefind/` |
| `bun preview` | Preview your build locally, before deploying |
| `bun sync` | Generates TypeScript types for all Astro modules. [Learn more](https://docs.astro.build/en/reference/cli-reference/#astro-sync). |
| `bun astro ...` | Run CLI commands like `astro add`, `astro check` |
