# Design

Full detail lives in `docs/ARCHITECTURE.md`. Summary:

## Architecture

Static Vite + React + TypeScript app, bundled to one HTML file by `vite-plugin-singlefile`. No backend.

- `App.tsx` holds one `phase`: intro, greeting, trial, passed, finale, done. It wires the scene, voice, subtitles and challenges.
- `challenges/Challenges.tsx` defines six trials and `makeRun()`, which fixes the first and last and shuffles the middle four. Challenges only use `ChallengeCtx` (`say`, `fail`, `pass`, `mood`, `shake`, `line`, `react`, `fails`, `reduced`).
- `game/scene3d.ts` builds the Three.js scene, applies a pixel budget, detects software renderers, and reports failure on context loss so the UI can show `FallbackStage`.
- `game/voice.ts` wraps SpeechSynthesis with subtitles and a mouth callback, guarded when the API is missing.
- `game/sfx.ts` synthesizes effects with WebAudio.
- `game/lines.ts` holds scripted line pools, the guaranteed fallback.
- `game/ai.ts` prefetches one line ahead, allows one request in flight and 40 calls per run, sanitizes output, times out at 4 seconds, and stops after 3 failures in a row.
- `game/settings.ts` stores settings in localStorage and validates them with `sanitize()`.

## Failure handling

| Failure | Response |
| --- | --- |
| No WebGL or context lost | Emoji fallback stage |
| Software renderer or huge canvas | Low power mode and pixel cap |
| App never mounts | `index.html` watchdog message |
| Render error | ErrorBoundary message |
| No SpeechSynthesis | Timed subtitles |
| AI error, timeout, bad text | Scripted line |
| Corrupt localStorage | Invalid keys dropped |

## Testing

vitest covers pure logic, the AI client and settings validation. `scripts/playthrough.mjs` drives headless Chromium through full runs in desktop, mobile, no WebGL, keyboard, large viewport and AI mock/off modes. Results are in `docs/TEST_REPORT.md`.
