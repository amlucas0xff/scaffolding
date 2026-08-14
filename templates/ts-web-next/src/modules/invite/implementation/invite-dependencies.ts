import type { Clock } from "../../../platform/clock/clock";

/**
 * Private Implementation dependencies for the Invite Module.
 *
 * This type is not part of InviteInterface.
 *
 * The clock is here because time varies for real. Storage is not here: it
 * stays private inside the Implementation, with no port. See
 * docs/architecture/deep-module-construction-rules.md, rule 8.
 */
export type InviteDependencies = Readonly<{
  clock: Clock;
}>;
