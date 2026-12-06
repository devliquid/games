<#
Adds a game (or a new version of one) to the Free Games site.

  .\add-game.ps1 -Id sweet-cascade -Name "Sweet Cascade" -Version 1.1 `
      -Apk C:\path\app-release.apk -Icon C:\path\icon.svg `
      -Tagline "A colorful match-3 puzzle adventure" -Description "..." `
      -WebDir C:\path\assets        # optional: folder with index.html to make "Play in browser"

For a new version of an existing game, only -Id, -Version and -Apk are needed
(plus -WebDir to refresh the browser copy); everything else is kept.

What it does: copies the icon and browser version into the site, makes a QR code for the
APK download link (and checks it scans back to that link), updates games.json,
commits and pushes the site, and uploads the APK to a GitHub Release named <id>-v<version>.
The APK must be signed with the game's release key and have a higher versionCode
than the last one, or phones won't install it as an update.
#>
param(
  [Parameter(Mandatory)][string]$Id,
  [Parameter(Mandatory)][string]$Version,
  [Parameter(Mandatory)][string]$Apk,
  [string]$Name, [string]$Tagline, [string]$Description, [string]$Icon,
  [string]$WebDir, [string]$Android = "8.0",
  [string]$Repo = "devliquid/games"
)
$ErrorActionPreference = 'Stop'
$gh = "C:\Program Files\GitHub CLI\gh.exe"
$site = $PSScriptRoot
if ($Id -notmatch '^[a-z0-9-]+$') { throw "Id must be lowercase letters, numbers and dashes, e.g. sweet-cascade" }
if (-not (Test-Path $Apk)) { throw "APK not found: $Apk" }

$jsonPath = Join-Path $site 'games.json'
# Windows PowerShell 5.1 hands back a JSON array as one object; ForEach-Object unrolls it into the games
$games = @((Get-Content $jsonPath -Raw -Encoding UTF8 | ConvertFrom-Json) | ForEach-Object { $_ })
$old = $games | Where-Object id -eq $Id
if (-not $old -and (-not $Name -or -not $Tagline -or -not $Description -or -not $Icon)) {
  throw "New game: -Name, -Tagline, -Description and -Icon are required."
}

if ($Icon) { Copy-Item $Icon (Join-Path $site "icons\$Id.svg") -Force }
$play = if ($old) { $old.play } else { $null }
if ($WebDir) {
  if (-not (Test-Path (Join-Path $WebDir 'index.html'))) { throw "No index.html in $WebDir" }
  $dest = Join-Path $site "play\$Id"
  if (Test-Path $dest) { Remove-Item $dest -Recurse -Force }
  Copy-Item $WebDir $dest -Recurse
  $play = "play/$Id/"
}

$fileName = (($(if ($Name) { $Name } else { $old.name })) -replace '[^A-Za-z0-9]', '') + "-$Version.apk"
$tag = "$Id-v$Version"
$size = '{0:N1} MB' -f ((Get-Item $Apk).Length / 1MB)
$apkUrl = "https://github.com/$Repo/releases/download/$tag/$fileName"
if (-not (Test-Path (Join-Path $site 'tools\node_modules\qrcode'))) { npm install --prefix (Join-Path $site 'tools') --ignore-scripts --no-fund --no-audit }
node (Join-Path $site 'tools\qr.js') $apkUrl (Join-Path $site "qr\$Id.svg")
if ($LASTEXITCODE) { throw "QR code failed its scan check" }
$entry = [ordered]@{
  id = $Id
  name = $(if ($Name) { $Name } else { $old.name })
  tagline = $(if ($Tagline) { $Tagline } else { $old.tagline })
  description = $(if ($Description) { $Description } else { $old.description })
  version = $Version
  android = $Android
  apk = $apkUrl
  apkSize = $size
  play = $play
  icon = "icons/$Id.svg"
  qr = "qr/$Id.svg"
  added = $(if ($old) { $old.added } else { (Get-Date -Format 'yyyy-MM-dd') })
}
# newest (or just updated) game first; the others keep their order
$list = @([pscustomobject]$entry) + @($games | Where-Object id -ne $Id)
[IO.File]::WriteAllText($jsonPath, (ConvertTo-Json @($list) -Depth 4), (New-Object Text.UTF8Encoding $false))

$tmp = Join-Path ([IO.Path]::GetTempPath()) $fileName
Copy-Item $Apk $tmp -Force
& $gh release create $tag $tmp -R $Repo --title "$($entry.name) $Version" --notes "$($entry.name) $Version for Android $Android or newer."
if ($LASTEXITCODE) { throw "Release upload failed" }
Remove-Item $tmp

# git prints warnings (like line endings) on stderr; don't let those stop the script
$ErrorActionPreference = 'Continue'
git -C $site add -A 2>$null
git -C $site commit -q -m "$($entry.name) $Version"
if ($LASTEXITCODE) { throw "git commit failed" }
git -C $site push -q
if ($LASTEXITCODE) { throw "git push failed" }
Write-Host "Done. The page updates in a minute or two: https://devliquid.github.io/games/"
