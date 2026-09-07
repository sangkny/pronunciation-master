#!/usr/bin/env bash
# Smoke test for smartphone/LAN access prerequisites
set -e

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LAN_IP="$("$ROOT/scripts/detect-lan-ip.sh" "$1")"
API="${API_URL:-http://localhost:5000}"

echo "=== Smartphone Access Smoke Test ==="
echo "LAN IP: $LAN_IP"
echo ""

echo "=== 1. Required files ==="
for f in \
  scripts/detect-lan-ip.sh \
  scripts/setup-smartphone-access.sh \
  scripts/setup-smartphone-access.ps1 \
  docs/SMARTPHONE_ACCESS.md \
  frontend/src/config/apiBase.js \
  mobile/.env.example; do
  if [ -f "$ROOT/$f" ]; then
    echo "OK $f"
  else
    echo "MISSING $f"
    exit 1
  fi
done
echo ""

echo "=== 2. Docker compose (relative API proxy) ==="
grep -q 'VITE_USE_RELATIVE_API=true' "$ROOT/docker-compose.yml" && echo "OK VITE_USE_RELATIVE_API"
grep -q '5173:5173' "$ROOT/docker-compose.yml" && echo "OK frontend :5173"
grep -q '5000:5000' "$ROOT/docker-compose.yml" && echo "OK backend :5000"
echo ""

echo "=== 3. Backend health ==="
curl -sf "$API/api/health" | python3 -m json.tool 2>/dev/null | head -5 || echo "Backend offline — run: docker compose up -d"
echo ""

echo "=== 4. Expected phone URLs ==="
echo "Web PWA:  http://${LAN_IP}:5173"
echo "Backend:  http://${LAN_IP}:5000/api/health"
echo "Expo API: http://${LAN_IP}:5000"
echo ""
echo "Setup: bash scripts/setup-smartphone-access.sh"
echo "ALL SMARTPHONE ACCESS CHECKS DONE"
