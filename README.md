# Free Games & Apps

Free games and apps for friends and family. Two tabs: **Free Games** (download for Android, or
play in the browser) and **Free Apps** (`#apps`).
No ads, no purchases, no sign-up. Each game has online scoreboards.

**Page:** https://devliquid.github.io/games/

## Adding a game or a new version

```powershell
.\add-game.ps1 -Id my-game -Name "My Game" -Version 1.0 -Apk <path to signed release APK> `
  -Icon <icon.svg> -Tagline "One line" -Description "A few sentences" -WebDir <folder with index.html>
```

For a new version of a game that's already listed, only `-Id`, `-Version` and `-Apk` are needed
(add `-WebDir` to update the browser copy). The APK must be signed with the same release key and
have a higher versionCode, or phones won't install it over the old one.

## Updating a game's files without a new APK

Raise `content` in the game's `assets/version.json`, then:

```powershell
.add-game.ps1 -Id star-stacker -WebDir <the game's assets folder>
```

Phones that have the app download the changed files in the background (checked against
`play/<id>/manifest.json`) and use them from the next start, or right away when the player
taps **Restart** on the banner. Progress is kept. A change that needs new Android code (Kotlin,
permissions) still needs a new APK: raise `versionCode` and `minApp` in `version.json`
to that versionCode, and the older apps show an **Update** button instead.

## Scoreboards and the app shell

- `shared/hub.js` — the scoreboard (nickname + 4-digit PIN, the same in every game), and the
  update banners. Every game loads it from its assets.
- `shared/android/` — `MainActivity.kt` and `WebUpdater.kt` templates for the games.
- `node shared/apply-shell.js [id]` — puts those into the games' Android projects and copies hub.js.
- The scores are kept by a Cloudflare Worker in `C:UsersDevliquidgames-scores` (its README
  says how to remove a player). A new game needs its boards added there in `src/games.js`.

## Adding an app (Free Apps tab)

Apps are listed in `apps.json`, with their pictures in `apps/<id>/` (icon, banner, screenshots as
JPEGs about 720 px wide). Each entry has the description (intro, sections of bullet points, fine
print) and `downloads`: one box per platform (Windows, Linux, Base station, Android), the first file as the big
button and any others as small links. Files with an `asset` name pattern are looked up on the app's
GitHub Releases (`repo`) when the page opens, so a new release needs no change here; `fallback` is
used if GitHub can't be reached.

Breaker 40 CB's Android version is in closed testing, so its button opens the tester sign-up link.
When it's public on Google Play, change the Android `url` in its downloads to
https://play.google.com/store/apps/details?id=com.breaker40.cb and drop the note.

## Layout

- `index.html` — the page; it lists what's in `games.json` and shows the scoreboards
- `icons/` — one SVG per game
- `qr/` — one QR code per game for its APK download link, made by `tools/qr.js` (npm packages
  `qrcode` and `jsqr`; `tools/node_modules` isn't committed, and `add-game.ps1` reinstalls it if missing)
- `play/<id>/` — browser version of a game, and `manifest.json`, the file list the apps update from
- APK files are not in this repo: they are attached to GitHub Releases (tag `<id>-v<version>`)
- `fonts/` — Fredoka, SIL Open Font License (`fonts/OFL.txt`)
