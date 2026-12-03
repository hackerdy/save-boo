# Requirements

Introduction: Save Boo is a browser game where the player completes six "prove you are human" trials to revive baby ghost Boo. These requirements describe the behavior the shipped game implements.

## 1. Run of six trials

**User story:** As a player, I want a short sequence of silly trials, so that each play feels different.

1. WHEN a run starts, THE game SHALL present six trials: the runaway "I am not a ghost" checkbox first, the confession last, and the four others (select the humans grid, cursed wobbly text, hold to breathe, heartbeat tap rhythm) in shuffled order.
2. WHEN the player answers wrongly, THE game SHALL play a buzz, a reaction line and a camera shake, and count the mistake.
3. WHEN the player answers correctly, THE game SHALL show a pass message and a Next button.
4. WHILE the player has made repeated mistakes, THE game SHALL soften Mortimer's lines and offer a mercy button.
5. WHEN the player is idle during a trial, THE game SHALL show a nudge.

## 2. Characters, voice and subtitles

1. THE game SHALL show every spoken line as a subtitle with the speaker's name, including when muted.
2. WHERE SpeechSynthesis is available, THE game SHALL speak Mortimer low and slow and Boo high and fast.
3. IF SpeechSynthesis is missing or fails, THEN THE game SHALL continue using timed subtitles.
4. THE game SHALL synthesize sound effects with WebAudio and provide a mute toggle that persists.

## 3. Finale and results

1. WHEN all trials pass, THE game SHALL play a cinematic finale with a twist, wake Boo and show confetti.
2. THE game SHALL show a Humanity Rating card with a share button and a Play again button.

## 4. 3D scene and fallbacks

1. THE game SHALL render a Three.js night graveyard with ghosts, fireflies, fog and camera moves.
2. IF WebGL is unavailable or the context is lost, THEN THE game SHALL switch to an emoji fallback stage and stay playable.
3. THE game SHALL cap the drawing buffer size and start in low power mode on software renderers.
4. IF the app fails to start, THEN THE game SHALL show a readable message (startup watchdog and ErrorBoundary) instead of a blank page.

## 5. AI Mortimer (opt-in)

1. THE game SHALL keep AI Mortimer off until the player turns it on.
2. WHILE AI is off, THE game SHALL make no AI requests.
3. WHEN AI is on, THE game SHALL request lines from an OpenAI-compatible endpoint (default keyless Pollinations) with a 4 second timeout.
4. IF a request fails, times out or returns unsafe or repeated text, THEN THE game SHALL use the scripted line instead.
5. WHERE the player supplies their own endpoint, model and key, THE game SHALL store them only in localStorage and send them only to that endpoint.
6. THE game SHALL send the typed confession only to get a reaction to it, and let the player opt out.

## 6. Accessibility and settings

1. THE game SHALL be fully playable with the keyboard.
2. WHERE prefers-reduced-motion is set or the setting is on, THE game SHALL disable shake and the moving checkbox.
3. THE game SHALL offer large captions, haptics, low power mode and a settings dialog.
4. WHEN settings are read from localStorage, THE game SHALL validate each key and drop invalid values.

## 7. Delivery

1. THE build SHALL be a single `dist/index.html` under 1.5 MB that works on GitHub Pages and from `file://`.
2. WHEN a pull request or push to main occurs, CI SHALL run typecheck, unit tests, build, the size budget and the Playwright playthroughs.
3. WHEN main changes, a workflow SHALL deploy `dist/` to GitHub Pages.
