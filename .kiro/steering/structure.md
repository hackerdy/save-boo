# Structure

```
index.html                      entry page, startup watchdog message if the app never mounts
src/main.tsx                    mounts <App/> inside <ErrorBoundary/>
src/App.tsx                     phase state machine, HUD, subtitles
src/types.ts                    ChallengeCtx, the API every challenge receives
src/challenges/Challenges.tsx   the six trials, makeRun()
src/components/                 Results, SettingsPanel, Confetti, FallbackStage, ErrorBoundary
src/game/scene3d.ts             Three.js scene, pixel cap, software renderer detection
src/game/voice.ts               SpeechSynthesis, subtitles, guarded against missing APIs
src/game/sfx.ts                 WebAudio effects, mute
src/game/lines.ts               scripted line pools
src/game/ai.ts                  AI Mortimer client
src/game/settings.ts            validated localStorage settings
scripts/playthrough.mjs         Playwright end to end test
.github/workflows/              ci.yml (checks) and deploy.yml (Pages)
docs/                           ARCHITECTURE, TEST_REPORT, SUBMISSION, screenshots
```

## Conventions

- Unit tests sit next to the code as `*.test.ts`, for pure logic only.
- A challenge is one component with a `data-challenge` root attribute that talks to the game only through `ChallengeCtx`. It must work by keyboard and honor `ctx.reduced`.
- Every new line of dialogue needs a scripted version in `lines.ts` before it can have an AI version.
- Add a branch to `scripts/playthrough.mjs` for any new challenge.
- See `docs/ARCHITECTURE.md` for detail.
