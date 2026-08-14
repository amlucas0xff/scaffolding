import { runtimeApplication } from "@/src/composition/runtime";
import { actorFrom } from "../../_http/actor";

/**
 * Web Adapter for revocation.
 *
 * `not_issuer` answers both "the token is not yours" and "the token does not
 * exist". The Module decided that, so this Adapter must not split the two
 * cases back apart.
 */
const status: Record<string, number> = {
  revoked: 200,
  not_issuer: 403,
  already_redeemed: 409,
};

export async function DELETE(
  request: Request,
  context: { params: Promise<{ token: string }> },
): Promise<Response> {
  const requestedBy = actorFrom(request);
  if (requestedBy === null) {
    return Response.json({ error: "missing x-actor" }, { status: 401 });
  }

  const { token } = await context.params;
  const result = await runtimeApplication().invite.revoke({
    token,
    requestedBy,
  });

  return Response.json(result, { status: status[result.outcome] ?? 500 });
}
