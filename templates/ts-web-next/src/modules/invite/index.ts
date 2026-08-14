/**
 * Type-only public surface for the Invite Module.
 *
 * Never export the Implementation, its configuration, its dependencies, or an
 * Adapter from this file. `pnpm boundary:check` fails if you do.
 */
export type {
  InviteInterface,
  InviteOutcomeCode,
  IssueInput,
  IssueResult,
  RedeemInput,
  RedeemResult,
  RevokeInput,
  RevokeResult,
} from "./invite-interface";
