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
CLOUDFLARE_ACCOUNT_ID=739a984a1f583f913db7b92c12f076dc
```

### Commands

```bash
# Build and deploy via package.json script
bun run deploy

# Or run directly:
rm -rf dist && bun run build
CLOUDFLARE_ACCOUNT_ID=739a984a1f583f913db7b92c12f076dc bunx wrangler pages deploy
```

## Notes

- `/og.webp (file not created, response body was empty)` during build:
  - This is expected when `dynamicOgImage: false` in `astro-paper.config.ts`.
  - Astro skips creating the file because the endpoint returns a 404/null response, and the site uses the static `ogImage` configured instead.
