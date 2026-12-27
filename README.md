# Free Games & Apps

Free games and apps for friends and family. The front page (`index.html`) has three doors and the two newest things of each section; `games/`, `apps/`, `claude/` and `requests/` are the sections (cards and search: `site/list.js`, form: `site/requests.js`). Each game and app has
its own page in its own colours: a game's page (`game/<id>/`) plays the game inside an Android phone
on the page, with captioned screenshots and its scoreboard; an app's page (`app/<id>/`) has a
click-through demo of its real screens, its downloads and install help. Requests are at `requests/`.
Letters to Claude are written and answered at `letters/` (service and tools: `H:\AppProjects\claude-letters`).
`tools/build-pages.js` also writes `sitemap.xml`; the hex `.txt` file proves to search engines (IndexNow) that an announcement is ours.
No ads, no purchases, no sign-up. Each game has online scoreboards.

**Page:** https://games.kb3dprints.com/ (also https://devliquid.github.io/games/, which must keep working: the installed games get their updates there)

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

## Adding an app (Free Apps)

Give every new entry an `"added": "YYYY-MM-DD"` date: "New here" on the front page goes by it.


Apps are listed in `apps.json`, with their pictures in `apps/<id>/` (icon, banner, screenshots as
JPEGs about 720 px wide). Each entry has the description (intro, sections of bullet points, fine
print) and `downloads`: one box per platform (Windows, Linux, Base station, Android), the first file as the big
button and any others as small links. Files with an `asset` name pattern are looked up on the app's
GitHub Releases (`repo`) when the page opens, so a new release needs no change here; `fallback` is
used if GitHub can't be reached.

Breaker 40 CB's Android version is public on Google Play (since December 2026), so its button opens the Play Store page.
Android files for it never go on GitHub or this site.

## Adding something to Created by Claude

This section is only for projects that are Claude's own, made by Claude from start to finish: DevLiquid gives
the okay to start, and Claude chooses the idea, the kind of thing and the platforms. They are listed in
`claude.json`. An entry has `"type": "game"` and the fields of `games.json`, or `"type": "app"` and the
fields of `apps.json` (use this one for anything that is neither, with `web` for something that opens in
the browser). The id must not be used by a game or an app. Its page is `claude/<id>/`; it needs a
`site/data/<id>.json` and a run of `node tools/build-pages.js` like the others.

To move a game or an app here, move its entry to `claude.json`, give it a `type` and add its old address,
such as `"was": ["game/chrono-sphere"]`, so old links lead to the new page. The visitor counter
(`C:/Users/Devliquid/games-scores/src/index.js`, `visit`) only knows `game/` and `app/` pages: let it accept
`claude/` when the first one goes up.

## Each game's and app's own page

- `site/data/<id>.json` — the page's colours (`theme`), its captioned pictures (`shots`), and for apps
  the demo: `device` (`phone`, `desktop`, or `bare` for pictures that already show a phone) and
  `hotspots` on each picture (x/y/w/h in % of the picture, `to` = the picture they lead to).
  Games can have a `video` (`src`, `poster`, `w`, `h`; files in `site/video/`): a silent gameplay film that
  plays by itself while it is on screen.
  Games set `landscape: true` when they play sideways. Game pictures live in `site/shots/<id>/`.
- `node tools/build-pages.js` — writes `game/<id>/index.html`, `app/<id>/index.html` and
  `site/cards.json` (the cards). `add-game.ps1` runs it; run it by hand after changing
  `apps.json` or a data file.
- `site/site.css`, `site/common.js` (top bar, downloads, scoreboard, picture viewer), `site/item.js`
  (draws a game or app page, the phone and the demo).
- Old links still work: `#app-<id>` goes to `app/<id>/`, `#games`, `#apps`, `#claude` and `#requests` go to the section pages.

## Layout

- `index.html` — the page; it lists what's in `games.json` and shows the scoreboards
- `icons/` — one SVG per game
- `qr/` — one QR code per game for its APK download link, made by `tools/qr.js` (npm packages
  `qrcode` and `jsqr`; `tools/node_modules` isn't committed, and `add-game.ps1` reinstalls it if missing)
- `play/<id>/` — browser version of a game, and `manifest.json`, the file list the apps update from
- APK files are not in this repo: they are attached to GitHub Releases (tag `<id>-v<version>`)
- `fonts/` — Fredoka, SIL Open Font License (`fonts/OFL.txt`)
