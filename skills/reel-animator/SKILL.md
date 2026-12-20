---
name: reel-animator
description: Animate a timed reel or tutorial in Remotion using word timestamps, a foreground matte and editable keyframes. Use for typing, behind-head cards, swipe comparisons and emphasis zooms.
---

# Animate the spoken example

Use the current project’s Remotion conventions and [official skills](https://github.com/remotion-dev/skills) when available. Keep edits seekable. For another renderer, use the same frame math.

1. Convert source cues to output seconds after trimming. For each clip, output time equals its start on the timeline plus (source time minus source in) divided by speed. Multiply by fps and round once.
2. Import SpokenBeat from the adjacent TSX file into an existing composition. Use a Sequence for each beat. The example times are relative to that sequence. Supply one background video, a matching transparent foreground for behind-head shots, a card and word timestamps. Mute the foreground. With no matte, keep the card above the hair.
3. Put text on the stressed word. For typing, use the exact onset of each word and reveal letters over roughly 100 ms. Clear ordinary captions when they duplicate the typed line.
4. For a result swap, keep the same rectangular slot and move both versions horizontally by one slot width over 7–10 frames at 30 fps. Clip each slot. Keep a visible result on every frame. For a zoom, land on the stressed syllable and stop. Avoid continuous pumping.
5. Review the frame before, on and after each change. Verify the first and last frame, audio sync, motion at normal speed and scrubbing backwards. Return editable source and a review file when possible.

Example inside an existing Remotion composition

```tsx
<SpokenBeat background={camera} foreground={mutedCutout} card={example}
  enter={0.5} exit={2.2} point={2.6}
  words={[{at:0.2,text:'Watch'}, {at:0.65,text:'this'}]} />
```
