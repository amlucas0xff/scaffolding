/**
 * Parsed, typed configuration owned by the Invite Module.
 *
 * How long an invite lives is policy, so it belongs here. A caller never
 * passes it to `issue`.
 */
export type InviteConfig = Readonly<{
  validityInMinutes: number;
}>;

/**
 * Parses configuration once, at startup, and fails closed.
 *
 * See docs/architecture/deep-module-construction-rules.md, rule 10.
 */
export function parseInviteConfig(
  raw: Readonly<{ validityInMinutes?: string | number | undefined }>,
): InviteConfig {
  const value = Number(raw.validityInMinutes);

  if (!Number.isInteger(value) || value <= 0) {
    throw new Error(
      `invite: validityInMinutes must be a positive integer, got ${String(raw.validityInMinutes)}`,
    );
  }

  return { validityInMinutes: value };
}
