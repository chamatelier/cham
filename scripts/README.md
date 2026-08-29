## Fast WebP Conversion (Using Sharp & Bun - No extra install required)

```bash
# Convert all images in public/
bun run convert:webp

# Convert a specific directory
bun scripts/convert-webp.ts public/customers

# Convert and delete original source images
bun scripts/convert-webp.ts public/customers --delete
```

---

## Legacy Bash Script (Requires cwebp)

### Prerequisites

```bash
# install webp
brew install webp
# or with <https://github.com/justrach/nanobrew>
nb install webp
```

### Run

```bash
# convert images to webp
./convert-images.sh

# remove jpg images
./remove-jpg.sh
```
