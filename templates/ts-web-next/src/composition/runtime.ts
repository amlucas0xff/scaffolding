import { systemClock } from "../platform/clock/system-clock";
import { type Application, createApplication } from "./application";

/**
 * The running application, assembled once per server process.
 *
 * Module state lives in memory here, so `next dev` drops it on every reload
 * and a second server process starts empty. That is the honest cost of the
 * in-memory store, and it is the first thing a real database fixes.
 */
let application: Application | undefined;

export function runtimeApplication(): Application {
  application ??= createApplication({
    clock: systemClock,
    invite: {
      validityInMinutes: process.env.INVITE_VALIDITY_MINUTES ?? 60,
    },
  });

  return application;
}
