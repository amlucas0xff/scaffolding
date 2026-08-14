import { describe, expect, it } from "vitest";

import { createApplication } from "../../../src/composition/application";
import { createFixedClock } from "../../../src/platform/clock/fixed-clock";

/**
 * These tests cross the same Interface a caller crosses. They never import the
 * Implementation and never simulate an internal collaborator. See
 * docs/architecture/deep-module-construction-rules.md, rule 5.
 */

const START = new Date("2026-01-01T12:00:00.000Z");
const ANA = "ana@exemplo.br";
const BRUNO = "bruno@exemplo.br";
const CARLA = "carla@exemplo.br";

function build(validityInMinutes = 60) {
  const clock = createFixedClock(START);
  const { invite } = createApplication({
    clock,
    invite: { validityInMinutes },
  });
  return { clock, invite };
}

async function issuedToken(
  invite: ReturnType<typeof build>["invite"],
  issuer = ANA,
  recipient = BRUNO,
): Promise<string> {
  const result = await invite.issue({ issuer, recipient });
  if (result.outcome !== "issued") {
    throw new Error(`expected an issued invite, got ${result.outcome}`);
  }
  return result.token;
}

describe("InviteInterface — issue", () => {
  it("issues an invite that expires after the configured window", async () => {
    const { invite } = build(30);

    const result = await invite.issue({ issuer: ANA, recipient: BRUNO });

    expect(result.outcome).toBe("issued");
    if (result.outcome !== "issued") return;
    expect(result.expiresAt.getTime()).toBe(START.getTime() + 30 * 60_000);
  });

  it("does not issue a second invite while one is active", async () => {
    const { invite } = build();
    await invite.issue({ issuer: ANA, recipient: BRUNO });

    const second = await invite.issue({ issuer: ANA, recipient: BRUNO });

    expect(second.outcome).toBe("already_invited");
  });

  it("issues again once the first invite has expired", async () => {
    const { invite, clock } = build(30);
    await invite.issue({ issuer: ANA, recipient: BRUNO });

    clock.advanceMinutes(31);

    expect(
      (await invite.issue({ issuer: ANA, recipient: BRUNO })).outcome,
    ).toBe("issued");
  });

  it("treats the parties case-insensitively", async () => {
    const { invite } = build();
    await invite.issue({ issuer: ANA, recipient: BRUNO });

    const second = await invite.issue({
      issuer: ANA.toUpperCase(),
      recipient: ` ${BRUNO.toUpperCase()} `,
    });

    expect(second.outcome).toBe("already_invited");
  });

  it("never repeats a token", async () => {
    const { invite } = build();

    const first = await issuedToken(invite, ANA, BRUNO);
    const second = await issuedToken(invite, ANA, CARLA);

    expect(first).not.toBe(second);
  });
});

describe("InviteInterface — redeem", () => {
  it("redeems once, for the invited recipient", async () => {
    const { invite } = build();
    const token = await issuedToken(invite);

    const result = await invite.redeem({ token, redeemedBy: BRUNO });

    expect(result).toEqual({
      outcome: "redeemed",
      issuer: ANA,
      recipient: BRUNO,
    });
  });

  it("rejects an unknown token", async () => {
    const { invite } = build();

    expect(
      (await invite.redeem({ token: "nao-existe", redeemedBy: BRUNO })).outcome,
    ).toBe("unknown");
  });

  it("rejects somebody who is not the recipient", async () => {
    const { invite } = build();
    const token = await issuedToken(invite);

    expect((await invite.redeem({ token, redeemedBy: CARLA })).outcome).toBe(
      "wrong_recipient",
    );
  });

  it("rejects an expired invite", async () => {
    const { invite, clock } = build(30);
    const token = await issuedToken(invite);

    clock.advanceMinutes(30);

    expect((await invite.redeem({ token, redeemedBy: BRUNO })).outcome).toBe(
      "expired",
    );
  });

  it("returns the stored result when the same person retries", async () => {
    const { invite } = build();
    const token = await issuedToken(invite);
    const first = await invite.redeem({ token, redeemedBy: BRUNO });

    const retry = await invite.redeem({ token, redeemedBy: BRUNO });

    expect(retry).toEqual(first);
  });

  it("keeps returning the stored result after the validity window closes", async () => {
    const { invite, clock } = build(30);
    const token = await issuedToken(invite);
    await invite.redeem({ token, redeemedBy: BRUNO });

    clock.advanceMinutes(120);

    expect((await invite.redeem({ token, redeemedBy: BRUNO })).outcome).toBe(
      "redeemed",
    );
  });

  it("rejects a second person after the invite was redeemed", async () => {
    const { invite } = build();
    const token = await issuedToken(invite);
    await invite.redeem({ token, redeemedBy: BRUNO });

    expect((await invite.redeem({ token, redeemedBy: CARLA })).outcome).toBe(
      "already_redeemed",
    );
  });
});

describe("InviteInterface — revoke", () => {
  it("lets the issuer revoke, and revocation beats redemption", async () => {
    const { invite } = build();
    const token = await issuedToken(invite);

    expect((await invite.revoke({ token, requestedBy: ANA })).outcome).toBe(
      "revoked",
    );
    expect((await invite.redeem({ token, redeemedBy: BRUNO })).outcome).toBe(
      "revoked",
    );
  });

  it("answers the same way for somebody else's token and for no token", async () => {
    const { invite } = build();
    const token = await issuedToken(invite);

    const notMine = await invite.revoke({ token, requestedBy: CARLA });
    const missing = await invite.revoke({
      token: "nao-existe",
      requestedBy: CARLA,
    });

    expect(notMine).toEqual({ outcome: "not_issuer" });
    expect(missing).toEqual({ outcome: "not_issuer" });
  });

  it("cannot revoke an invite that was already redeemed", async () => {
    const { invite } = build();
    const token = await issuedToken(invite);
    await invite.redeem({ token, redeemedBy: BRUNO });

    expect((await invite.revoke({ token, requestedBy: ANA })).outcome).toBe(
      "already_redeemed",
    );
  });

  it("is idempotent", async () => {
    const { invite } = build();
    const token = await issuedToken(invite);
    await invite.revoke({ token, requestedBy: ANA });

    expect((await invite.revoke({ token, requestedBy: ANA })).outcome).toBe(
      "revoked",
    );
  });
});

describe("Invite configuration", () => {
  it("fails closed when the validity window is not a positive integer", () => {
    const clock = createFixedClock(START);

    for (const validityInMinutes of [0, -5, 1.5, "abacaxi"]) {
      expect(() =>
        createApplication({ clock, invite: { validityInMinutes } }),
      ).toThrow(/positive integer/u);
    }
  });
});
