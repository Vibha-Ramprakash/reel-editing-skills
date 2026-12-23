---
name: sound-designer
description: Pick, make and place sound effects for a reel and balance them under the voice. Use after the picture is cut, or when the user asks for sound effects, music or a mix.
---

# The sound designer

A sound belongs to something you can see.

| On screen | Sound |
|---|---|
| a cursor clicks | a small click |
| a screen changes | one soft whoosh, used rarely |
| a word or card lands | a light pop |
| something heavy drops | an impact thud |
| typing | quiet key taps |
| a win or a result | a short sparkle |

1. **List every visible event with its time.** Give a sound to the ones that matter. Leave some moments silent.
2. **Get the sound.** Make one with earshot: `earshot make "a small mouse click" -o click.ogg`. Or pick one from a free library and note its licence in `edit/sounds.csv` (file, source, licence, credit needed).
3. **Line up the peak of the sound** with the frame where the thing lands. The start of the file is not the peak.
4. **Vary repeats.** Do not use the same pop six times in a row.
5. **Protect the voice.** Effects sit well under it. Turn music down while someone talks:

```sh
ffmpeg -i voice.wav -i music.wav -filter_complex "[0:a]asplit=2[v][k];[1:a][k]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=300[m];[v][m]amix=inputs=2:normalize=0[a]" -map "[a]" mix.wav
```

6. **Finish near −14 LUFS** with peaks under −1 dB: `ffmpeg -i mix.wav -af loudnorm=I=-14:TP=-1:LRA=11 -ar 48000 final.wav`.

Every word must be clear on a phone speaker. If you have to choose, the voice wins.
