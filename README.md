# Save Boo

**Baby ghost Boo has stopped moving. Prove you are human to bring him back.** A 3D Halloween mini game with voice overs, six absurd "prove you are human" trials, and a Grandghost Mortimer who can improvise with a live AI model so every retry plays differently.

**[Play the live demo](https://hackerdy.github.io/save-boo/)** (no install, works on desktop and phone)

**Category:** Costume Contest. **Hackathon:** Kiroween 2026. **License:** MIT.

## How to play

1. Open the demo and press **Begin** (Enter on keyboard). Optionally turn on **AI Mortimer** on the intro screen.
2. Listen to Grandghost Mortimer, then pass six trials: the runaway "I am not a ghost" checkbox, select the humans, cursed wobbly text, hold to breathe, tap a heartbeat rhythm, and confess something embarrassing.
3. Survive the finale twist and get your Humanity Rating card to share.

| Intro | A trial | Mortimer is unimpressed |
| --- | --- | --- |
| ![Intro](docs/screenshots/intro.png) | ![Trial](docs/screenshots/challenge.png) | ![Fail reaction](docs/screenshots/fail-reaction.png) |

| Finale | Results card | Mobile |
| --- | --- | --- |
| ![Finale](docs/screenshots/finale.png) | ![Results](docs/screenshots/results-card.png) | ![Mobile](docs/screenshots/mobile.png) |

## Features

- 3D night graveyard (Three.js): procedural ghosts, fireflies, fog, moonlight, a camera that reacts to mistakes and a finale light burst
- Voice overs with subtitles: Mortimer speaks low and slow, Boo high and fast (Web Speech API, synthesized WebAudio effects, no audio files)
- Six trials with a different order and variants on every run (runaway checkbox, "select the humans" style grids, cursed text, breathing, heartbeat, a confession)
- Live **AI Mortimer** with scripted fallback (below)
- Humanity Rating results card with a share button
- Settings: mute, AI toggle, reduced motion, low power mode, bring your own endpoint
- Gentle difficulty: after repeated mistakes Mortimer softens and offers a mercy button
- Works offline and from `file://`; without WebGL it falls back to an emoji stage

## Accessibility

- Fully playable by keyboard, covered by an automated keyboard-only playthrough
- Honors `prefers-reduced-motion` (no screen shake, no runaway checkbox) plus a manual toggle
- Subtitles always shown with speaker names, even when muted
- Focus is managed between trials and touch targets are sized for mobile

## Controls

| Action | Pointer | Keyboard |
| --- | --- | --- |
| Begin, next trial | Click | Enter |
| Skip a line | Skip button | Space or Escape |
| Breathing trial | Hold the button | Hold Space |
| Mute, settings | Header buttons | Tab then Enter |

## AI Mortimer

Mortimer can improvise fresh lines: greetings, trial intros, taunts, praise, idle hints, a reaction to your typed confession, the finale twist and the final verdict.

- **How it works:** `src/game/ai.ts` calls an OpenAI-compatible chat completions API straight from the browser. The default is the keyless free [Pollinations](https://text.pollinations.ai/openai) endpoint, so there is no backend and no secret in this repo. Lines are prefetched while the current one plays, so there is no added latency.
- **Always falls back:** every call has a 4 second timeout, output is sanitized (no markdown, emoji or quotes, under 160 characters, unsafe or off-persona text rejected, repeats rejected). On any error, timeout, 429 or bad response the scripted pools in `src/game/lines.ts` are used silently. After 3 failures in a row the AI is skipped for the rest of the run. At most one request is in flight and a run makes at most 40 calls.
- **Privacy:** only game context is sent (trial name, mistake count, elapsed time, recent AI lines). Your typed confession is sent only for Mortimer's reaction to it, the trial says so under the text box, and it has its own opt-out. AI Mortimer is **opt-in and off by default**: nothing is sent until you press **AI Mortimer: on** on the intro screen (or switch it on in Settings, the gear icon). While it is off the game makes zero AI requests.
- **Bring your own model:** Settings > "Use my own AI endpoint" accepts any OpenAI-compatible base URL (https, or http on localhost), model and API key, stored only in your browser's localStorage and sent only to the endpoint you entered.
- **CORS:** Pollinations answers with `access-control-allow-origin: *`, so it works from GitHub Pages and `file://`. If it ever stops, the game stays on scripted lines.

## How Kiro was used

The whole project was built in a single Kiro Web chat session, from the first HTML prototype to the final fixes. An orchestrator agent took each request, wrote a plan split into features with acceptance criteria (spec-style planning), and routed each feature to planner and coder sub-agents. The work went through these steps:

- **Spec-style planning:** requirements, design and task list are in [`.kiro/specs/save-boo/`](.kiro/specs/save-boo/), with project steering in [`.kiro/steering/`](.kiro/steering/) and an optional save hook in [`.kiro/hooks/`](.kiro/hooks/).
- **Implementation by sub-agents:** each feature was committed separately and merged through pull requests #1 to #7 (v1 game, WebAudio sound, the Vite + React + Three.js rebuild, polish and accessibility, AI Mortimer, load-failure handling, the desktop blank page fix).
- **Sub-agent semantic review** of changes before merge.
- **Headless Playwright testing:** `scripts/playthrough.mjs` plays the game end to end, and results are in [docs/TEST_REPORT.md](docs/TEST_REPORT.md).
- **CI failure diagnosis and fixes,** for example a flaky breathe playthrough and the blank desktop page.

Everything under [`.kiro/`](.kiro/) is documentation of this workflow for judges. The hook file is a suggested setup and was not used during the build.

## Run, develop, test

```
npm ci
npm run dev          # dev server with hot reload
npm run build        # typecheck + production build into dist/index.html
npm run preview
npm test             # vitest unit tests (pure game logic and the AI client)
```

End to end playthroughs (Playwright is not a project dependency):

```
npm install --no-save playwright@1.49.1 && npx playwright install chromium
node scripts/playthrough.mjs desktop                 # also: mobile | nowebgl | keyboard
PLAY_AI=mock node scripts/playthrough.mjs desktop    # also: block (default) | off
```

Screenshots land in the gitignored `.playthrough-shots/`.

## CI and deploy

- `.github/workflows/ci.yml` runs on pull requests and pushes to `main`: typecheck, unit tests, build, a **bundle size budget** (fails above 1.5 MB, size shown in the job summary), then six playthroughs (desktop, mobile, nowebgl, keyboard, AI mock, AI off). npm and Playwright browsers are cached, superseded runs are cancelled, and screenshots are uploaded as an artifact when a run fails.
- `.github/workflows/deploy.yml` publishes `dist/` to GitHub Pages on every push to `main`.
- **One manual step:** in the repo go to **Settings > Pages > Source** and choose **GitHub Actions**, otherwise the deploy job cannot publish.

## Bundle size

`dist/index.html` is 629 KB (178 KB gzipped) with React, Three.js, styles and game code all inlined. It stays a single file on purpose so it opens from disk. Three.js is imported as a namespace in one module and Rollup already drops unused code paths; no further splitting was done because it would break the single file build.

## More

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the state machine, the `ChallengeCtx` API and how to add a challenge. Voices come from the browser or OS, so the exact sound varies; on Linux or Android both ghosts may share a voice and differ only by pitch.

## Tech stack

Vite, React 18, TypeScript, Three.js, Web Speech API, WebAudio, vitest, Playwright, GitHub Actions and GitHub Pages.

## License

[MIT](LICENSE), Copyright (c) 2026 hackerdy.

Submission text for Devpost and a demo video script are in [docs/SUBMISSION.md](docs/SUBMISSION.md).
