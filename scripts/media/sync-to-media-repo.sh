#!/usr/bin/env bash
# Copy PDFs / MP3s / PPTX files built in this checkout into a BAIO-Media clone, at the same paths.
#
#   scripts/media/sync-to-media-repo.sh [MEDIA_DIR]            # update files BAIO-Media already has
#   scripts/media/sync-to-media-repo.sh [MEDIA_DIR] -- PATH... # also add these new files
#
# Only files that already exist in BAIO-Media, or that you name, are copied, so nothing private
# (e.g. paid e-books) is published by accident. Then commit and push in the BAIO-Media clone.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
MEDIA_DIR=${1:-../BAIO-Media}; shift || true
[ -d "$MEDIA_DIR/.git" ] || { echo "No BAIO-Media clone at $MEDIA_DIR" >&2; exit 1; }
n=0
copy() { mkdir -p "$MEDIA_DIR/$(dirname "$1")"; cp -p "$1" "$MEDIA_DIR/$1"; echo "  $1"; n=$((n+1)); }
while IFS= read -r -d '' f; do
  [ -f "$f" ] && ! cmp -s "$f" "$MEDIA_DIR/$f" && copy "$f"
done < <(git -C "$MEDIA_DIR" ls-files -z -- '*.pdf' '*.mp3' '*.pptx')
if [ "${1:-}" = "--" ]; then shift; for f in "$@"; do copy "$f"; done; fi
echo "$n file(s) copied to $MEDIA_DIR"
