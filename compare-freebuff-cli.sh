#!/usr/bin/env bash
# Diff the patched Freebuff CLI against the untouched copy next to it.
#   bash compare-freebuff-cli.sh          # cli only
#   bash compare-freebuff-cli.sh --full   # the whole repository
set -u

cd "$(dirname "$0")" || exit 1

PATCHED=freebuff-main
ORIGINAL=freebuff-main-original

if [ ! -d "$PATCHED" ] || [ ! -d "$ORIGINAL" ]; then
  echo "need both $PATCHED/ and $ORIGINAL/ here" >&2
  exit 1
fi

EXCLUDES=(--exclude=node_modules --exclude=dist --exclude=bin --exclude=.env.local)

if [ "${1:-}" = "--full" ]; then
  diff -ru "${EXCLUDES[@]}" "$ORIGINAL" "$PATCHED"
else
  diff -ru "${EXCLUDES[@]}" "$ORIGINAL/cli" "$PATCHED/cli"
fi
