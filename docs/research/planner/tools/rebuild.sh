#!/bin/sh
# Re-verify every candidate against PubMed and regenerate the planner data files.
# Usage (from the repo root): sh docs/research/planner/tools/rebuild.sh <cache-dir>
set -e
CACHE="${1:-/tmp/planner-pubmed-cache}"
python3 docs/research/planner/tools/verify.py "$CACHE/pubmed" "$CACHE/verified.json"
python3 docs/research/planner/tools/build.py "$CACHE/verified.json" "$(date +%F)"
