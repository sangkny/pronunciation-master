#Requires -Version 5.1
# Dev Build + 실기기 Metro 연결 (Windows PowerShell)

param(
    [switch]$Tunnel,
    [switch]$ClearCache
)

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Mobile = Join-Path $Root 'mobile'

function Get-LanIp {
    $ip = Get-NetIPAddress -AddressFamily IPv4 |
        Where-Object {
            $_.InterfaceAlias -notmatch 'Loopback|vEthernet|WSL|Docker|Hyper-V' -and
            $_.IPAddress -notlike '169.254.*' -and
            $_.IPAddress -notlike '127.*'
        } |
        Sort-Object InterfaceMetric |
        Select-Object -First 1 -ExpandProperty IPAddress
    if (-not $ip) { throw 'LAN IP not found. Use: -LanIp with setup-smartphone-access.ps1' }
    return $ip
}

# Firewall 8081 (all profiles)
$ruleName = 'Expo Metro Bundler'
if (-not (Get-NetFirewallRule -DisplayName $ruleName -ErrorAction SilentlyContinue)) {
    New-NetFirewallRule `
        -DisplayName $ruleName `
        -Direction Inbound `
        -LocalPort 8081 `
        -Protocol TCP `
        -Action Allow `
        -Profile Any | Out-Null
    Write-Host "Firewall opened: 8081"
}

$lanIp = Get-LanIp
$env:REACT_NATIVE_PACKAGER_HOSTNAME = $lanIp

Write-Host ''
Write-Host '=== Dev Client Metro ===' -ForegroundColor Cyan
Write-Host "LAN IP: $lanIp"
if ($Tunnel) {
    Write-Host 'Mode: TUNNEL (AP isolation / other Wi-Fi issues)'
    Write-Host 'Dev Build URL: exp://... (shown by Expo after tunnel starts)'
} else {
    Write-Host "Dev Build URL: exp://${lanIp}:8081"
    Write-Host ''
    Write-Host 'Phone browser test (must return 200 before Connect):'
    Write-Host "  http://${lanIp}:8081"
}
Write-Host ''
Write-Host 'Press Ctrl+C to stop Metro.'
Write-Host ''

Push-Location $Mobile
try {
    $args = @('expo', 'start', '--dev-client', '--port', '8081')
    if ($Tunnel) {
        $args += '--tunnel'
    } else {
        $args += '--lan'
    }
    if ($ClearCache) {
        $args += '--clear'
    }
    & npx @args
}
finally {
    Pop-Location
}
