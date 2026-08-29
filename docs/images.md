# Image Conversion to WebP

This project uses `sharp` (already included via dependencies) to optimize and batch-convert images to `.webp`.

## 1. Batch Convert via CLI Script

To scan and convert all images (`.png`, `.jpg`, `.jpeg`, `.tiff`) in `public/` (or any subfolder):

```bash
# Convert all images in public/
bun run convert:webp

# Convert a specific directory
bun scripts/convert-webp.ts public/customers

# Convert and automatically delete original files
bun scripts/convert-webp.ts public/customers --delete

# Adjust quality (default: 82)
QUALITY=90 bun run convert:webp
```

---

## 2. Quick One-Liners

### Convert a Single Image
```bash
bun -e 'import sharp from "sharp"; await sharp("public/structures/1.png").webp({ quality: 80 }).toFile("public/structures/1.webp"); console.log("Done!");'
```

### Batch Convert a Specific Folder
```bash
bun -e '
import sharp from "sharp";
import { readdirSync } from "fs";
import { join, parse } from "path";

const dir = "public/customers";
for (const file of readdirSync(dir)) {
  const { name, ext } = parse(file);
  if ([".png", ".jpg", ".jpeg"].includes(ext.toLowerCase())) {
    await sharp(join(dir, file)).webp({ quality: 82 }).toFile(join(dir, `${name}.webp`));
    console.log(`Converted: ${file} -> ${name}.webp`);
  }
}
'
```

---

## 3. WebP Conversion via `cwebp` (Alternative)

If you have `cwebp` installed on your machine (`brew install webp`):

```bash
# Single file
cwebp -q 80 input.png -o output.webp

# Batch convert folder
for f in public/customers/*.{png,jpg,jpeg}; do [ -f "$f" ] && cwebp -q 80 "$f" -o "${f%.*}.webp"; done
```
