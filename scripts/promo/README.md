# BAIO screen-demo promos

Short vertical (1080×1920) ads that film the real BAIO pages, in the style of a "notes analysis" reel. The camera zooms and pans across the page, rotated stickers pop up, red circles draw around key numbers, and karaoke captions run at the bottom under a Hindi/Hinglish voice-over.

| File | What it is |
|---|---|
| `stage.html` | The engine. It loads the pages listed in `<id>.js` into same-origin iframes at 390 px width (light theme) and draws one frame with `frame(t)`. |
| `pyq-analysis.js` | The PYQ Analysis promo: 17 beats. Each beat has `say` (the voice line), `cap` (Roman caption), `shot` (camera) and `fx` (effects). |
| `app-stage.html` | The app-demo engine. It loads ONE page (`page`) in a 390×764 phone and uses it: taps, holds, scrolls and types (`act`), with a zoom camera (`cam`), tap rings, stickers and captions. The page's CSS transitions and animations are stepped by video time, so frames come out the same on every render. Frames must be drawn in order. Used when the script sets `stage: 'app'`. |
| `my-favourites.js` | The My Favourites promo (app demo, 13 beats). It shows the ⭐ star, the side menu, starring tools in the edit sheet, the count badge, one-tap open, press-and-hold → Add to My Favourites, the end card and the Follow card. The last clip reuses the PYQ promo's Follow line. |
| `render.js` | Renders the frames to MP4, mixes the soundtrack (`../explainer/mix.py`) and saves a cover JPG. |
| `icons/` | YouTube, Instagram, Telegram and WhatsApp logos for the Follow card. Built from the [simple-icons](https://simpleicons.org) paths (CC0) in brand colours. |
| `voice/<id>/bNN.mp3` | One ElevenLabs clip per beat. These are gitignored; a backup is in BAIO-Media at `promo-voice/<id>/`. |

## Render

```bash
python3 -m http.server 8785 --bind 127.0.0.1 &        # from the repo root
node scripts/promo/render.js pyq-analysis [outDir]    # default outDir: scripts/promo/out
```

With every clip present, each beat lasts its clip length plus 0.45 s. Without the clips, the render is a silent preview with estimated timing. To preview one beat, open `stage.html?c=pyq-analysis` and call `frame(t)` in the console.

## Voice

- Voice: ElevenLabs, Akash (`5dSM8gaeKtuUewMUJSYl`).
- Model: `eleven_v4`, one take per line.
- Prompt: `[tone] say`.
- Numbers and years are written out in words so they are read naturally, e.g. "twenty twenty-six", "नौ सौ इकतालीस".

## Beat fields

- `shot`
  - `{p, at | y, z, ay, cx, mv, then}`.
  - `at` finds an element by `text` and/or `sel`. It picks the deepest match; `n` chooses the nth match and `up` moves to a parent.
  - `z` is the zoom.
  - `ay` is where the element sits vertically, from 0 (top) to 1 (bottom).
  - `cx` is the page x (in 390-px CSS units) to centre on.
  - `then` lists further camera moves within the same beat.
- `fx`
  - `stk`: sticker. Takes colour `c`, plus `x`/`y` or `at` with `dx`/`dy`, rotation `r` and size `s`.
  - `big`: huge number with a sub-label.
  - `circ`: hand-drawn ellipse.
  - `box`: highlighter.
  - `tap`: tap marker.
  - Every effect starts at `d` seconds into its beat.
- `follow`: closing "Follow" card with a photo, name and channel rows. Each row appears at its own `d`, timed to when the channel is spoken.
- `cap`: `·` splits caption groups, and `*word*` makes a word yellow.

## App-demo beat fields (`app-stage.html`)

- Timing: `d` is seconds after the beat starts. `f` is a fraction of the beat's voice line (0 = start, 1 = end of speech).
- `act`
  - `click`: `{sel, text, n, in}`. A finger dot and ring are drawn unless `noring`. `wait` (ms) lets the page's own short timers fire inside the same frame.
  - `hold`: press and hold (pointer events, `ms`, default 750).
  - `scroll`: `y0`/`y1`, or `to` a selector. `el` scrolls an inner list. `dur` is the duration in seconds.
  - `type`: typed letter by letter into `sel`, with value `v` over `dur`.
  - `js`: runs code in the page.
- `cam`: `{z, x, y, mv}` zooms on a point in phone CSS px. `z: 1` returns to the full screen.
- `fx`: as above (`stk`, `big`, `circ`, `box`). `at` finds an element live, and `e` (a fraction) ends the effect early.
- `capY`: caption position for the beat (default 1560), e.g. 290 when a bottom sheet is open.
- `sec`: a new section, which plays the whoosh.
- Script keys: `page`, `storage` (localStorage set before loading), `remove` (selectors to delete), `cover` (seconds; the cover is captured during the render).
