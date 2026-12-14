#!/bin/sh
set -eu

cd "$(dirname "$0")"

# Prefer an installed Node.js and fall back to the runtime bundled with Codex.
if command -v node >/dev/null 2>&1; then
  exec node build.mjs
fi

bundled_node="${HOME}/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node"
if [ -x "$bundled_node" ]; then
  exec "$bundled_node" build.mjs
fi

printf '%s\n' 'Node.js is required to regenerate the static site.' >&2
exit 1
