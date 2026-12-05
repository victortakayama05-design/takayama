#!/usr/bin/env bash
# Upload the built theme to wp-content/themes/endunad-performance through Hostinger's
# file API (TUS 1.0.0). Does not activate anything.
#
# Credentials are short-lived and come from the Hostinger API operation
# "hosting_files_generate-upload-url". Pass them as environment variables:
#   TUS_URL=...  TUS_AUTH=...  TUS_REST=...  tools/upload.sh
set -euo pipefail

: "${TUS_URL:?set TUS_URL}" "${TUS_AUTH:?set TUS_AUTH}" "${TUS_REST:?set TUS_REST}"
SRC="$(cd "$(dirname "$0")/.." && pwd)/wordpress-theme/endunad-performance"
DEST="wp-content/themes/endunad-performance"
auth=(-H "X-Auth: $TUS_AUTH" -H "X-Auth-Rest: $TUS_REST" -H "Tus-Resumable: 1.0.0")

cd "$SRC"
count=0
while IFS= read -r f; do
  size=$(stat -c%s "$f")
  code=$(curl -sS -o /dev/null -w '%{http_code}' -X POST "$TUS_URL/$DEST/$f?override=true" \
    "${auth[@]}" -H "Upload-Length: $size" -H "Upload-Offset: 0")
  [ "$code" = 201 ] || { echo "create failed ($code): $f" >&2; exit 1; }
  code=$(curl -sS -o /dev/null -w '%{http_code}' -X PATCH "$TUS_URL/$DEST/$f?override=true" \
    "${auth[@]}" -H "Content-Type: application/offset+octet-stream" -H "Upload-Offset: 0" --data-binary "@$f")
  [ "$code" = 204 ] || { echo "upload failed ($code): $f" >&2; exit 1; }
  count=$((count + 1))
  echo "ok  $f  ($size bytes)"
done < <(find . -type f | sed 's#^\./##' | sort)
echo "uploaded $count files to $DEST"
