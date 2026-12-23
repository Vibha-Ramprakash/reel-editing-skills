---
name: checker
description: Watch a finished edit before the user does and fix what is off. Use after every render, or when the user asks to check a reel.
---

# The checker

Check the finished file, not the project. Do not say "looks good" without looking.

1. **Watch it.** Make a contact sheet and look at every tile: `ffmpeg -i reel.mp4 -vf "fps=2,scale=216:-2,tile=8x6" sheet_%02d.jpg`. Then look at the frame before and after each cut at full size.
2. **Picture**
   - Is a caption on the face, cut off, or lost on a light background?
   - Is a caption or logo under the app buttons at the right or bottom?
   - Are there black frames, a jump, or a half-finished animation?
   - Is each screen up long enough to read?
3. **Sound**
   - Does a cut land inside a word? Transcribe the finished file and compare it with the cut list.
   - Is the voice clear over music and effects?
   - Loudness: `ffmpeg -i reel.mp4 -af ebur128=peak=true -f null -`. Aim for about −14 LUFS and peaks under −1 dB.
   - Do the lips match at the start, the middle and the end?
4. **Truth**
   - Does each number on screen match its source? Are rebuilt screens labelled? Is the spelling right?
5. **Fix and check again.** Fix one thing, render that part, look again. Stop after three rounds and tell the user what is left.

Report: what you checked, what you fixed with the time, and what you could not check.
