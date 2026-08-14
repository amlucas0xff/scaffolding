import { z } from "zod";

import { runtimeApplication } from "@/src/composition/runtime";
import { actorFrom } from "../_http/actor";

/**
 * Web Adapter. It parses input, establishes the caller, invokes the Interface,
 * and maps the outcome to HTTP. It holds no rule about invites.
 */

const issueBody = z.object({
  recipient: z.string().min(1),
});

export async function POST(request: Request): Promise<Response> {
  const issuer = actorFrom(request);
  if (issuer === null) {
    return Response.json({ error: "missing x-actor" }, { status: 401 });
  }

  const body = issueBody.safeParse(await request.json().catch(() => null));
  if (!body.success) {
    return Response.json({ error: "invalid body" }, { status: 400 });
  }

  const result = await runtimeApplication().invite.issue({
    issuer,
    recipient: body.data.recipient,
  });

  switch (result.outcome) {
    case "issued":
      return Response.json(
        { token: result.token, expiresAt: result.expiresAt.toISOString() },
        { status: 201 },
      );
    case "already_invited":
      return Response.json(
        { outcome: result.outcome, expiresAt: result.expiresAt.toISOString() },
        { status: 409 },
      );
  }
}
