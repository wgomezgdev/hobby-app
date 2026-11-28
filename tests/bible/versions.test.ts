import { describe, expect, it } from 'vitest';
import { defaultVersionFor, getProvider, isKnownVersion, versionsFor } from '../../src/bible/versions';

describe('versions registry', () => {
  it('groups versions by language', () => {
    expect(versionsFor('es').map(p => p.version.id)).toEqual(['rv1909']);
    expect(versionsFor('en').map(p => p.version.id)).toEqual(['kjv', 'web', 'asv']);
  });

  it('picks a default by UI language', () => {
    expect(defaultVersionFor('es-CO')).toBe('rv1909');
    expect(defaultVersionFor('en')).toBe('kjv');
  });

  it('falls back to the first provider for unknown ids', () => {
    expect(getProvider('nope').version.id).toBe('rv1909');
    expect(isKnownVersion('kjv')).toBe(true);
    expect(isKnownVersion('rvr1960')).toBe(false);
  });
});
