import type { ReadingSession } from '../types/entities';

export interface WeekDay {
  /** Local calendar date, YYYY-MM-DD (never derived from toISOString, which is UTC). */
  key: string;
  date: Date;
  minutes: number;
  isToday: boolean;
  isFuture: boolean;
}

export interface WeekActivity {
  days: WeekDay[];
  activeDays: number;
  minutes: number;
  /** Consecutive days with at least one session, ending today (or yesterday if nothing logged yet today). */
  streak: number;
}

export function localDateKey(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

/** Monday-based week containing `now`, in the device's local time zone. */
export function computeWeekActivity(sessions: ReadingSession[], now: Date = new Date()): WeekActivity {
  const minutesByDay = new Map<string, number>();
  for (const s of sessions) {
    const k = localDateKey(new Date(s.startedAt));
    minutesByDay.set(k, (minutesByDay.get(k) ?? 0) + (s.durationMinutes || 0));
  }

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const offsetFromMonday = (today.getDay() + 6) % 7;
  const days: WeekDay[] = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offsetFromMonday + i);
    const key = localDateKey(date);
    days.push({
      key,
      date,
      minutes: minutesByDay.get(key) ?? 0,
      isToday: key === localDateKey(today),
      isFuture: date.getTime() > today.getTime(),
    });
  }

  let streak = 0;
  const cursor = new Date(today);
  if (!minutesByDay.has(localDateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (minutesByDay.has(localDateKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    days,
    activeDays: days.filter(d => minutesByDay.has(d.key)).length,
    minutes: days.reduce((sum, d) => sum + d.minutes, 0),
    streak,
  };
}
