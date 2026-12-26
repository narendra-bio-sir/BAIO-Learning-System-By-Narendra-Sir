# BAIO screen-demo promos

Short vertical (1080×1920) ads that film the real BAIO pages, in the style of a "notes analysis" reel. The camera zooms and pans across the page, rotated stickers pop up, red circles draw around key numbers, and karaoke captions run at the bottom under a Hindi/Hinglish voice-over.

| File | What it is |
|---|---|
| `stage.html` | The engine. It loads the pages listed in `<id>.js` into same-origin iframes at 390 px width (light theme) and draws one frame with `frame(t)`. |
| `pyq-analysis.js` | The PYQ Analysis promo: 17 beats. Each beat has `say` (the voice line), `cap` (Roman caption), `shot` (camera) and `fx` (effects). |
| `app-stage.html` | The app-demo engine. It loads one page (`page`) in a 390×764 phone, or more with `act` `goto`, and uses it: taps, holds, scrolls and types (`act`), with a zoom camera (`cam`), tap rings, stickers and captions. The page's CSS transitions and animations are stepped by video time, so frames come out the same on every render. Frames must be drawn in order. Used when the script sets `stage: 'app'`. `render.js` picks `<stage>-stage.html` from the script's `stage` key, or `stage.html` when there is none. |
| `my-favourites.js` | The My Favourites promo (app demo, 13 beats). It shows the ⭐ star, the side menu, starring tools in the edit sheet, the count badge, one-tap open, press-and-hold → Add to My Favourites, the end card and the Follow card. The last clip reuses the PYQ promo's Follow line. |
| `widgets.js` | The BAIO Widgets promo (app demo, 16 beats, about 82 s). It films widgets.html: Next exam and the class switch, Biology class, Countdown, ticking the study plan, the streak, starting the Focus timer, solving Who am I?, the Guru Mantra in Kannada, the Exam calendar and New in BAIO, then pins three widgets with + Add to Home and opens Home to show them under My Widgets. |
| `data-stage.html` | The data-reel engine: an animated infographic with no page inside. Each beat has a `scene` (`text`, `dots`, `bars`, `chs`, `cards`) drawn fresh from `frame(t)`, so frames can be drawn in any order. Used when the script sets `stage: 'data'`. |
| `class11-vs-class12.js` | The "Class 11 or Class 12?" data reel (14 beats): NEET 2022–26 split (231 vs 223), year-wise bars, KCET split (83 vs 193) with Class 11 rising in 2025–26, top chapters per class, takeaways, the end card and the Follow card. Numbers come from `pyq/pyq-analysis*.js`. |
| `board-pyq-analysis.js` | The II PUC Board PYQs Analysis promo (17 beats): KSEAB March 2024–26 papers, 135 questions, free PDFs, ₹50 solutions, the 2026 paper matching the blueprint (13/13), Ch 4 + Ch 5 at 13 marks each, genetics 26 of 105, the 10 topics in all 3 papers, diagrams 5 → 6 → 8, plant breeding out, a question with its NCERT figure, the end card and the Follow card. Uses `prep` to press the "All 3 years" filter and open an answer. The last clip reuses the PYQ promo's Follow line. |
| `board-diagrams.js` | The "13 diagrams asked in the II PUC board" reel (11 beats, data stage): a swipe carousel of the NCERT figures asked in the KSEAB March 2024–26 papers, each card with its year · marks chips and the labels to practise (they light up one by one), a "comment the number" slide, the end card and the Follow card. Years and marks come from `board-pyq/board-pyq-pu2.js`. |
| `build-stage.html` | The "build it" engine: ONE diagram that grows step by step under a question title (the camera eases between each beat's `cam` {x, y, s}), labels with leader lines that track the camera (`labels`: world points `at`/`to`, or screen points `atS`/`toS`), word-by-word captions in a white pill, a summary card (`sum`) and the closing Follow card (`follow`, as in `data-stage.html`). The script draws the diagram itself with `draw(T)`, which returns SVG for the moving world layer and for a fixed screen layer. Frames can be drawn in any order. Used when the script sets `stage: 'build'`. |
| `nucleosome.js` | "What is a nucleosome made of?" (II PUC Ch 5, 10 beats, about 70 s): DNA 2.2 m vs a tiny nucleus, one histone (+ve, lysine and arginine), the octamer (H2A, H2B, H3, H4, two of each), DNA wrapping around it, the nucleosome (about 200 bp), linker DNA and H1, beads-on-string, chromatin fibre to chromosome, the summary card and the Follow card (the last clip reuses the PYQ promo's Follow line). Facts follow NCERT XII Ch 5. |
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

## Header tag

`tag` sets the grey tab in the header (default "NEET + KCET"), e.g. `tag: 'KSEAB · 2024–26'`.

## Page prep

`prep: {key: ['open:<selector>', 'click:<selector>']}` runs on a page once it loads, before filming: `open` opens matching `<details>` (and loads their images at once), `click` presses matching buttons, e.g. a filter.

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
  - `goto`: opens another BAIO page (`page`) in the same phone. localStorage carries over, and the new page is tidied like the first (`remove`, no clocks) after `ms` (default 2200).
- `cam`: `{z, x, y, mv}` zooms on a point in phone CSS px. `z: 1` returns to the full screen.
- `fx`: as above (`stk`, `big`, `circ`, `box`). `at` finds an element live, and `e` (a fraction) ends the effect early.
- `capY`: caption position for the beat (default 1560), e.g. 290 when a bottom sheet is open.
- `sec`: a new section, which plays the whoosh.
- Script keys: `page`, `storage` (localStorage set before loading), `remove` (selectors to delete), `cover` (seconds; the cover is captured during the render).

## Diagram carousel scenes (`data-stage.html`)

- `preload`: image paths (from the repo root) loaded before filming starts.
- `swipe: 1` on a beat slides it in from the right while the previous slide leaves to the left.
- `cover: {lines:[{t, cls, y, d}], thumbs:[paths], t0, step, swipe, swipeT}`: title lines and numbered thumbnails.
- `dia: {i, n, eb, sec, title, cards:[...]}`: a light sheet with one or two diagram cards and page dots (`i` of `n`).
  - Each card: `no`, `nm`, `ys` ([[year, marks]]), `img` + `ar` (width / height), or `imgs` + `ars` with `stack: 1`, and `lbs` (labels).
  - Layout: `cuts` splits one tall image into side-by-side slices (e.g. `[0, .5, 1]`); `lay: 'side'` puts the labels beside the figure, otherwise they go below; `fw` caps the figure width.
- `vote: {eb, title, items, by, bd, bt, bs}`: numbered list plus a banner.

## Data-reel beat fields (`data-stage.html`)

- `scene` with its own object:
  - `text`: `lines: [{t, cls, y, f|d}]`. Each line fades in at `f` (fraction of the voice line) or `d` (seconds).
  - `dots`: `{eb, total, a, per, sub}`. `total` questions, `a` of them Class 11; one dot = `per` questions. `split` (fraction) is when the cloud splits into the Class 11 (pink, left) and Class 12 (violet, right) clusters; `from: 'cloud'` starts already shown.
  - `bars`: `{eb, title, rows: [[year, c11, c12]], f0, step, hi: {y: [...], f}, note}`. Rows grow one by one from `f0`; `hi` rings the listed years.
  - `chs`: `{c: 11|12, eb, rows: [[name, sub, count, f]]}`. Ranked chapter rows, each appearing at `f`.
  - `cards`: takeaway cards.
- `cap` (karaoke caption), `sec` (whoosh), `cont: 1` (no fade-in; continues the last scene), `end` (end card), `follow` (Follow card).
- Script keys: `stage: 'data'`, `out`, `tag` (top-right label), `cover` (seconds).
