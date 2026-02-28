#!/usr/bin/env bash
set -euo pipefail

# Usage:
#   ./convert_to_webp.sh            # current dir, quality 80
#   ./convert_to_webp.sh 75         # current dir, quality 75
#   ./convert_to_webp.sh 80 /path   # specific dir, quality 80
#
# Behavior:
# - Converts common image formats to .webp
# - Overwrites existing .webp output
# - Removes source image after successful conversion

QUALITY="${1:-80}"
TARGET_DIR="${2:-.}"

if command -v ffmpeg >/dev/null 2>&1; then
  CONVERTER="ffmpeg"
elif command -v magick >/dev/null 2>&1; then
  CONVERTER="magick"
elif command -v convert >/dev/null 2>&1; then
  CONVERTER="convert"
else
  echo "Error: no converter found. Install ffmpeg or ImageMagick."
  exit 1
fi

find "$TARGET_DIR" -maxdepth 1 -type f \
  \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" -o -iname "*.bmp" -o -iname "*.tif" -o -iname "*.tiff" \) \
  -print0 |
while IFS= read -r -d '' file; do
  out="${file%.*}.webp"
  echo "Converting ($CONVERTER): $file -> $out"

  case "$CONVERTER" in
    ffmpeg)
      ffmpeg -v error -y -i "$file" -q:v "$QUALITY" "$out"
      ;;
    magick)
      magick "$file" -quality "$QUALITY" "$out"
      ;;
    convert)
      convert "$file" -quality "$QUALITY" "$out"
      ;;
  esac

  rm -f "$file"
done

echo "Done. Converted images in: $TARGET_DIR (quality=$QUALITY) and removed originals."
