import { runtimeApplication } from "@/src/composition/runtime";
import { actorFrom } from "../../../_http/actor";

/**
 * Web Adapter for redemption.
 *
 * The status codes below are a transport decision. The precedence between
 * revoked, expired and already redeemed is not — the Invite Module owns it.
 */
const status: Record<string, number> = {
  redeemed: 200,
  unknown: 404,
  revoked: 410,
  expired: 410,
  already_redeemed: 409,
  wrong_recipient: 403,
};

export async function POST(
  request: Request,
  context: { params: Promise<{ token: string }> },
): Promise<Response> {
  const redeemedBy = actorFrom(request);
  if (redeemedBy === null) {
    return Response.json({ error: "missing x-actor" }, { status: 401 });
  }

  const { token } = await context.params;
  const result = await runtimeApplication().invite.redeem({
    token,
    redeemedBy,
  });

  return Response.json(result, { status: status[result.outcome] ?? 500 });
}
