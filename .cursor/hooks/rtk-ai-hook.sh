#!/usr/bin/env bash
set -u

input="$(cat)"

# afterAgentResponse input is JSON: { "text": "<assistant message>" }.
text="$(
  printf "%s" "$input" | python3 -c 'import json,sys; print(json.load(sys.stdin).get("text",""))' 2>/dev/null
)"

if [ -n "$text" ]; then
  # Prefer direct binary, fallback to npx package execution.
  if command -v rtk-ai >/dev/null 2>&1; then
    printf "%s" "$text" | rtk-ai >/dev/null 2>&1 || true
  elif command -v npx >/dev/null 2>&1; then
    printf "%s" "$text" | npx --yes rtk-ai >/dev/null 2>&1 || true
  fi
fi

# afterAgentResponse is fire-and-forget; return empty JSON.
echo '{}'
exit 0
