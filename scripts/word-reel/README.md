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
- **Voice:** the lines are in `data/<id>.vo.js`: Hindi in Devanagari, with the science terms in English. Spell out abbreviations, e.g. "N C E R T". Run `python3 scripts/word-reel/voice.py <id> hm_omega 1.08` to make one clip per line with Kokoro, a free open-source voice model that runs offline. It writes `voice/<id>/*.wav` and `manifest.json`, which are not in git. The model files go in `~/.cache/kokoro`; see the header of voice.py. Each row, question and answer then appears as its line is spoken. Without a manifest, the reel has only music and sound effects.
- **Music:** the reel uses `scripts/explainer/music/default.mp3`. That file is not in git; it is kept in BAIO-Media `explainer-music/`.
