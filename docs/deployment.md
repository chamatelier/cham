# Deployment

## Cloudflare Pages

### Configuration

1. `wrangler.jsonc`:
Configures project name and output directory:
```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "cham",
  "compatibility_date": "2026-08-30",
  "pages_build_output_dir": "./dist"
}
```

2. `.env` (ignored in git):
Contains your Cloudflare Account ID:
```env
CLOUDFLARE_ACCOUNT_ID=77999a6adf8623a938a76b5217525680
```

### Commands

```bash
# Build and deploy via package.json script
bun run deploy

# Or run directly:
rm -rf dist && bun run build
CLOUDFLARE_ACCOUNT_ID=77999a6adf8623a938a76b5217525680 bunx wrangler pages deploy
```

## Notes

- `/og.webp (file not created, response body was empty)` during build:
  - This is expected when `dynamicOgImage: false` in `astro-paper.config.ts`.
  - Astro skips creating the file because the endpoint returns a 404/null response, and the site uses the static `ogImage` configured instead.
- `Pagefind doesn't support stemming for the language vi`:
  - This is an informational notice, not an error.
  - Vietnamese is an isolating language without inflectional morphology (unlike English suffix variations), so stemming is not required. Exact keyword and accent-insensitive matching still work as expected.
