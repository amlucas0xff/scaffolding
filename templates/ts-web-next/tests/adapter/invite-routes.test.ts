import { describe, expect, it } from "vitest";
import { POST as redeemRoute } from "../../app/api/invites/[token]/redemption/route";
import { DELETE as revokeRoute } from "../../app/api/invites/[token]/route";
import { POST as issueRoute } from "../../app/api/invites/route";

/**
 * Adapter tests. They call the exported route handlers directly — no server,
 * no browser.
 *
 * What they verify is transport, and only transport: parsing, the caller
 * context, the status code, the response shape. Every rule about invites is
 * verified in tests/contract/, through the Interface.
 *
 * The handlers share one process-wide application, so each test uses its own
 * pair of parties instead of resetting state.
 */

const issue = (issuer: string, body: unknown) =>
  issueRoute(
    new Request("http://test/api/invites", {
      method: "POST",
      headers: { "content-type": "application/json", "x-actor": issuer },
      body: JSON.stringify(body),
    }),
  );

const redeem = (token: string, actor: string) =>
  redeemRoute(
    new Request(`http://test/api/invites/${token}/redemption`, {
      method: "POST",
      headers: { "x-actor": actor },
    }),
    { params: Promise.resolve({ token }) },
  );

const revoke = (token: string, actor: string) =>
  revokeRoute(
    new Request(`http://test/api/invites/${token}`, {
      method: "DELETE",
      headers: { "x-actor": actor },
    }),
    { params: Promise.resolve({ token }) },
  );

async function tokenFor(issuer: string, recipient: string): Promise<string> {
  const response = await issue(issuer, { recipient });
  const body = (await response.json()) as { token?: string };
  if (body.token === undefined) {
    throw new Error(`expected a token, got ${JSON.stringify(body)}`);
  }
  return body.token;
}

describe("POST /api/invites", () => {
  it("issues and answers 201 with the token and the expiry", async () => {
    const response = await issue("a1@test.br", { recipient: "b1@test.br" });

    expect(response.status).toBe(201);
    const body = (await response.json()) as Record<string, unknown>;
    expect(typeof body.token).toBe("string");
    expect(Date.parse(String(body.expiresAt))).not.toBeNaN();
  });

  it("answers 401 without a caller", async () => {
    const response = await issueRoute(
      new Request("http://test/api/invites", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ recipient: "b2@test.br" }),
      }),
    );

    expect(response.status).toBe(401);
  });

  it("answers 400 when the body does not parse", async () => {
    expect((await issue("a3@test.br", { recipient: 42 })).status).toBe(400);
    expect((await issue("a3@test.br", {})).status).toBe(400);
  });

  it("answers 409 for a second invite to the same person", async () => {
    await issue("a4@test.br", { recipient: "b4@test.br" });

    const response = await issue("a4@test.br", { recipient: "b4@test.br" });

    expect(response.status).toBe(409);
    expect(await response.json()).toMatchObject({ outcome: "already_invited" });
  });

  it("never leaks the token on the conflict answer", async () => {
    await issue("a5@test.br", { recipient: "b5@test.br" });

    const body = await (
      await issue("a5@test.br", { recipient: "b5@test.br" })
    ).json();

    expect(body).not.toHaveProperty("token");
  });
});

describe("POST /api/invites/[token]/redemption", () => {
  it("answers 200 for the invited recipient", async () => {
    const token = await tokenFor("a6@test.br", "b6@test.br");

    const response = await redeem(token, "b6@test.br");

    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ outcome: "redeemed" });
  });

  it("answers 404 for an unknown token", async () => {
    expect((await redeem("nao-existe", "b7@test.br")).status).toBe(404);
  });

  it("answers 403 for the wrong person", async () => {
    const token = await tokenFor("a8@test.br", "b8@test.br");

    expect((await redeem(token, "c8@test.br")).status).toBe(403);
  });

  it("answers 410 for a revoked invite", async () => {
    const token = await tokenFor("a9@test.br", "b9@test.br");
    await revoke(token, "a9@test.br");

    expect((await redeem(token, "b9@test.br")).status).toBe(410);
  });

  it("answers 409 when a second person tries after a redemption", async () => {
    const token = await tokenFor("a10@test.br", "b10@test.br");
    await redeem(token, "b10@test.br");

    expect((await redeem(token, "c10@test.br")).status).toBe(409);
  });

  it("answers 401 without a caller", async () => {
    const response = await redeemRoute(
      new Request("http://test/api/invites/x/redemption", { method: "POST" }),
      { params: Promise.resolve({ token: "x" }) },
    );

    expect(response.status).toBe(401);
  });
});

describe("DELETE /api/invites/[token]", () => {
  it("answers 200 for the issuer", async () => {
    const token = await tokenFor("a11@test.br", "b11@test.br");

    expect((await revoke(token, "a11@test.br")).status).toBe(200);
  });

  it("answers 403 for anybody else, and the same way for no token", async () => {
    const token = await tokenFor("a12@test.br", "b12@test.br");

    const notMine = await revoke(token, "c12@test.br");
    const missing = await revoke("nao-existe", "c12@test.br");

    expect(notMine.status).toBe(403);
    expect(missing.status).toBe(403);
    expect(await notMine.json()).toEqual(await missing.json());
  });

  it("answers 409 after the invite was redeemed", async () => {
    const token = await tokenFor("a13@test.br", "b13@test.br");
    await redeem(token, "b13@test.br");

    expect((await revoke(token, "a13@test.br")).status).toBe(409);
  });
});
