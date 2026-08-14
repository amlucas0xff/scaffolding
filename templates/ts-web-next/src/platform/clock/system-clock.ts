import type { Clock } from "./clock";

/** Production Adapter. Reads the machine clock. */
export const systemClock: Clock = {
  now: () => new Date(),
};
