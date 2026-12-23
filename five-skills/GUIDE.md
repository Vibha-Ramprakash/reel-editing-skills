# Set it up

A skill is a text file Claude reads before it starts working. You need Claude Code (the Code tab in the Claude desktop app works too).

1. **Make one folder for your reel.** Put your clip in `raw/`. Keep the original safe somewhere else.
2. **Add the five skills.** [Download the kit](https://github.com/Vibha-Ramprakash/reel-editing-skills/archive/refs/heads/main.zip), open a terminal in it and run:

```sh
mkdir -p .claude/skills raw edit styles
cp -R skills/editor skills/motion-designer skills/sound-designer skills/taste skills/checker .claude/skills/
```

   No terminal? Drop the kit folder into Claude Code and say: "Install these five skills in this project."
3. **Give it the tools.** Ask: "Check that ffmpeg, Whisper and a video renderer are installed. Tell me what is missing before you install anything."
4. **Teach it your taste.** Paste prompt 1 with two or three reels you love.
5. **Edit.** Paste prompt 2. Say yes to the storyboard before it renders.
6. **Correct it.** Your first edit will need notes. Paste prompt 3 each time, so your style file learns.

It drafts, you decide. Start with a 15 second clip.
