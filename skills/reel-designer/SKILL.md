---
name: reel-designer
description: Plan and style a talking-head reel from supplied footage. Use for selecting takes, arranging proof around gestures and designing readable captions at phone size.
---

# Design the reel

1. Inspect the takes and reference. If video is unavailable, request timecoded frames and a transcript. Keep a source table. Prefer complete natural sentences. Change takes at a gesture, a cutaway or a clear breath. Never change the meaning.
2. Map the first five seconds at quarter-second intervals. Mark result, contrast and promise. Put a real result in frame zero. If there are several, start up to three large portrait clips already moving. Give a fourth clip a full turn in the same space.
3. For each source cue record the face and both hands in viewer coordinates. A finger at x=0.76, y=0.38 calls for a target near x=0.76 ending just above y=0.35. Follow the point even if the speaker crosses their body. Keep eyes, mouth and mic clear.
4. Work at 1080 × 1920. Start with 64 px bold text and two to five words per caption. Leave roughly 90 px at left, 150 px at right and 360 px at bottom. Check on a phone with the destination controls visible. Shift a phrase as a group when the hand enters it.
5. Show two versions of the same five seconds. For clean captions, set white Montserrat below the chin with a soft dark shadow. For layered captions, cut the lower line into the upper letters using the instructions below. Reserve this for a short phrase worth emphasizing. Keep screenshots straight, large and borderless.
6. Show proof as a readable crop of the source, including dates and units. Label a redrawn chart as a chart and cite the data. Keep follows, net growth and total followers distinct. Omit unverified numbers.
7. Deliver a table with source, in/out, selected words, crop, caption and insert. Check both versions at 360 px wide. Recommend one and say why.

## Make a layered caption

Open [layered.svg](layered.svg) on top of the clip. The background is transparent. Load Montserrat Black and Instrument Serif Italic in your renderer or use similar locally available fonts. Font changes affect where the letters meet.

- Set a short uppercase word in tightly spaced Montserrat at weight 900. Center a lighter italic phrase below it. Raise the ascenders into the bottom 15–20% of the uppercase letters.
- Use a luminance mask on the upper word. A black copy of the italic line with a 17 px black stroke on a white mask removes about 8 px of extra space around its shape at the example scale. Paint the visible italic text in white with no stroke. The moving footage should show through the gap.
- Bring the second phrase up as it is spoken. Move the shared lower text inside the SVG definitions so the visible letters and their cutout travel together. Fade both copies in together. Apply a single soft shadow to the finished group.
- Position both lines between the chin and the app controls. Check the first, middle and final frames at phone width. If the top word becomes hard to read, reduce the overlap. For different words, resize the lines to fit before moving the whole caption.
