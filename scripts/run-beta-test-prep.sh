#!/usr/bin/env bash
# Pronunciation Master — 실기기 베타 테스트 사전 점검
set -e

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
API="${API_URL:-http://localhost:5000}"

echo "============================================"
echo " Pronunciation Master — Beta Test Prep"
echo "============================================"
echo ""

# 1. LAN IP (Windows Wi-Fi via PowerShell when in WSL)
echo "=== 1. LAN IP (smartphone must use this) ==="
LAN_IP=""
if LAN_IP=$("$ROOT/scripts/detect-lan-ip.sh" 2>/dev/null); then
  echo "OK LAN IP: $LAN_IP"
else
  echo "WARN: Auto-detect failed. Run:"
  echo "  powershell -File scripts/setup-smartphone-access.ps1"
  echo "  Or: bash scripts/setup-smartphone-access.sh 192.168.x.x"
  LAN_IP="<YOUR-WIFI-IP>"
fi
echo ""

# 2. mobile/.env
echo "=== 2. mobile/.env ==="
if [ -f "$ROOT/mobile/.env" ]; then
  grep EXPO_PUBLIC_API_URL "$ROOT/mobile/.env" || true
else
  echo "MISSING mobile/.env — run setup-smartphone-access.ps1"
fi
echo ""

# 3. Docker
echo "=== 3. Docker services ==="
if docker compose -f "$ROOT/docker-compose.yml" ps --format json 2>/dev/null | grep -q running; then
  docker compose -f "$ROOT/docker-compose.yml" ps --format "table {{.Name}}\t{{.Status}}\t{{.Ports}}" 2>/dev/null | head -8
else
  echo "WARN: Docker not running. Start with:"
  echo "  docker compose up -d --build"
fi
echo ""

# 4. Backend health
echo "=== 4. Backend API ==="
if curl -sf "$API/api/health" >/dev/null 2>&1; then
  curl -sf "$API/api/health" | python3 -m json.tool 2>/dev/null | head -6
  echo "OK Backend reachable at $API"
else
  echo "FAIL Backend offline at $API"
fi
echo ""

# 5. Phone URLs
echo "=== 5. Smartphone URLs ==="
echo "  Web PWA:     http://${LAN_IP}:5173"
echo "  Backend:     http://${LAN_IP}:5000/api/health"
echo "  Expo (LAN):  exp://${LAN_IP}:8081"
echo ""

# 6. Firewall reminder
echo "=== 6. Windows Firewall (if phone cannot connect) ==="
echo "  powershell -ExecutionPolicy Bypass -File scripts/setup-smartphone-access.ps1 -OpenFirewall"
echo ""

# 7. Start Expo
echo "=== 7. Start Expo (next step) ==="
echo "  cd mobile && npm run start:lan"
echo ""
echo "============================================"
echo " Prep done. Scan QR with Expo Go on phone."
echo " Checklist: docs/BETA_TEST_SMARTPHONE.md"
echo "============================================"
