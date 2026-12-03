#Requires -Version 5.1
# Phase 11-6 — Android Dev Build 사전 점검

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Mobile = Join-Path $Root 'mobile'

Write-Host ''
Write-Host '=== Pronunciation Master — Dev Build Prep (11-6) ===' -ForegroundColor Cyan
Write-Host ''

# 1. LAN IP + mobile/.env
& (Join-Path $Root 'scripts\setup-smartphone-access.ps1')

Write-Host ''
Write-Host '=== EAS / Expo checks ===' -ForegroundColor Cyan

Push-Location $Mobile
try {
    if (-not (Test-Path 'node_modules')) {
        Write-Host 'Installing npm dependencies...'
        npm install
    }

    Write-Host 'Running expo-doctor...'
    npx expo-doctor 2>&1 | ForEach-Object { Write-Host $_ }

    Write-Host ''
    Write-Host 'Next steps:' -ForegroundColor Green
    Write-Host '  cd mobile'
    Write-Host '  npx eas login'
    Write-Host '  npx eas init'
    Write-Host '  npm run build:dev:android'
    Write-Host ''
    Write-Host 'Guide: docs/DEV_BUILD_ANDROID.md'
}
finally {
    Pop-Location
}
