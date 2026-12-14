<#
Adds a game (or a new version of one) to the Free Games site.

  .\add-game.ps1 -Id sweet-cascade -Name "Sweet Cascade" -Version 1.1 `
      -Apk C:\path\app-release.apk -Icon C:\path\icon.svg `
      -Tagline "A colorful match-3 puzzle adventure" -Description "..." `
      -WebDir C:\path\assets        # optional: folder with index.html to make "Play in browser"

For a new version of an existing game, only -Id, -Version and -Apk are needed
(plus -WebDir to refresh the browser copy); everything else is kept.

Game files only (no new APK):  .\add-game.ps1 -Id star-stacker -WebDir C:\path\assets
Raise "content" in the game's assets\version.json first. Phones with the app download the new
files in the background and use them from the next start (or when the player taps Restart).

What it does: copies the icon and browser version into the site (with manifest.json, the list of
game files the apps update from), makes a QR code for the APK download link (and checks it scans
back to that link), updates games.json, commits and pushes the site, and uploads the APK to a
GitHub Release named <id>-v<version>.
The APK must be signed with the game's release key and have a higher versionCode
than the last one, or phones won't install it as an update.
#>
param(
  [Parameter(Mandatory)][string]$Id,
  [string]$Version,
  [string]$Apk,
  [string]$Name, [string]$Tagline, [string]$Description, [string]$Icon,
  [string]$WebDir, [string]$Android = "8.0",
  [string]$Repo = "devliquid/games"
)
$ErrorActionPreference = 'Stop'
$gh = "C:\Program Files\GitHub CLI\gh.exe"
$site = $PSScriptRoot
if ($Id -notmatch '^[a-z0-9-]+$') { throw "Id must be lowercase letters, numbers and dashes, e.g. sweet-cascade" }
if ($Apk -and -not (Test-Path $Apk)) { throw "APK not found: $Apk" }
if ($Apk -and -not $Version) { throw "-Version is needed with -Apk" }
if (-not $Apk -and -not $WebDir) { throw "Give -Apk (a new app version) or -WebDir (new game files), or both" }

$jsonPath = Join-Path $site 'games.json'
# Windows PowerShell 5.1 hands back a JSON array as one object; ForEach-Object unrolls it into the games
$games = @((Get-Content $jsonPath -Raw -Encoding UTF8 | ConvertFrom-Json) | ForEach-Object { $_ })
$old = $games | Where-Object id -eq $Id
if (-not $old -and (-not $Name -or -not $Tagline -or -not $Description -or -not $Icon -or -not $Apk)) {
  throw "New game: -Name, -Tagline, -Description, -Icon and -Apk are required."
}

if ($Icon) { Copy-Item $Icon (Join-Path $site "icons\$Id.svg") -Force }
$play = if ($old) { $old.play } else { $null }
if ($WebDir) {
  if (-not (Test-Path (Join-Path $WebDir 'index.html'))) { throw "No index.html in $WebDir" }
  $dest = Join-Path $site "play\$Id"
  if (Test-Path $dest) { Remove-Item $dest -Recurse -Force }
  Copy-Item $WebDir $dest -Recurse
  $play = "play/$Id/"
  if (Test-Path (Join-Path $dest 'version.json')) {
    node (Join-Path $site 'tools\manifest.js') $dest
    if ($LASTEXITCODE) { throw "manifest failed" }
  }
}

if ($Apk) {
  $fileName = (($(if ($Name) { $Name } else { $old.name })) -replace '[^A-Za-z0-9]', '') + "-$Version.apk"
  $tag = "$Id-v$Version"
  $size = '{0:N1} MB' -f ((Get-Item $Apk).Length / 1MB)
  $apkUrl = "https://github.com/$Repo/releases/download/$tag/$fileName"
  if (-not (Test-Path (Join-Path $site 'tools\node_modules\qrcode'))) { npm install --prefix (Join-Path $site 'tools') --ignore-scripts --no-fund --no-audit }
  node (Join-Path $site 'tools\qr.js') $apkUrl (Join-Path $site "qr\$Id.svg")
  if ($LASTEXITCODE) { throw "QR code failed its scan check" }
} else {
  $Version = $old.version; $apkUrl = $old.apk; $size = $old.apkSize
}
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
# a new game goes first; an update keeps its place
if ($old) { $list = @($games | ForEach-Object { if ($_.id -eq $Id) { [pscustomobject]$entry } else { $_ } }) }
else { $list = @([pscustomobject]$entry) + @($games) }
[IO.File]::WriteAllText($jsonPath, (ConvertTo-Json @($list) -Depth 4), (New-Object Text.UTF8Encoding $false))

if ($Apk) {
  $tmp = Join-Path ([IO.Path]::GetTempPath()) $fileName
  Copy-Item $Apk $tmp -Force
  & $gh release create $tag $tmp -R $Repo --title "$($entry.name) $Version" --notes "$($entry.name) $Version for Android $Android or newer."
  if ($LASTEXITCODE) { throw "Release upload failed" }
  Remove-Item $tmp
}

# the game's own page (game/<id>/) and its card on the home page; a new game also needs
# site/data/<id>.json (colours + captioned screenshots in site/shots/<id>/), see README
node (Join-Path $site 'tools\build-pages.js')
if ($LASTEXITCODE) { throw "build-pages failed" }
if (-not (Test-Path (Join-Path $site "site\data\$Id.json"))) { Write-Warning "No site\data\$Id.json yet: the game's page uses plain colours and has no pictures" }

# git prints warnings (like line endings) on stderr; don't let those stop the script
$ErrorActionPreference = 'Continue'
git -C $site add -A 2>$null
git -C $site commit -q -m "$($entry.name) $(if ($Apk) { $Version } else { 'game files update' })"
if ($LASTEXITCODE) { throw "git commit failed" }
git -C $site push -q
if ($LASTEXITCODE) { throw "git push failed" }
Write-Host "Done. The page updates in a minute or two: https://devliquid.github.io/games/"
