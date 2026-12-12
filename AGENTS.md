# AGENTS.md

ASCII Aurora is a theme for the Claude desktop app, built as a Claude Code mod
(a plugin with a hooks module). Read these before changing anything:

- [README.md](README.md): what the theme does, its commands, and how to
  install it.
- [DESIGN.md](DESIGN.md): the look, as design tokens and guidance, in
  [Google's DESIGN.md format](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md).
- [ARCHITECTURE.md](ARCHITECTURE.md): how it's built, and the approaches
  already tried and dropped.

## Layout

The repository is a marketplace with one plugin in it, laid out like
Anthropic's own plugin repository:

- **`plugins/ascii-aurora-theme/`** is the plugin: what's installed, and what
  the plugin directory scans. It holds only what the theme runs, its README
  (the directory listing's text), its licence, its icon and two listing
  pictures. Paths like `hooks/scene.js` in these docs are inside it.
- **Everything else is the project around it:** the root README and gallery,
  these docs, `scripts/` (with `make-colors.js`), and
  `.claude-plugin/marketplace.json`, which points at the plugin folder.

Put a new file in the plugin folder only if the theme needs it to run, or the
listing needs it to show.

## Commands

Run these from the repository's root before opening a pull request. Each
should pass.

```bash
claude plugin validate .
```

```bash
claude plugin test plugins/ascii-aurora-theme
```

```bash
node scripts/check-design.mjs
```

```bash
tsc -p plugins/ascii-aurora-theme
```

- **Validate with Claude Code 2.1.331 or later.** Earlier versions wrongly
  warn that the `Backdrop` hook never runs. Check with `claude --version`.
  From the root, `validate .` checks the marketplace and the plugin together.
- **The type-check** needs TypeScript 5.4 or later (see
  [typescriptlang.org](https://www.typescriptlang.org/download/) for how to
  install it), and the API types in the plugin's `.claude-plugin/types/`.
  Claude Code writes those each time it loads the plugin from your folder,
  and they aren't committed.
- **Before a release,** also run
  `claude plugin validate plugins/ascii-aurora-theme --profile directory --strict`.
  It applies the plugin directory's checks.
- **Looking at your change:** `node scripts/preview-scene.mjs` writes the
  still sky to `preview/scene.svg`, and `node scripts/make-icon.mjs` redraws
  the plugin's icon. To see the real thing, install the plugin from this
  folder (see the README's "Working on it") and run `/reload-plugins` in the
  desktop app. Look in both light and dark mode.

## Rules

These aren't obvious from the code, and breaking them fails quietly.

- **Colours live in the code and in DESIGN.md together.**
  - The app's colours are in `hooks/palette.js`, and the sky's are in
    `hooks/scene.js`.
  - After changing `palette.js`, run `node scripts/build-theme.mjs`. It
    rebuilds `hooks/theme-colors.js`, the full set of colours the mod ships.
    Never edit that file by hand.
  - Then update DESIGN.md's tokens and any text that names the colour, and
    run `node scripts/check-design.mjs`. It also fails if `theme-colors.js`
    is out of date.
- **Never edit `scripts/make-colors.js` or `scripts/make-colors.d.ts`.**
  - They're copied from Claude Code's plugin-authoring skill, and not ours to
    license. Copy them again when Claude Code updates them.
  - Keep them out of the plugin folder, and don't import them from it. The
    plugin directory refuses a mod holding `make-colors.js`'s long encoded
    string, and reads its colour "tokens" as a key. That's why the colours
    are built ahead of time.
- **Nothing in the plugin folder may reach outside it.** No import, path or
  command there may climb out with `..`: the directory blocks it, and people
  who install the plugin get only its folder.
- **In the plugin folder, keep web addresses out of code, tests included.**
  The directory pairs any web address it finds there with anything it reads
  as a key, and refuses the pair as a credential leaving the user's machine.
  A dummy example.com address in a test was enough. In a test, use a local
  value such as `#sky`. The SVG namespace in the sky's markup has to stay.
- **In the plugin folder, don't name a bundled image or font in code or
  settings,** and don't write one's path in backticks in its README. The
  directory refuses the first and holds the second for a reviewer. Show
  images in Markdown with `![]()`.
- **An image in the plugin folder can trip the shell-command check by
  chance.** The directory reads images' printable bytes, and compressed data
  sometimes spells a PowerShell run command or a quoted shell name. If it
  names an image, re-encode it at a slightly different quality and validate
  again, or use another picture.
- **Don't declare your own `$`, `on` or `next`.** The directory reserves them
  for the engine, the hook registrar and a hook's third parameter.
- **Keep each curtain inside its hues.**
  - The shader tells the three curtains apart by colour: main 115° to 178°,
    ribbon 182° to 238°, veil 242° to 345°.
  - A colour outside its range makes those characters move with another
    curtain.
- **Keep everything under the ridge muted.**
  - Below 556 points down the drawing, while the Christmas lights are up,
    the shader treats anything bright and strongly coloured as a bulb and
    twinkles it.
  - That covers the ground, the ridges, the pines and the snow.
- **Don't animate the SVG.** CSS animation in it freezes in the app. All
  motion belongs to `hooks/aurora-sky.ts`.
- **Slide each curtain as a whole.**
  - Any per-row or per-pixel difference in a curtain's shift shows as warping
    or a rolling shutter. The stars never move.
  - See ARCHITECTURE.md's table of what was tried before adding motion.
- **The SVG's `<style>` takes no CSS comments and no backslashes.** The app's
  checks read its text.
- **Message words need 3:1 contrast or better** against every colour in
  their frame, in both modes, or the app refuses the style.
- **Sound has limits.** A layer's attack plus release can be at most 4
  seconds, and the app refuses sound that takes too long to render. The tests
  print the app's reason.
- **Pass `$` (the engine) only to top-level functions.** The mod's checks
  refuse it anywhere else.
- **In tests, a stand-in for an engine call answers `{ value }`.** Tests can't
  read files.
- **Keep the theme working without its extras.**
  - `$.theme.set` may refuse sound or styles, so `setLook()` falls back a
    step at a time.
  - The clock may be missing, so `now()` answers undefined.
  - Keep both.
- **Keep the sky's spare scene name.**
  - The `Backdrop` hook draws the sky as `ascii-aurora-theme` or
    `ascii-aurora-theme-restore`.
  - `/ascii-aurora-restore` swaps between them. It's the one way we've found
    to make the app draw the sky again after a graphics crash. See
    ARCHITECTURE.md.
- **Commands start with `ascii-aurora-`**, so none clashes with another
  plugin's.
- **Two READMEs.** The root README is the GitHub page, with the full gallery.
  The plugin's README is the directory listing's text, with two pictures and
  no web links. Keep the features and commands in both in step with any
  change you make to them.

## Working

- **One branch per change, cut from `main`.**
- **Each experiment on its own branch from `main`.** Don't stack one
  experiment on another: only the approach that's chosen is merged, and the
  rest stay on their branches or become `experiment/…` tags.
- **Changes reach `main` through pull requests.** Only the owner merges.
- **Leave the version** in the plugin's `.claude-plugin/plugin.json` alone
  unless you're asked to release.
- **Write in British English** (colour, centre), in plain, short sentences:
  code comments, docs, and the theme's own words. Comments say why, not
  what. DESIGN.md's "Voice & Content Strategy" covers the theme's own words.
