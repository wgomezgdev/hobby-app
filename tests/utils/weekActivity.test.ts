import { describe, expect, it } from 'vitest';
import { computeWeekActivity, localDateKey } from '../../src/utils/weekActivity';
import type { ReadingSession } from '../../src/types/entities';

const at = (y: number, m: number, d: number, h = 12): number => new Date(y, m - 1, d, h).getTime();
const session = (startedAt: number, durationMinutes = 20): ReadingSession => ({ bookId: 1, startedAt, durationMinutes, progressDelta: 1 });

// Wednesday 2026-11-25, local time
const now = new Date(2026, 10, 25, 20, 0);

describe('computeWeekActivity', () => {
  it('builds a Monday-first week and marks today', () => {
    const w = computeWeekActivity([], now);
    expect(w.days.map(d => d.key)[0]).toBe('2026-11-23');
    expect(w.days[6].key).toBe('2026-11-29');
    expect(w.days.filter(d => d.isToday).map(d => d.key)).toEqual(['2026-11-25']);
    expect(w.days.filter(d => d.isFuture)).toHaveLength(4);
  });

  it('sums minutes and active days for the current week only', () => {
    const w = computeWeekActivity([session(at(2026, 11, 23), 30), session(at(2026, 11, 23, 20), 15), session(at(2026, 11, 25), 10), session(at(2026, 11, 20), 99)], now);
    expect(w.activeDays).toBe(2);
    expect(w.minutes).toBe(55);
  });

  it('counts the streak ending today, or yesterday when today is still empty', () => {
    expect(computeWeekActivity([session(at(2026, 11, 25)), session(at(2026, 11, 24)), session(at(2026, 11, 23))], now).streak).toBe(3);
    expect(computeWeekActivity([session(at(2026, 11, 24)), session(at(2026, 11, 23))], now).streak).toBe(2);
    expect(computeWeekActivity([session(at(2026, 11, 22))], now).streak).toBe(0);
  });

  it('uses local dates: a late-evening session stays on its own day', () => {
    expect(localDateKey(new Date(2026, 10, 25, 23, 30))).toBe('2026-11-25');
  });
});
