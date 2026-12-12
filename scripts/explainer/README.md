# BAIO chapter explainer videos

These are vertical videos (1080×1920, 30 fps, about 3 to 5 minutes) that walk through a chapter in 7 numbered sections. They use animated diagrams, captions with highlighted words, an exam trick, a trap question and a BAIO outro. The voice-over is Hinglish, recorded with ElevenLabs.

| File | What it is |
|---|---|
| `<id>.js` | The chapter script, e.g. `pu1-ch11.js`. Each beat is one voice line (`say`) and one caption (`cap`). |
| `stage.html` | Draws any frame: `stage.html?c=pu1-ch11&t=12.5` |
| `render.js` | Writes `<out>.mp4` and a cover image. |
| `mix.py` | Makes the soundtrack: music bed, whooshes and the voice clips. The music ducks under the voice. |
| `music/` | Background track: `<id>.mp3` for one chapter, or `default.mp3` for all. Not in git (MP3s are ignored); get it from BAIO-Media `explainer-music/`. Without it, a lo-fi bed is synthesised. |

## Script rules

- `say` is Devanagari Hindi, with the science terms kept in English. ElevenLabs reads this more naturally than Roman Hindi. Spell out symbols, e.g. "CO two", "P six eighty".
- `cap` is Roman Hinglish, as students read it. Wrap a word in `*…*` to give it the yellow highlight.
- A visual element appears on beat k of its section when it has `data-s="k"`. Add `data-d` to delay it by a number of seconds.

## Voice-over (ElevenLabs)

1. Make one clip per beat, in order across the whole video (beat 0 is the first intro line). Use the same voice for every clip. The Photosynthesis pilot uses the voice "Akash – Warm Hindi Storyteller" with the `eleven_v4` model. A delivery tag such as `[excited]`, `[curious]` or `[warmly]` at the start of a prompt sets the tone; put it in the prompt only, not in `say`.
2. Save the clips as `voice/<id>/b00.mp3`, `b01.mp3`, … (32 clips for `pu1-ch11`).
3. Render. Each beat lasts as long as its clip plus 0.55 s. If any clip is missing, the timing is estimated and the video has music only; this is the preview.

## Render

```
python3 -m http.server 8785 --bind 127.0.0.1      # from the repo root
node scripts/explainer/render.js pu1-ch11 /path/to/out
node scripts/explainer/render.js pu1-ch11 /path/to/out --remix   # only rebuild the soundtrack of an existing render
```

`--remix` keeps the frames and swaps in a new soundtrack in under a minute. Use it after changing the music or a voice clip of the same length.

Upload the MP4 and its cover to the `BAIO---Videos` repo under `reels/`. Then add a card to `reels.html` that links to the chapter page.
