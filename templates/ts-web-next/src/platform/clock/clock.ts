/**
 * The one Seam in this template.
 *
 * Time varies for real: production reads the machine clock, a test needs to
 * decide what "now" is. That is what earns a port. Storage does not vary that
 * way, so it has no port — see docs/architecture/deep-module-construction-rules.md,
 * rule 8.
 */
export type Clock = Readonly<{
  now(): Date;
}>;
