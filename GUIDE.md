# My video editing system

## 1. Build one working folder

Unzip the kit. Create a folder for this reel. Keep your originals in `raw/`, your inspiration in `reference/`, and new files in `edit/`. Include proof of any results you mention with the dates visible. Use filenames such as `take-1.mov`, `take-2.mov` and `example.mp4`. Use media you have permission to use.

For Claude Code, open a terminal in the unzipped kit on Mac or Linux. Run these commands to make this folder your first editing project. Start with a fresh folder so no installed skill is overwritten.

```sh
mkdir -p .claude/skills raw reference edit
cp -R skills/reel-designer skills/reel-animator skills/hop-effects .claude/skills/
```

Open the project in Claude Code. To use the instructions manually, open each linked skill from the README and paste it into your editing conversation. The three instructions also work separately. For a walkthrough, see [my editor setup](https://vibha-ramprakash.github.io/claude-video-editor-setup/).

## 2. Study the reference

Ask the editor to inspect the first five seconds every quarter second and the rest at every change of layout. If the editor cannot see video, use a frame reader or export frames first. With FFmpeg installed, this makes a contact sheet of the opening.

```sh
ffmpeg -i reference/example.mp4 -vf "fps=4,scale=240:-2,tile=5x4" -frames:v 1 edit/opening.jpg
```

Write down when the viewer sees the result, when the presenter points, how long each example stays readable and when the next idea arrives. Borrow the timing. Replace the examples with your own work.

## 3. Cut the voice first

Paste [the starter prompt](PROMPT.md). Keep a word-timed transcript and a table with source file, in, out, spoken phrase and picture. Cut resets, repetitions and long pauses. Play the joins at normal speed. Leave the ends of words intact. Verify every number and the offer at the end.

## 4. Build a five-second test

Ask reel-designer for two caption treatments. Pick the one you can read at phone size. Ask reel-animator to time one move to a stressed word. If you use Remotion, follow the [official setup](https://www.remotion.dev/docs/ai/skills) in your render project and import the example component from this kit. The component needs React and Remotion. It is one layer, not an entire renderer.

Open [Hop effects](https://hopstudio.app/effects/), select an effect and copy the free prompt into the same conversation. Try the Hop effects skill on that five-second segment. The free prompt describes a starter version. The full Hop effect can look different.

## 5. Finish and compare

Watch once muted. Can you tell what changed? Watch once with sound. Do the visuals land on the words? Check the face, fingers, screenshot labels and Instagram controls at phone size. Keep one master, then duplicate only the opening for two trials. Keep the body and offer identical. Compare early retention and saves per reach after the same amount of time.

[Join the Hop waitlist](https://hopstudio.app/?utm_source=guide&utm_campaign=edit#join) if you want to try this workflow in one editor.
