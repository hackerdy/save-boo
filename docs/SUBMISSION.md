# Devpost submission text

## Title

Save Boo

## Tagline

Baby ghost Boo stopped moving. Prove you are human to bring him back.

## Category

Costume Contest

## Inspiration

"Prove you are human" checkboxes are everywhere, and they are a little absurd. We asked what that would look like in a haunted graveyard where the one judging you is a grumpy ghost grandfather, and the thing at stake is a sleeping baby ghost.

## What it does

Save Boo is a short 3D Halloween browser game. Grandghost Mortimer will only revive baby ghost Boo if you pass six trials:

- a runaway "I am not a ghost" checkbox
- selecting all the humans in an emoji grid
- cursed wobbly text
- holding a button to breathe
- tapping a heartbeat rhythm
- confessing something embarrassing

Trial order and variants change each run. Mortimer and Boo speak with voice overs and subtitles, the camera reacts to mistakes, and a finale twist ends with a shareable Humanity Rating card. Optional AI Mortimer improvises fresh lines. It is off until the player turns it on, and it falls back to scripted lines on any failure.

## How we built it

Vite, React, TypeScript and Three.js, bundled into one `dist/index.html` (under a 1.5 MB CI budget) and hosted on GitHub Pages. Voices use the browser's SpeechSynthesis, and sound effects are synthesized with WebAudio, so there are no audio files. There is no backend and no secrets. AI Mortimer calls an OpenAI-compatible endpoint (keyless Pollinations by default, or the player's own) with a 4 second timeout and sanitized output. GitHub Actions runs typecheck, unit tests, build, the size budget and six headless Playwright playthroughs, then deploys.

It started as plain HTML/CSS/JS with the six challenges, then got WebAudio sound, then a full rebuild in Vite + React + Three.js.

## How Kiro helped

We built the whole project in one Kiro Web chat session. An orchestrator agent planned each feature with acceptance criteria and routed the work to planner and coder sub-agents. Sub-agents also did semantic review of changes, wrote and ran headless Playwright playthroughs, and diagnosed CI failures (a flaky breathe test, a blank page on large or software-rendered desktops). Work landed as pull requests #1 to #7. The spec, steering and hook files are in the `.kiro` folder.

## Challenges

- A desktop blank page: very large displays and software WebGL froze the page. Fixes were a drawing buffer pixel cap, software renderer detection, a 2D fallback on context loss, and validated localStorage settings.
- Making AI optional and safe: opt-in, timeout, output sanitizing, repeat rejection, call limits, and a scripted fallback.
- Testing a game with voice and 3D in headless Chromium, which has no audio and only software WebGL.
- A flaky hold-to-breathe test in CI.

## Accomplishments

- Fully playable by keyboard, with reduced motion, large captions, haptics and low power mode.
- Works with no WebGL, no speech, no network and from `file://`.
- Six automated playthrough modes in CI plus unit tests.
- A single-file build of about 629 KB.

## What we learned

- Fallbacks need their own tests, not just the happy path.
- Test on big screens and software rendering, not only a laptop GPU.
- Small, separately verified features make agent-built code easier to trust.

## What's next

- More trials and ghost characters.
- Listening tests of voices on real devices (headless tests could not play audio).
- Exercising a real AI model in tests.

## Built with

TypeScript, React, Vite, Three.js, WebGL, Web Speech API, WebAudio, vitest, Playwright, GitHub Actions, GitHub Pages, Pollinations (optional), Kiro

## Links

- Live demo: https://hackerdy.github.io/save-boo/
- Source: https://github.com/hackerdy/save-boo
- License: MIT

---

# Demo video script (target 2:45, limit 3:00)

| Time | Shot | Voice over |
| --- | --- | --- |
| 0:00 to 0:12 | Intro screen on the live URL, slow look at the graveyard | "Baby ghost Boo has stopped moving. The only way to save him is to prove you are human." |
| 0:12 to 0:25 | Press Begin, Mortimer greeting with subtitles | "Meet Grandghost Mortimer. Every line is voiced and subtitled." |
| 0:25 to 0:55 | Runaway checkbox, then select the humans grid, a wrong answer and the angry reaction | "Six trials, in a different order every run. Wrong answers get a reaction and a camera shake." |
| 0:55 to 1:20 | Cursed text, hold to breathe, heartbeat tap | "Breathe, tap a heartbeat, type through cursed text." |
| 1:20 to 1:40 | Confession trial, then the finale twist and Boo waking | "Confess something embarrassing, and the finale twist brings Boo back." |
| 1:40 to 1:55 | Humanity Rating card and share button | "Get your Humanity Rating and share it." |
| 1:55 to 2:15 | Settings: AI Mortimer toggle, reduced motion, large captions; quick keyboard-only clip | "AI Mortimer is opt-in and falls back to scripted lines. The game is playable by keyboard, with reduced motion and large captions." |
| 2:15 to 2:40 | Show the `.kiro` folder, a pull request list and the CI run | "We built it in one Kiro chat session. An orchestrator planned features and routed them to sub-agents, which implemented, reviewed and tested them. Specs and steering are in the .kiro folder, and CI runs Playwright playthroughs." |
| 2:40 to 2:50 | Live URL and repo on screen | "Play it now at hackerdy.github.io/save-boo. Open source under MIT." |
