#!/usr/bin/env bash
# Daily ranking run: discovers, probes, ranks and writes a NEW version under rank/versions/.
# Never writes the root config.json.
set -euo pipefail
cd "$(dirname "$0")/.."

unset HTTP_PROXY HTTPS_PROXY ALL_PROXY http_proxy https_proxy all_proxy NODE_USE_ENV_PROXY NO_PROXY no_proxy

mkdir -p rank/logs
STAMP=$(date +%Y-%m-%dT%H-%M-%S)
LOG="rank/logs/run-$STAMP.log"

echo "▶ rank run → $LOG"
STATUS=0
node rank/run.mjs --tier=all --emit "$@" >"$LOG" 2>&1 || STATUS=$?
tail -40 "$LOG"
echo "exit=$STATUS · version: $(node -e "try{console.log(require('./rank/state/latest.json').version)}catch{console.log('none')}")"
exit $STATUS
