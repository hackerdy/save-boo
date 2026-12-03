import { useSyncExternalStore } from 'react';

// User settings persisted in localStorage. Sound mute lives in sfx.ts (saveBooMuted).
export interface Settings {
  voice: boolean;
  reducedMotion: boolean;
  largeCaptions: boolean;
  lowPower: boolean;
  haptics: boolean;
  /** AI Mortimer: live generated lines (default on). Off = scripted lines only, zero AI network calls. */
  aiEnabled: boolean;
  /** Send the typed confession text to the AI for a reaction (default on, opt-out in the challenge). */
  aiRoast: boolean;
  /** Optional bring-your-own OpenAI-compatible endpoint. Stored only in this browser's localStorage. */
  aiBase: string;
  aiModel: string;
  aiKey: string;
}

const KEY = 'saveBooSettings';
const prefersReduced = () => {
  try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
};

// Only values the user changed are stored, so the OS preference keeps applying until then.
// Anything read back is validated key by key: wrong types, arrays, strings and unknown keys from older versions are dropped.
const BOOLS = ['voice', 'reducedMotion', 'largeCaptions', 'lowPower', 'haptics', 'aiEnabled', 'aiRoast'] as const;
const STRINGS = ['aiBase', 'aiModel', 'aiKey'] as const;
export function sanitize(raw: unknown): Partial<Settings> {
  const out: Record<string, boolean | string> = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  const o = raw as Record<string, unknown>;
  for (const k of BOOLS) if (typeof o[k] === 'boolean') out[k] = o[k] as boolean;
  for (const k of STRINGS) if (typeof o[k] === 'string') out[k] = (o[k] as string).slice(0, 500);
  return out as Partial<Settings>;
}
let stored: Partial<Settings> = {};
try { stored = sanitize(JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}

const build = (): Settings => ({
  voice: true,
  reducedMotion: prefersReduced(),
  largeCaptions: false,
  lowPower: false,
  haptics: true,
  aiEnabled: false,   // opt-in: no third-party requests until the player agrees
  aiRoast: true,
  aiBase: '',
  aiModel: '',
  aiKey: '',
  ...stored,
});

let current = build();
const listeners = new Set<() => void>();

export const settings = {
  get: () => current,
  set(patch: Partial<Settings>) {
    stored = { ...stored, ...patch };
    try { localStorage.setItem(KEY, JSON.stringify(stored)); } catch (e) {}
    current = build();
    listeners.forEach((f) => f());
  },
  subscribe(fn: () => void) { listeners.add(fn); return () => { listeners.delete(fn); }; },
};

export const useSettings = () => useSyncExternalStore(settings.subscribe, settings.get);

/** Optional haptic feedback on devices that support it. */
export function haptic(pattern: number | number[]) {
  if (!current.haptics) return;
  try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) {}
}
