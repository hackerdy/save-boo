# Tech

## Stack

Vite 5, React 18, TypeScript, Three.js 0.149 (pinned), vitest. Browser APIs: WebGL, SpeechSynthesis, WebAudio, localStorage, Vibration.

## Commands

- `npm ci`: install
- `npm run dev`: dev server
- `npm run typecheck`: `tsc --noEmit`
- `npm test`: vitest unit tests (game logic, AI client, settings validation)
- `npm run build`: typecheck plus production build into a single `dist/index.html`
- `node scripts/playthrough.mjs desktop|mobile|nowebgl|keyboard|large`: headless Playwright playthrough (`PLAY_AI=mock|off|block` for the AI modes). Playwright is installed with `npm install --no-save playwright@1.49.1`, it is not a project dependency.

## Constraints

- Static hosting on GitHub Pages under `/save-boo/`. Vite `base` is `./` so the build also opens from `file://`.
- Single file build (`vite-plugin-singlefile`). CI fails if `dist/index.html` exceeds 1.5 MB.
- No backend and no secrets in the repo. A user's own AI endpoint and key live only in their browser localStorage.
- AI Mortimer is opt-in and off by default. Calls have a 4 second timeout, sanitized output, and a fallback to `src/game/lines.ts`.
- No WebGL, or a lost context: fall back to the emoji `FallbackStage`.
- Drawing buffer pixel cap (3M pixels, 0.9M in low power or software rendering) so large or CPU-rendered displays do not freeze.
- Settings read from localStorage are validated key by key.
- No audio files: sound effects are synthesized with WebAudio, voices come from SpeechSynthesis.
