import { createHash, randomBytes } from "node:crypto";

import type {
  InviteInterface,
  IssueInput,
  IssueResult,
  RedeemInput,
  RedeemResult,
  RevokeInput,
  RevokeResult,
} from "../invite-interface";
import type { InviteConfig } from "./invite-config";
import type { InviteDependencies } from "./invite-dependencies";

/**
 * Everything below this line is hidden. Callers see InviteInterface only.
 *
 * The store is a Map. Replacing it with a database changes this file and
 * nothing else — that is what makes the Module deep.
 */

type InviteState =
  | { readonly kind: "active" }
  | { readonly kind: "revoked" }
  | { readonly kind: "redeemed"; readonly by: string };

type InviteRecord = {
  readonly issuer: string;
  readonly recipient: string;
  readonly expiresAt: number;
  state: InviteState;
};

/** The raw token leaves the Module once. Only its digest is kept. */
const digestOf = (token: string): string =>
  createHash("sha256").update(token).digest("hex");

const normalize = (party: string): string => party.trim().toLowerCase();

export function createInviteModule(
  config: InviteConfig,
  dependencies: InviteDependencies,
): InviteInterface {
  const invites = new Map<string, InviteRecord>();
  const { clock } = dependencies;

  const isActive = (record: InviteRecord, now: number): boolean =>
    record.state.kind === "active" && record.expiresAt > now;

  return {
    issue(input: IssueInput): Promise<IssueResult> {
      const issuer = normalize(input.issuer);
      const recipient = normalize(input.recipient);
      const now = clock.now().getTime();

      for (const record of invites.values()) {
        if (
          record.issuer === issuer &&
          record.recipient === recipient &&
          isActive(record, now)
        ) {
          return Promise.resolve({
            outcome: "already_invited",
            expiresAt: new Date(record.expiresAt),
          });
        }
      }

      const token = randomBytes(32).toString("base64url");
      const expiresAt = now + config.validityInMinutes * 60_000;

      invites.set(digestOf(token), {
        issuer,
        recipient,
        expiresAt,
        state: { kind: "active" },
      });

      return Promise.resolve({
        outcome: "issued",
        token,
        expiresAt: new Date(expiresAt),
      });
    },

    redeem(input: RedeemInput): Promise<RedeemResult> {
      const record = invites.get(digestOf(input.token));
      if (record === undefined) {
        return Promise.resolve({ outcome: "unknown" });
      }

      if (record.state.kind === "revoked") {
        return Promise.resolve({ outcome: "revoked" });
      }

      const redeemedBy = normalize(input.redeemedBy);

      // This check comes before the expiry check on purpose. A redemption that
      // succeeded keeps returning the stored result after the validity window
      // closes. Otherwise a retry by the same person would turn into an error
      // and the idempotency would be worth nothing.
      if (record.state.kind === "redeemed") {
        return Promise.resolve(
          record.state.by === redeemedBy
            ? {
                outcome: "redeemed",
                issuer: record.issuer,
                recipient: record.recipient,
              }
            : { outcome: "already_redeemed" },
        );
      }

      if (record.expiresAt <= clock.now().getTime()) {
        return Promise.resolve({ outcome: "expired" });
      }

      if (redeemedBy !== record.recipient) {
        return Promise.resolve({ outcome: "wrong_recipient" });
      }

      record.state = { kind: "redeemed", by: redeemedBy };

      return Promise.resolve({
        outcome: "redeemed",
        issuer: record.issuer,
        recipient: record.recipient,
      });
    },

    revoke(input: RevokeInput): Promise<RevokeResult> {
      const record = invites.get(digestOf(input.token));

      // An unknown token and someone else's token answer the same way. A
      // caller who is not the issuer must not learn which one it was.
      if (
        record === undefined ||
        record.issuer !== normalize(input.requestedBy)
      ) {
        return Promise.resolve({ outcome: "not_issuer" });
      }

      if (record.state.kind === "redeemed") {
        return Promise.resolve({ outcome: "already_redeemed" });
      }

      record.state = { kind: "revoked" };

      return Promise.resolve({ outcome: "revoked" });
    },
  };
}
