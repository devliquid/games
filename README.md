# Free Games

Free games for friends and family: download for Android, or play in the browser.
No ads, no purchases, no accounts.

**Page:** https://devliquid.github.io/games/

## Adding a game or a new version

```powershell
.\add-game.ps1 -Id my-game -Name "My Game" -Version 1.0 -Apk <path to signed release APK> `
  -Icon <icon.svg> -Tagline "One line" -Description "A few sentences" -WebDir <folder with index.html>
```

For a new version of a game that's already listed, only `-Id`, `-Version` and `-Apk` are needed
(add `-WebDir` to update the browser copy). The APK must be signed with the same release key and
have a higher versionCode, or phones won't install it over the old one.

## Layout

- `index.html` — the page; it lists what's in `games.json`
- `icons/` — one SVG per game
- `qr/` — one QR code per game for its APK download link, made by `tools/qr.js` (npm packages
  `qrcode` and `jsqr`; `tools/node_modules` isn't committed, and `add-game.ps1` reinstalls it if missing)
- `play/<id>/` — browser version of a game, when it has one
- APK files are not in this repo: they are attached to GitHub Releases (tag `<id>-v<version>`)
- `fonts/` — Fredoka, SIL Open Font License (`fonts/OFL.txt`)
