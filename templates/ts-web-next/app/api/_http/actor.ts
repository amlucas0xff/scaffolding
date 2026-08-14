/**
 * Establishing who is calling is an Adapter job. Authorization is not — the
 * owning Interface decides that. See deep-module-construction-rules.md, rules
 * 4 and 9.
 *
 * A real application replaces this header with its session. The Modules do not
 * change when it does.
 */
export function actorFrom(request: Request): string | null {
  const actor = request.headers.get("x-actor")?.trim();
  return actor === undefined || actor.length === 0 ? null : actor;
}
