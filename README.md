# ASCII Aurora

A theme for the Claude desktop app, built as a Claude Code mod. An aurora
borealis made entirely of ASCII characters sways behind the conversation, over
ASCII mountains and a pine forest: under a starry night sky in dark mode, and
a daytime aurora sky in light mode. Text, code and messages take the aurora's
colours. Snow falls in the cold months, the pines are hung with lights at
Christmas, and an optional ambient sound brings wind, high bells and low notes.

![ASCII Aurora in dark mode](docs/images/dark.webp)

Themes draw in the desktop and mobile apps only. The terminal and editors
ignore them.

## Gallery

|   | Dark mode | Light mode |
| --- | --- | --- |
| **Every day** | ![Dark mode](docs/images/dark.webp) | ![Light mode](docs/images/light.webp) |
| **Snow** | ![Dark mode with snow](docs/images/dark-snow.webp) | ![Light mode with snow](docs/images/light-snow.webp) |
| **Christmas** | ![Dark mode at Christmas](docs/images/dark-christmas.webp) | ![Light mode at Christmas](docs/images/light-christmas.webp) |
| **Snow and Christmas** | ![Dark mode with snow at Christmas](docs/images/dark-snow-christmas.webp) | ![Light mode with snow at Christmas](docs/images/light-snow-christmas.webp) |

These are mock-ups, not screenshots of the app. The sky is the real backdrop,
drawn by a WebGL copy of the shader and frozen at one moment. The conversation
in front of it is drawn in the theme's own colours and message styles.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install ascii-aurora-theme --marketplace iamkevinv/claude-theme-ascii-aurora
```

Answer `y` to add the marketplace, then press Enter to install for your user.

Or from a shell:

```bash
claude plugin install ascii-aurora-theme --marketplace iamkevinv/claude-theme-ascii-aurora
```

In the Claude desktop app, where `/plugin` doesn't run: click **+** next to
the prompt box, then **Plugins**, **Add marketplace** with
`iamkevinv/claude-theme-ascii-aurora`, then **Add plugin**.

Once installed it loads in every new session, desktop app included. To update
to the latest version:

```bash
claude plugin update ascii-aurora-theme@claude-theme-ascii-aurora
```

If you installed it before it was renamed, under the name `ascii-aurora`,
updating won't carry it over. Uninstall the old name and install the new one:

```bash
claude plugin uninstall ascii-aurora@claude-theme-ascii-aurora
```

```bash
claude plugin marketplace update claude-theme-ascii-aurora
```

```bash
claude plugin install ascii-aurora-theme@claude-theme-ascii-aurora
```

## Features

### The sky

- **Three aurora curtains** of `. ' : ; ! | l I #` rays, each in its own
  colour family: green and teal low, cyan and blue above, violet and magenta
  highest. Each has a soft glow beneath it.
- **They move on the GPU.** The sky is drawn once as a still picture, and a
  small shader brings it to life in the desktop app. It tells the curtains
  apart by colour and slides each on its own clock: 34, 43 and 57 seconds each
  way, with the middle one going against the others. Each glides smoothly by
  fractions of a pixel and is resampled sharply, so the characters keep their
  shape and edges.
- **Light on the move.** Each curtain breathes on its own clock and shimmers
  in patches, and a band of light travels along them every 30 seconds.
- **Stars** stay put while the curtains move, each twinkling as a whole on
  its own clock.
- **Mountains and forest:** two ASCII ranges, with snow-lit peaks and a pine
  forest along the near one. They stay still.
- **Still where it should be.** With reduced motion turned on, or on the
  mobile app, the still sky shows on its own.
