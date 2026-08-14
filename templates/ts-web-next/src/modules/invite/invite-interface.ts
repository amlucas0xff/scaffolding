/**
 * Public Interface for the Invite Module.
 *
 * Contract: docs/architecture/module-contracts/invite.md
 *
 * Every operation returns a Promise even though today's Implementation is
 * synchronous. Swapping the private store for a database is then an internal
 * change: no caller and no test moves.
 */

export type IssueInput = Readonly<{
  issuer: string;
  recipient: string;
}>;

export type IssueResult =
  | Readonly<{ outcome: "issued"; token: string; expiresAt: Date }>
  | Readonly<{ outcome: "already_invited"; expiresAt: Date }>;

export type RedeemInput = Readonly<{
  token: string;
  redeemedBy: string;
}>;

export type RedeemResult =
  | Readonly<{ outcome: "redeemed"; issuer: string; recipient: string }>
  | Readonly<{ outcome: "unknown" }>
  | Readonly<{ outcome: "revoked" }>
  | Readonly<{ outcome: "expired" }>
  | Readonly<{ outcome: "already_redeemed" }>
  | Readonly<{ outcome: "wrong_recipient" }>;

export type RevokeInput = Readonly<{
  token: string;
  requestedBy: string;
}>;

/**
 * There is no `unknown` outcome here on purpose. A caller that is not the
 * issuer must not learn whether a token exists.
 */
export type RevokeResult =
  | Readonly<{ outcome: "revoked" }>
  | Readonly<{ outcome: "not_issuer" }>
  | Readonly<{ outcome: "already_redeemed" }>;

export type InviteOutcomeCode =
  | IssueResult["outcome"]
  | RedeemResult["outcome"]
  | RevokeResult["outcome"];

export type InviteInterface = Readonly<{
  issue(input: IssueInput): Promise<IssueResult>;
  redeem(input: RedeemInput): Promise<RedeemResult>;
  revoke(input: RevokeInput): Promise<RevokeResult>;
}>;
