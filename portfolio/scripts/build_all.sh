
#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

echo "==> Building frontend"
pushd "$ROOT_DIR/frontend" >/dev/null
npm ci || npm i
npm run build
popd >/dev/null

ZIP="$ROOT_DIR/portfolio.zip"
echo "==> Creating zip at $ZIP"
rm -f "$ZIP"
pushd "$ROOT_DIR" >/dev/null
zip -r "$ZIP" . -x "*.git*" -x "dist/*" -x "node_modules/*" -x "__pycache__/*" -x ".venv/*"
popd >/dev/null

echo "Done: $ZIP"