- **Still when you'd rather.** The moving sky keeps your computer's graphics
  chip busy. To spare it, run `/ascii-aurora-sky still`, or right-click and
  choose **Sky: keep it still**. The still sky then shows on its own, in this
  session and later ones. See
  [What the moving sky costs](#what-the-moving-sky-costs).

### Light and dark mode

The theme follows your own light or dark setting.

- **Dark mode** is a polar night: near-black navy surfaces, icy mint text, a
  starry sky and dark green pines.
- **Light mode** is a daytime aurora sky: pale periwinkle surfaces and deep
  indigo text.
  - The sky is periwinkle overhead, lightening to near white at the horizon,
    with a bright glow low on one side.
  - The aurora is laid on as added light, as daytime aurora is, so it shows
    pale and bright in blue-green, light blue and lilac.
  - There are no stars by day. The mountains turn slate with snow-white
    ridges, and the pines a deep evergreen.

### The conversation

- **Your messages** sit in an ASCII box (`+----+`), with teal lines and
  violet corners.
- **Claude's replies** sit on a plain panel, dark or light to match the mode,
  with only the corners marked.
- **Headings** are aurora teal. **Tool calls** sit in teal-edged rows.
- **Message text is monospace.**
- **Code** uses the aurora's colours: teal keywords, green strings, violet
  literals, magenta names and gold variables.
- **Frosted panels:** the app's panels frost over the moving sky, so the words
  stay easy to read.

### Snow

- In the cold months where you are, each session has a **30% chance** of
  light pixel snow falling over the whole scene, in three depths. Further
  flakes are smaller, slower and fainter.
- While it snows, the **top third of every pine is white with snow**: bright
  white by day, and a softer bluish white by night.
- The cold months are November to March in the Northern Hemisphere and May to
  September in the Southern. The hemisphere comes from your computer's time
  zone, so no location is asked for (the plugin's `hooks/season.js`).

### Christmas

- On **24 and 25 December**, by your computer's own calendar, every pine is
  hung with coloured lights and a gold star. Each bulb glows up and down on
  its own clock.
- The lights go up and come down around midnight, with no reload needed.

### Sound

Off until you press the speaker in the session's title bar.

- **Ambience:** wind over the snow, a high bell now and then like the sky
  crackling, and a low note answering it.
- **Cues:** soft chimes when you send a message, when Claude finishes, when
  it asks you something, and when you click the sky.
- **Wind** has two modes:
  - *Steady* is always there.
  - *Gusty* comes in windy and calm spells of random length, swelling and
    ebbing over 30 to 48 seconds, down to almost nothing between them.

  The wind choice is remembered across sessions.

### Commands

Each command is prefixed with the plugin's name, so none clashes with
another plugin's.

| Command | What it does |
| --- | --- |
| `/ascii-aurora-snow` | Lets it snow, or stops it, for the rest of the session, whatever the season. Add `on` or `off` to set it, or leave it off to switch. |
| `/ascii-aurora-christmas` | Hangs the Christmas lights, or takes them down, for the rest of the session, whatever the date. Add `on` or `off`, or leave it off to switch. |
| `/ascii-aurora-wind` | Switches the wind between steady and gusty. Add `steady` or `gusty` to pick one. |
| `/ascii-aurora-sky` | Keeps the sky still, or lets it move again, in this session and later ones. Add `still` or `moving`, or leave it off to switch. |
| `/ascii-aurora-restore` | Brings the sky back if the app has stopped drawing it. See [If the sky goes missing](#if-the-sky-goes-missing). |

You can also right-click an empty part of the conversation and choose
**Wind: make it gusty / steady**, or **Sky: keep it still / let it move**.

### What the moving sky costs

The moving sky is drawn by your computer's graphics chip, 30 times a
second.

These figures are a worst case for the screen they were measured on: the
Claude window filled the whole screen, so the sky was as big as it gets
there. They come from a Mac mini with an M4 Pro chip and a 2560 × 1440
screen, with the app otherwise idle. The moving figures average one-minute
runs: three plain, and six with snow and Christmas lights. The still sky's
come from one minute.

| | Sky moving | Moving, with snow and lights | Sky still |
| --- | --- | --- | --- |
| Time the GPU spent drawing for Claude | 20.9% | 22.8% | 0.3% |
| Claude's CPU use | 34.8% of one core | 35.6% of one core | 1.9% of one core |
| Claude's Energy Impact in Activity Monitor | 34.8 | 35.5 | 1.6 |

The GPU row is time, not capacity: how much of the time the GPU was busy
drawing for Claude, with all its cores. It doesn't say how hard the GPU
worked while busy.

A smaller window should cost less.

If you need that performance back, keep the sky still: run
`/ascii-aurora-sky still`, or right-click an empty part of the conversation
and choose **Sky: keep it still**. It stays still in later sessions too,
until you run `/ascii-aurora-sky moving`. Your system's reduced-motion
setting keeps it still as well, along with motion in other apps. On a Mac,
that's **Reduce motion** in System Settings → Accessibility → Display. On
Windows, turn off **Animation effects** in Settings → Accessibility → Visual
effects.

### If the sky goes missing

If you see the theme's colours but no sky, the Claude app has probably
stopped drawing it.

- **Why:** when the app's graphics process crashes, the app stops drawing
  the sky that was showing, as a precaution.
- **What you'll notice:** nothing but the missing sky. The app doesn't say
  so, it can remember this after a restart, and reloading the plugin doesn't
  undo it.
- **How often:** it has happened only once so far. It's reported to
  Anthropic as
  [anthropics/claude-code#115803](https://github.com/anthropics/claude-code/issues/115803).
- **The fix:** run `/ascii-aurora-restore`. The theme redraws the sky under a
  spare name for the rest of the session. Seeing a different sky makes the
  app forget that it stopped drawing the first one. From your next session,
  the sky draws under its usual name again.

## Problems and suggestions

If something doesn't look or work as you'd expect, or you have an idea for
the theme, please
[open an issue](https://github.com/iamkevinv/claude-theme-ascii-aurora/issues).

## Privacy

The theme runs entirely on your computer. It sends nothing anywhere and
fetches nothing.

- **Time zone and date:** it reads your computer's time zone and the date for
  the seasonal effects. The time zone and month decide whether snow can fall,
  and the date decides when the Christmas lights go up on 24 and 25 December.
  Neither leaves your computer.
- **Your settings:** it remembers two things, steady or gusty wind and a
  moving or still sky, in Claude Code's own storage for the plugin, on your
  computer.
- **Sound** is made by the Claude app from the notes the theme describes, with
  no audio files and no downloads.
- **The sky** is drawn from the theme's own files, by the app.

### What the theme hooks into

The theme is a Claude Code mod: code that Claude Code runs at a few points.
It hooks only these, and changes nothing else:

- **Session start:** sets the theme (colours, message styles, sound and the
  sky), rolls for snow, and starts the 10-minute Christmas check.
- **Its own five commands:** it answers `/ascii-aurora-snow`,
  `/ascii-aurora-christmas`, `/ascii-aurora-wind`, `/ascii-aurora-sky` and
  `/ascii-aurora-restore`, and no other command. It sees nothing of other
  commands.
- **The right-click menu** on the conversation: it adds the wind and sky
  rows.
- **The backdrop:** it draws the sky behind the conversation.

## Files

The repository is a marketplace with one plugin in it, laid out like
Anthropic's own plugin repository. The plugin, which is what gets installed,
is in `plugins/ascii-aurora-theme/`. Everything else is the project around
it.

**The plugin** (`plugins/ascii-aurora-theme/`):

| File | What it holds |
| --- | --- |
| `.claude-plugin/plugin.json` | The mod's name, version, description, author and licence |
| The icon, in `.claude-plugin/` | The plugin's icon, made by `scripts/make-icon.mjs` |
| `hooks/hooks.json` | Points Claude Code at `register.tsx` |
| `hooks/register.tsx` | Message styles, sound and wind modes, the still sky, the commands, the right-click rows, the snow roll, the Christmas check, and the backdrop |
| `hooks/palette.js` | The app's colours for both modes: roles, surfaces, text and messages |
| `hooks/theme-colors.js` | The theme's full set of colours, built from `palette.js` by `scripts/build-theme.mjs`. Don't edit it by hand |
| `hooks/scene.js` | Generates the still ASCII sky as one SVG, night and day, with the optional Christmas lights and snow caps. It's seeded, so the sky is the same every time |
| `hooks/aurora-sky.ts` | The GPU shader that animates the sky in the desktop app. `claude plugin validate .` prints its cost |
| `hooks/season.js` | Works out the cold months from the time zone and the month |
| `hooks/*.test.ts(x)` | Tests, run with `claude plugin test plugins/ascii-aurora-theme` |
| `README.md` | The plugin directory listing's text, with two pictures from `images/` |
| `LICENSE` | The licence: CC BY-NC-SA 4.0 |
| `.claude-plugin/types/` | API types Claude Code writes for editors and `tsc`. Generated, not committed |

**Around it** (the repository's root):

| File | What it holds |
| --- | --- |
| `.claude-plugin/marketplace.json` | Makes this repository a marketplace that lists the plugin, so it installs with one line |
| `scripts/build-theme.mjs` | Rebuilds the plugin's `hooks/theme-colors.js` after a colour changes in `palette.js` |
| `scripts/make-colors.js` | Turns a few colours into a full palette, for `build-theme.mjs`. It's copied from Claude Code's plugin-authoring skill, with `make-colors.d.ts`: don't edit them, and copy them again when Claude Code updates. They aren't covered by this repository's licence |
| `scripts/check-design.mjs` | Checks that every colour in `DESIGN.md` is the code's own |
| `scripts/preview-scene.mjs` | Writes `preview/scene.svg`, for tuning the sky in a browser |
| `scripts/make-icon.mjs` | Draws the icon (the three curtains as pixel rays inside the message frame) and renders it as the plugin's 1024 px PNG icon with headless Chrome |
| `DESIGN.md` | The look, as design tokens and guidance, in [Google's DESIGN.md format](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md) |
| `ARCHITECTURE.md` | How it's built, and the approaches tried and dropped |
| `AGENTS.md` | Commands and rules for anyone changing it, people and coding agents alike. Claude Code reads it as the project's instructions, so there's no `CLAUDE.md` |
| `docs/images/` | The gallery above |
| `LICENSE` | The licence, the same as the plugin's |

## Working on it

From the root of a clone:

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
node scripts/preview-scene.mjs
```

To run it from a clone in a terminal session:

```bash
claude --plugin-dir plugins/ascii-aurora-theme
```

Or install it from the clone, so Claude Code reads it straight from there and
`/reload-plugins` picks up your edits:

```bash
claude plugin marketplace add .
```

```bash
claude plugin install ascii-aurora-theme@claude-theme-ascii-aurora
```

Before changing anything, read [AGENTS.md](AGENTS.md): the commands to run
and the rules that aren't obvious from the code, such as keeping each
curtain in its hues and the ground muted. [ARCHITECTURE.md](ARCHITECTURE.md)
explains how the sky works, and [DESIGN.md](DESIGN.md) holds the look.

- **Experiments.** Earlier shader approaches are kept as tags:
  `experiment/shader-warping` (a wavy ripple that bent the characters) and
  `experiment/shader-rolling` (a lean that rippled like a rolling shutter).

  <details>
  <summary>Trying an experiment</summary>

  To try one in the desktop app, install the plugin from your clone (above),
  then check the tag out there:

  ```bash
  git switch --detach experiment/shader-warping
  ```

  The tags are older than the rename, so the plugin in them is still called
  `ascii-aurora`, and `ascii-aurora-theme` won't load while one is checked
  out. Install it under the old name, then run `/reload-plugins`:

  ```bash
  claude plugin install ascii-aurora@claude-theme-ascii-aurora
  ```

  To go back, switch to main, remove the old name, and run `/reload-plugins`
  again:

  ```bash
  git switch main
  ```

  ```bash
  claude plugin uninstall ascii-aurora@claude-theme-ascii-aurora
  ```

  </details>

## Contributing

Issues and pull requests are welcome. Only the repository's owner can push to
it, so changes come in as pull requests from a fork, and each one is reviewed
before it's merged.

1. Fork the repository and make a branch for your change.
2. Try the change in the desktop app from your fork's folder, as
   [Working on it](#working-on-it) describes, in both light and dark mode.
3. Run the checks in [AGENTS.md](AGENTS.md#commands): validate, the tests,
   the DESIGN.md check and the type-check. All should pass.
4. Open a pull request that says what you changed and why. If it changes how
   the theme looks, add a screenshot.

By opening a pull request, you agree that your contribution is licensed under
the same licence as the rest of the project.

## Licence

ASCII Aurora Theme © 2026 Kevin Vanderbeken is licensed under
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). You're
free to share and adapt it for non-commercial purposes, as long as you give
credit and share your changes under the same licence. The full text is in
[LICENSE](LICENSE).

`scripts/make-colors.js` and `scripts/make-colors.d.ts` are copied from Claude
Code's plugin-authoring skill, by Anthropic, and aren't covered by this
licence.
