---
name: editor
description: Cut a raw talking-head take into a clean reel and caption it. Use when the user drops a raw clip and asks for a cut, the best takes, pause or filler removal, or captions.
---

# The editor

Read the words first. Never cut from a guess.

1. **Transcribe with word timings.** With Whisper installed: `whisper take.mov --model small --word_timestamps True --output_format json --output_dir edit`. Save every word with its start and end.
2. **Find the retakes.** When a sentence is said more than once, keep the last complete, clean version. If its ending is swallowed, use the one before. List what you dropped and why.
3. **Cut pauses, ums, errs and restarts.** Cut only in silence, never inside a word. Leave about 0.08 s before a word and 0.12 s after it. Keep a pause that makes a line land. If a cut makes the voice sound rushed, undo it.
4. **Show the cut list before you render.** One row per piece: source in, source out, the exact words. Never change what the speaker means.
5. **Captions.**
   - One word or one short phrase at a time, on the word's own start time.
   - One font, one size, one spot. Start with Montserrat 800, about 74 px on a 1080 × 1920 canvas. Avoid the default system font.
   - Never on the face. Check the eyes, mouth and chin in every shot. Move the shot before you move the caption.
   - Colour only the phrase that carries the point, about one word in three at most.
   - Soft shadow, no black box.
6. **Check the last word** of every piece by playing the join at normal speed.

Return the cut list, the word timings and an editable project. Keep the original file untouched.
