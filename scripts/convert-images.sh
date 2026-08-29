#!/usr/bin/env bash

# Convert all images in public/xxx folder to WebP format using cwebp
# Usage:
#   bash scripts/convert-images.sh
#   bash scripts/convert-images.sh public/courses png
#   bash scripts/convert-images.sh public/assets jpg
#   zsh: scripts/convert-images.sh

# WARNING: This script will overwrite existing .webp files!
# Make sure you have cwebp installed:
#   brew install webp
# or
#   nb install webp
# see more at: "./cwebp.md"

# WARNING: set this value before running the script,
# backup the orifinal images first if needed.
# You can also pass the directory and extension as arguments:
#   bash scripts/convert-images.sh [directory] [extension]
IMG_DIR="${1:-public/news}"
EXT="${2:-jpg}"

# Check if cwebp is installed
if ! command -v cwebp &> /dev/null; then
  echo "Error: cwebp is not installed. Please install webp package:"
  echo "  macOS: brew install webp"
  echo "  Ubuntu/Debian: sudo apt-get install webp"
  exit 1
fi

# Check if directory exists
if [ ! -d "$IMG_DIR" ]; then
  echo "Error: Directory $IMG_DIR does not exist"
  exit 1
fi

# Convert all images to WebP
echo "Converting $EXT images in $IMG_DIR to WebP format..."
for img in "$IMG_DIR"/*."$EXT"; do
  if [ -f "$img" ]; then
    filename=$(basename "$img" ."$EXT")
    output="$IMG_DIR/${filename}.webp"

    # Check if WebP file already exists
    if [ -f "$output" ]; then
      echo "Skipping: $output already exists"
      continue
    fi

    echo "Converting: $img -> $output"
    cwebp -q 80 "$img" -o "$output"
    if [ -f "$output" ]; then
      echo "Removing original $EXT: $img"
      rm "$img"
    fi
  fi
done

echo "Conversion complete!"
