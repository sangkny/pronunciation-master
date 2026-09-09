# Detect Windows Wi-Fi LAN IPv4 for smartphone access.
# WSL + Docker Desktop: phone must reach Windows host IP (192.168.x.x),
# NOT the WSL virtual IP (172.x.x.x).
set -e

is_wsl() {
  grep -qi microsoft /proc/version 2>/dev/null
}

is_private_lan_ip() {
  case "$1" in
    192.168.*|10.*|169.254.*) return 0 ;;
    172.*)
      # 172.16.0.0/12 — often WSL/Docker; skip unless explicitly passed
      return 1
      ;;
    *) return 1 ;;
  esac
}

detect_via_powershell() {
  command -v powershell.exe >/dev/null 2>&1 || return 1
  powershell.exe -NoProfile -Command \
    "(Get-NetIPAddress -AddressFamily IPv4 | Where-Object { \$_.InterfaceAlias -notmatch 'Loopback|vEthernet|WSL|Docker|Hyper-V' -and \$_.IPAddress -notlike '169.254.*' -and \$_.IPAddress -notlike '127.*' -and \$_.IPAddress -notlike '172.*' } | Sort-Object InterfaceMetric | Select-Object -First 1 -ExpandProperty IPAddress)" \
    2>/dev/null | tr -d '\r'
}

detect_via_ip_route() {
  command -v ip >/dev/null 2>&1 || return 1
  ip -4 route get 1.1.1.1 2>/dev/null | awk '{for(i=1;i<=NF;i++) if($i=="src") print $(i+1); exit}'
}

detect_lan_ip() {
  local ip

  # WSL + Docker Desktop: always prefer Windows Wi-Fi IP
  if is_wsl; then
    ip="$(detect_via_powershell)"
    if [ -n "$ip" ] && is_private_lan_ip "$ip"; then
      echo "$ip"
      return
    fi
    echo "WARN: WSL detected — use Windows Wi-Fi IP, not 172.x WSL IP" >&2
    echo "      Run: powershell -File scripts/setup-smartphone-access.ps1" >&2
    echo "      Or:  $0 192.168.x.x" >&2
  fi

  ip="$(detect_via_powershell)"
  if [ -n "$ip" ]; then
    echo "$ip"
    return
  fi

  ip="$(detect_via_ip_route)"
  if [ -n "$ip" ] && is_private_lan_ip "$ip"; then
    echo "$ip"
    return
  fi

  hostname -I 2>/dev/null | awk '{for(i=1;i<=NF;i++) if($i ~ /^192\.168\./ || $i ~ /^10\./) {print $i; exit}}'
}

LAN_IP="${1:-$(detect_lan_ip)}"

if [ -z "$LAN_IP" ] || [ "$LAN_IP" = "127.0.0.1" ]; then
  echo "ERROR: LAN IP not detected. Pass Windows Wi-Fi IP manually:" >&2
  echo "  bash $0 192.168.x.x" >&2
  echo "  ipconfig   # Windows — look for Wi-Fi IPv4" >&2
  exit 1
fi

if echo "$LAN_IP" | grep -q '^172\.'; then
  echo "ERROR: $LAN_IP looks like WSL/Docker internal IP — smartphone cannot reach it." >&2
  echo "Use Windows Wi-Fi IP instead (ipconfig → Wireless LAN)." >&2
  exit 1
fi

echo "$LAN_IP"
