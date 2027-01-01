// Puts the shared app shell (update checks + scoreboard bridge) into each game's Android project:
//   node shared/apply-shell.js            (all games)     node shared/apply-shell.js star-stacker
// Writes MainActivity.kt and WebUpdater.kt, adds the INTERNET permission, and copies hub.js into
// the game's assets. It doesn't touch versions or the game itself.
const fs = require("fs"), path = require("path");
const ROOT = "C:/Users/Devliquid/AndroidStudioProjects";
const GAMES = {
  "sweet-cascade": { dir: "SweetCascade", pkg: "com.sweetcascade.game", title: "Sweet Cascade", bg: "#2a1240", back: "sweetBack" },
  "word-finder": { dir: "WordFinder", pkg: "com.wordfinder.game", title: "Word Finder", bg: "#13294b", back: "wfBack" },
  "coin-pusher": { dir: "CoinPusher", pkg: "com.coinpusher.game", title: "Coin Pusher", bg: "#1a0a10", back: "cpBack" },
  "star-stacker": { dir: "StarStacker", pkg: "com.starstacker.game", title: "Star Stacker", bg: "#0b0f2a", back: "ssBack" },
  "wiggle-worm": { dir: "WiggleWorm", pkg: "com.wiggleworm.game", title: "Wiggle Worm", bg: "#16361f", back: "wwBack" },
  "beach-rally": { dir: "BeachRally", pkg: "com.beachrally.game", title: "Beach Rally", bg: "#1b6f8f", back: "brBack" },
  "bird-crash": { dir: "BirdCrash", pkg: "com.birdcrash.game", title: "Bird Crash", bg: "#2a7fb8", back: "bcBack" },
  "block-bop": { dir: "BlockBop", pkg: "com.blockbop.game", title: "Block Bop", bg: "#3b2a5c", back: "bbBack" },
  "star-sweeper": { dir: "StarSweeper", pkg: "com.starsweeper.game", title: "Star Sweeper", bg: "#0b1030", back: "swBack" },
  "reef-guard": { dir: "ReefGuard", pkg: "com.reefguard.game", title: "Reef Guard", bg: "#062c4a", back: "rgBack" },
  "sneaky-steps": { dir: "SneakySteps", pkg: "com.sneakysteps.game", title: "Sneaky Steps", bg: "#1d1830", back: "snBack" },
  "just-a-button": { dir: "JustAButton", pkg: "com.justabutton.game", title: "Just a Button", bg: "#1e1b2e", back: "jbBack" },
  "sudoku-climb": { dir: "SudokuClimb", pkg: "com.sudokuclimb.game", title: "Sudoku Climb", bg: "#1c6b5a", back: "scBack" },
};
const here = __dirname;
const only = process.argv[2];
for (const [id, g] of Object.entries(GAMES)) {
  if (only && only !== id) continue;
  const app = path.join(ROOT, g.dir, "app/src/main");
  const javaDir = path.join(app, "java", ...g.pkg.split("."));
  for (const f of ["MainActivity.kt", "WebUpdater.kt"]) {
    const src = fs.readFileSync(path.join(here, "android", f), "utf8")
      .replace(/__PKG__/g, g.pkg).replace(/__TITLE__/g, g.title).replace(/__GAME__/g, id).replace(/__BG__/g, g.bg).replace(/__BACK__/g, g.back);
    fs.writeFileSync(path.join(javaDir, f), src);
  }
  const man = path.join(app, "AndroidManifest.xml");
  let m = fs.readFileSync(man, "utf8");
  if (!m.includes("android.permission.INTERNET"))
    m = m.replace(/(<manifest[^>]*>)/, `$1\n\n    <!-- scoreboards and game updates -->\n    <uses-permission android:name="android.permission.INTERNET" />`);
  fs.writeFileSync(man, m);
  fs.copyFileSync(path.join(here, "hub.js"), path.join(app, "assets/hub.js"));
  console.log("shell applied:", id);
}
