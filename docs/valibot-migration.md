# Replacing astro/zod with Valibot

## Current State

The only usage of `astro/zod` in this project is in `src/content.config.ts`:

```ts
import { z } from 'astro/zod';
```

This is used to define schemas for the `posts` and `products` content collections via `defineCollection()`.

## Can You Replace astro/zod with Valibot?

**Short answer: Not yet, at least not directly.**

### Why?

1. **Astro's `defineCollection()` expects Zod schemas.** The `schema` callback receives an `image()` helper that returns a Zod schema internally. Zod is tightly coupled to Astro's content validation pipeline.

2. **`image()` helper is Zod-only.** The `image()` function provided in the schema callback returns a Zod schema type. Valibot has no equivalent integration.

3. **Astro re-exports its own Zod version** via `astro/zod` to ensure version compatibility. Replacing it would break the schema validation contract.

### Astro's Planned Support

There is an active proposal ([roadmap #1272](https://github.com/withastro/roadmap/discussions/1272)) to make Astro schema-validation agnostic by supporting [Standard Schema](https://standardschema.dev/). Valibot already implements the Standard Schema spec, so once Astro ships this:

- You could use Valibot schemas in `defineCollection()` directly
- The `astro/zod` re-export would be deprecated (likely in Astro v8)
- Users would install Zod (or Valibot) directly as a project dependency

**Status (as of Sep 2026):** The proposal was opened Dec 2025. It has not yet shipped in Astro 7.x.

## What You Can Do Now

### Option 1: Keep astro/zod for content schemas (recommended)

Keep using `astro/zod` for `content.config.ts` and use Valibot for any *other* validation in your project (form validation, API input parsing, etc.).

```ts
// content.config.ts — keep as-is
import { z } from 'astro/zod';

// elsewhere in your project — use valibot
import * as v from 'valibot';
```

### Option 2: Use Valibot everywhere else

If you have other validation code (forms, API endpoints), migrate those to Valibot now. The content config must stay on Zod until Astro ships Standard Schema support.

### Option 3: Wait for Astro Standard Schema support

Monitor the [Standard Schema proposal](https://github.com/withastro/roadmap/discussions/1272) and upgrade when Astro ships support for non-Zod validators.

## Summary

| Area | astro/zod | valibot |
|------|-----------|---------|
| `content.config.ts` schemas | ✅ Required | ❌ Not supported yet |
| Form validation | ✅ Works | ✅ Preferred (smaller bundle) |
| API input validation | ✅ Works | ✅ Preferred |
| Standard Schema compat | ⚠️ Being phased out | ✅ Already implemented |

**Recommendation:** Keep `astro/zod` for content collections. Use Valibot for all other validation needs. Revisit when Astro ships Standard Schema support.
