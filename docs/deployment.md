# Deployment

## Cloudflare Pages

```bash
# clean dist & build
rm -rf dist && bun run build

# deploy
wrangler pages deploy ./dist --project-name=cham

rm -rf dist && bun run build && wrangler pages deploy ./dist --project-name=cham
```

## Notes

- `/og.png (file not created, response body was empty)` during build:
  - This is expected when `dynamicOgImage: false` in `astro-paper.config.ts`.
  - Astro skips creating the file because the endpoint returns a 404/null response, and the site uses the static `ogImage` configured instead.
- `Pagefind doesn't support stemming for the language vi`:
  - This is an informational notice, not an error.
  - Vietnamese is an isolating language without inflectional morphology (unlike English suffix variations), so stemming is not required. Exact keyword and accent-insensitive matching still work as expected.
