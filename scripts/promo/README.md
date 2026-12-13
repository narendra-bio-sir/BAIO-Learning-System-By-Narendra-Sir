# BAIO screen-demo promos

Short vertical (1080×1920) ads that film the real BAIO pages, in the style of a "notes analysis" reel. The camera zooms and pans across the page, rotated stickers pop up, red circles draw around key numbers, and karaoke captions run at the bottom under a Hindi/Hinglish voice-over.

| File | What it is |
|---|---|
| `stage.html` | The engine. It loads the pages listed in `<id>.js` into same-origin iframes at 390 px width (light theme) and draws one frame with `frame(t)`. |
| `pyq-analysis.js` | The PYQ Analysis promo: 17 beats. Each beat has `say` (the voice line), `cap` (Roman caption), `shot` (camera) and `fx` (effects). |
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
