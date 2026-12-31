# BAIO word reels

These are vertical memory-word reels (1080×1920, 30 fps, about 2.5 minutes). Each group in a chapter gets one word, and each letter of that word is one NCERT point. The reel runs in this order:

1. Hook
2. One scene per word (letter rows appear one by one, then a PYQ chip)
3. A 4-question oral drill
4. A screenshot cheat card
5. A BAIO outro with Sir's photo

| File | What it is |
|---|---|
| `data/<id>.js` | The reel: hook, groups (`word`, `rows` as [title, subtitle], `chip`), drill, outro |
| `stage.html` | Draws any frame: `stage.html?c=<id>&t=12.5` |
| `render.js` | Writes `<out>.mp4` and a cover image to `../BAIO-Media/word-reels` |

```
node scripts/word-reel/render.js pu1-ch4-animal-kingdom                 # full render
node scripts/word-reel/render.js pu1-ch4-animal-kingdom /tmp/x --frames 5,20,130   # still frames to check layout
```

## Rules

- The words and their letter points are our own. Never reuse another creator's mnemonics.
- Every row must match the NCERT text. Every PYQ chip must be a real question in `pyq/*.js`.
- **Voice (optional):** add one clip per section at `voice/<id>/s00.mp3`, `s01.mp3`, and so on. The sections run hook, each group, drill, cheat card, outro. A section then lasts at least as long as its clip. Without clips, the reel has only music, whooshes and pops.
- **Music:** the reel uses `scripts/explainer/music/default.mp3`. That file is not in git; it is kept in BAIO-Media `explainer-music/`.
