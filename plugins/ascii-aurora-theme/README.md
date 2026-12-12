# ASCII Aurora Theme

A theme for the Claude desktop app. An aurora borealis made entirely of ASCII
characters sways behind the conversation, over ASCII mountains and a pine
forest: under a starry night sky in dark mode, and a daytime aurora sky in
light mode. Text, code and messages take the aurora's colours. Snow falls in
the cold months, the pines are hung with lights at Christmas, and an optional
ambient sound brings wind, high bells and low notes.

![ASCII Aurora in dark mode](images/dark.webp)

![ASCII Aurora in light mode](images/light.webp)

Themes draw in the desktop and mobile apps only. The terminal and editors
ignore them.

## The sky

- **Three aurora curtains** of ray characters, each in its own colour family:
  green and teal low, cyan and blue above, violet and magenta highest.
- **They move on the GPU.** The sky is drawn once as a still picture, and a
  small shader slides each curtain on its own clock (34, 43 and 57 seconds
  each way), gliding by fractions of a pixel so the characters stay sharp.
- **Light on the move.** Each curtain breathes and shimmers, and a band of
  light travels along them every 30 seconds.
- **Stars** stay put while the curtains move, each twinkling on its own clock.
- **Mountains and forest:** two ASCII ranges, with snow-lit peaks and a pine
  forest along the near one.
- **Still where it should be.** With reduced motion turned on, or on the
  mobile app, the still sky shows on its own.
- **Still when you'd rather.** The moving sky keeps your computer's graphics
  chip busy. To spare it, run `/ascii-aurora-sky still`, or right-click and
  choose **Sky: keep it still**. The still sky then shows on its own, in this
  session and later ones. See "What the moving
  sky costs", below.

## Light and dark mode

The theme follows your own light or dark setting.

- **Dark mode** is a polar night: near-black navy surfaces, icy mint text, a
  starry sky and dark green pines.
- **Light mode** is a daytime aurora sky: pale periwinkle surfaces and deep
  indigo text, with the aurora laid on as added light, pale and bright.

## The conversation

- **Your messages** sit in an ASCII box, with teal lines and violet corners.
- **Claude's replies** sit on a plain panel with only the corners marked.
- **Headings** are aurora teal, and **tool calls** sit in teal-edged rows.
- **Message text is monospace.**
- **Code** uses the aurora's colours: teal keywords, green strings, violet
  literals, magenta names and gold variables.
- **Frosted panels** keep the words easy to read over the moving sky.

## Snow and Christmas

- In the cold months where you are, each session has a 30% chance of light
  pixel snow falling over the whole scene, in three depths. While it snows,
  the top third of every pine is white with snow.
- On 24 and 25 December, by your computer's own calendar, every pine is hung
  with coloured lights and a gold star, each bulb glowing on its own clock.

## Sound

Off until you press the speaker in the session's title bar.

- **Ambience:** wind over the snow, a high bell now and then like the sky
  crackling, and a low note answering it.
- **Cues:** soft chimes when you send a message, when Claude finishes, when it
  asks you something, and when you click the sky.
- **Wind** is steady, or gusty: windy and calm spells of random length,
  swelling and ebbing slowly. The choice is remembered across sessions.

## Commands

| Command | What it does |
| --- | --- |
| `/ascii-aurora-snow` | Lets it snow, or stops it, for the rest of the session, whatever the season. Add `on` or `off` to set it, or leave it off to switch. |
| `/ascii-aurora-christmas` | Hangs the Christmas lights, or takes them down, for the rest of the session, whatever the date. Add `on` or `off`, or leave it off to switch. |
| `/ascii-aurora-wind` | Switches the wind between steady and gusty. Add `steady` or `gusty` to pick one. |
| `/ascii-aurora-sky` | Keeps the sky still, or lets it move again, in this session and later ones. Add `still` or `moving`, or leave it off to switch. |
| `/ascii-aurora-restore` | Brings the sky back if the app has stopped drawing it. See "If the sky goes missing", below. |

You can also right-click an empty part of the conversation and choose
**Wind: make it gusty / steady**, or **Sky: keep it still / let it move**.

## What the moving sky costs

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

## If the sky goes missing

If you see the theme's colours but no sky, the Claude app has probably
stopped drawing it.

- **Why:** when the app's graphics process crashes, the app stops drawing
  the sky that was showing, as a precaution.
- **What you'll notice:** nothing but the missing sky. The app doesn't say
  so, it can remember this after a restart, and reloading the plugin doesn't
  undo it.
- **How often:** it has happened only once so far, and it's reported to
  Anthropic.
- **The fix:** run `/ascii-aurora-restore`. The theme redraws the sky under a
  spare name for the rest of the session. Seeing a different sky makes the
  app forget that it stopped drawing the first one. From your next session,
  the sky draws under its usual name again.

## Problems and suggestions

If something doesn't look or work as you'd expect, or you have an idea for
the theme, please open an issue on the theme's GitHub page.

## Privacy

The theme runs entirely on your computer. It sends nothing anywhere and
fetches nothing.

- **Time zone and date:** it reads your computer's time zone and the date for
  the seasonal effects. The time zone and month decide whether snow can fall,
  and the date decides when the Christmas lights go up. Neither leaves your
  computer.
- **Your settings:** it remembers two things, steady or gusty wind and a
  moving or still sky, in Claude Code's own storage for the plugin, on your
  computer.
- **Sound** is made by the Claude app from the notes the theme describes, with
  no audio files and no downloads.
- **The sky** is drawn from the theme's own files, by the app.

## What the theme hooks into

The theme is a Claude Code mod: code that Claude Code runs at a few points.
It hooks only these, and changes nothing else:

- **Session start:** sets the theme (colours, message styles, sound and the
  sky), rolls for snow, and starts the 10-minute Christmas check.
- **Its own five commands:** it answers `/ascii-aurora-snow`,
  `/ascii-aurora-christmas`, `/ascii-aurora-wind`, `/ascii-aurora-sky` and
  `/ascii-aurora-restore`, and no other command.
- **The right-click menu** on the conversation: it adds the wind and sky
  rows.
- **The backdrop:** it draws the sky behind the conversation.

## Licence

ASCII Aurora Theme © 2026 Kevin Vanderbeken is licensed under CC BY-NC-SA
4.0: you're free to share and adapt it for non-commercial purposes, as long
as you give credit and share your changes under the same licence. The full
text is in the LICENSE file. The source, a gallery of every look, and notes
for contributors are in the claude-theme-ascii-aurora repository on GitHub.
