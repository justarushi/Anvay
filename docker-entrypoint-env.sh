#!/bin/sh
set -eu

KEY="${VITE_GEMINI_KEY:-}"
# Escape backslashes and double quotes for safe JS string literal
SAFE_KEY=$(printf '%s' "$KEY" | sed 's/\\/\\\\/g; s/"/\\"/g')

cat <<EOF > /usr/share/nginx/html/env-config.js
window.__ANVAY_ENV__ = {
  VITE_GEMINI_KEY: "${SAFE_KEY}"
};
EOF
