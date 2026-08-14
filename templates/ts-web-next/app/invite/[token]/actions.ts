"use server";

import { redirect } from "next/navigation";

import { runtimeApplication } from "@/src/composition/runtime";

/**
 * A Server Action is a web Adapter too. It parses the form, invokes the
 * Interface, and turns the outcome into navigation. Nothing else.
 */
export async function redeemInvite(
  token: string,
  formData: FormData,
): Promise<never> {
  const redeemedBy = String(formData.get("actor") ?? "");

  const result = await runtimeApplication().invite.redeem({
    token,
    redeemedBy,
  });

  redirect(`/invite/${encodeURIComponent(token)}?outcome=${result.outcome}`);
}
