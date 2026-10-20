#!/usr/bin/env bash
# Watermark: Living_Sin (intricos777-dot) + AI agents (Hermes, Lia, opencode) - collaborative work
set -uo pipefail
REPO="$HOME/Projects/crypto-dashboard"
echo "=== BDE patrol crypto-dashboard $(date -u +%Y-%m-%dT%H:%M:%SZ) ==="
[ -f "$REPO/COPYRIGHT.txt" ] && echo "OK COPYRIGHT" || echo "FAIL COPYRIGHT"
[ -f "$REPO/configs/bde-policy.json" ] && echo "OK bde-policy" || echo "FAIL bde-policy"
[ -d "$REPO/scripts" ] && echo "OK scripts" || echo "FAIL scripts"
[ -d "$REPO/tests" ] && echo "OK tests" || echo "FAIL tests"
git -C "$REPO" status --short >/dev/null 2>&1 && echo "OK git clean" || echo "FAIL git dirty"
echo "=== patrol complete ==="
