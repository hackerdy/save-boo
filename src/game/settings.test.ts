import { describe, expect, it } from 'vitest';
import { sanitize } from './settings';

describe('sanitize (stored settings from any older version)', () => {
  it('drops non-objects', () => {
    for (const v of [null, undefined, 'abc', 5, true, [1, 2, 3]]) expect(sanitize(v)).toEqual({});
  });
  it('keeps only known keys with the right type', () => {
    const out = sanitize({ voice: false, reducedMotion: 'yes', lowPower: 1, aiBase: 5, aiKey: 'k', aiModel: {}, sound: true, theme: 'dark' });
    expect(out).toEqual({ voice: false, aiKey: 'k' });
  });
  it('caps string length', () => {
    expect((sanitize({ aiBase: 'x'.repeat(5000) }).aiBase as string).length).toBe(500);
  });
});
