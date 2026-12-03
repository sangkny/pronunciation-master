# Install repo git hooks + optional HTTPS push URL (local .git/config only).
param(
  [switch]$HttpsPush
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$hooksSrc = Join-Path $root 'scripts\git-hooks'
$hooksDst = Join-Path $root '.git\hooks'

if (-not (Test-Path $hooksDst)) {
  Write-Error ".git/hooks not found — run from a clone with .git"
}

Copy-Item (Join-Path $hooksSrc 'post-commit') (Join-Path $hooksDst 'post-commit') -Force
Write-Host "Installed post-commit hook"

if ($HttpsPush) {
  Push-Location $root
  $safe = (Resolve-Path $root).Path.Replace('\', '/')
  & git -c "safe.directory=$safe" config --local remote.origin.pushurl 'https://github.com/sangkny/pronunciation-master.git'
  & git -c "safe.directory=$safe" config --local --add safe.directory $safe
  Write-Host "Set local pushurl HTTPS + safe.directory for this repo only"
  Pop-Location
}