# Detect primary LAN IPv4 for smartphone access (WSL / Git Bash)
set -e

detect_lan_ip() {
  if command -v ip >/dev/null 2>&1; then
    ip -4 route get 1.1.1.1 2>/dev/null | awk '{for(i=1;i<=NF;i++) if($i=="src") print $(i+1); exit}'
    return
  fi

  if command -v powershell.exe >/dev/null 2>&1; then
    powershell.exe -NoProfile -Command \
      "(Get-NetIPAddress -AddressFamily IPv4 | Where-Object { \$_.InterfaceAlias -notmatch 'Loopback|vEthernet|WSL|Docker' -and \$_.IPAddress -notlike '169.254.*' } | Sort-Object InterfaceMetric | Select-Object -First 1 -ExpandProperty IPAddress)" \
      | tr -d '\r'
    return
  fi

  hostname -I 2>/dev/null | awk '{print $1}'
}

LAN_IP="${1:-$(detect_lan_ip)}"

if [ -z "$LAN_IP" ] || [ "$LAN_IP" = "127.0.0.1" ]; then
  echo "ERROR: LAN IP not detected. Pass manually: $0 192.168.x.x" >&2
  exit 1
fi

echo "$LAN_IP"
