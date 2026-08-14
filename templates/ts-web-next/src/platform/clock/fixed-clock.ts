import type { Clock } from "./clock";

export type FixedClock = Clock &
  Readonly<{
    /** Moves the clock forward. Tests use this instead of waiting. */
    advanceMinutes(minutes: number): void;
  }>;

/** Deterministic Adapter. A test decides what "now" is. */
export function createFixedClock(start: Date): FixedClock {
  let current = start.getTime();

  return {
    now: () => new Date(current),
    advanceMinutes: (minutes) => {
      current += minutes * 60_000;
    },
  };
}
