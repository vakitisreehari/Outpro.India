#!/usr/bin/env pwsh
Write-Host "Run-Dev helper script — copies reference image, installs deps, starts dev server`n"

$ErrorActionPreference = 'Stop'

# Paths
$userDownloads = Join-Path $env:USERPROFILE 'Downloads'
$sourceHero = Join-Path $userDownloads 'ChatGPT Image May 22, 2026, 07_18_00 PM (1).png'
$sourceLogo = Join-Path $userDownloads 'ChatGPT Image May 22, 2026, 07_18_00 PM (1).png'
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$publicAssets = Join-Path $projectRoot 'public\assets'

Write-Host "Project root: $projectRoot"
Write-Host "Looking for hero image at: $sourceHero`n"

# Ensure asset directories
New-Item -ItemType Directory -Force -Path $publicAssets | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $publicAssets 'portfolio') | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $publicAssets 'about') | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $publicAssets 'team') | Out-Null

if (Test-Path $sourceHero) {
    $targetHero = Join-Path $publicAssets 'hero-reference.png'
    Copy-Item -Force -Path $sourceHero -Destination $targetHero
    Write-Host "Copied hero image to $targetHero"
} else {
    Write-Host "Hero image not found in Downloads. Please place your reference image at:`n$sourceHero`nOr copy it manually into public/assets/hero-reference.png"
}

if (Test-Path $sourceLogo) {
    $targetLogo = Join-Path $publicAssets 'logo.png'
    Copy-Item -Force -Path $sourceLogo -Destination $targetLogo
    Write-Host "Copied logo to $targetLogo"
} else {
    Write-Host "Logo not found in Downloads at $sourceLogo. You can copy your logo to public/assets/logo.png"
}

Write-Host "\nInstalling dependencies (this may take a few minutes)..."
npm install

Write-Host "Starting development server..."
npm run dev
