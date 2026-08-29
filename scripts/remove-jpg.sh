#!/usr/bin/env bash

# Remove JPG files from public/xxx/ directory
# Only removes JPG files that have a corresponding WebP file (safety check)
# Usage:
#   bash scripts/remove-jpg.sh
#   zsh: scripts/remove-jpg.sh

# WARNING: set this value before running the script,
# backup the orifinal images first if needed.
IMG_DIR="public/xxx"

# Check if directory exists
if [ ! -d "$IMG_DIR" ]; then
  echo "Error: Directory $IMG_DIR does not exist"
  exit 1
fi

echo "Removing JPG files from $IMG_DIR..."

for img in "$IMG_DIR"/*.jpg; do
  if [ -f "$img" ]; then
    filename=$(basename "$img" .jpg)
    webp_file="$IMG_DIR/${filename}.webp"

    # Safety check: only remove if WebP exists
    if [ -f "$webp_file" ]; then
      echo "Removing: $img (WebP exists: $webp_file)"
      rm "$img"
    else
      echo "Skipping: $img (no corresponding WebP found)"
    fi
  fi
done

echo "JPG removal complete!"
