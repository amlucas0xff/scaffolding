import type { InviteInterface } from "../modules/invite";
import { createInviteModule } from "../modules/invite/implementation/create-invite-module";
import { parseInviteConfig } from "../modules/invite/implementation/invite-config";
import type { Clock } from "../platform/clock/clock";

/**
 * The composition root. It assembles Modules and Adapters.
 *
 * It holds no business rule. It is the only place outside a Module that may
 * import that Module's Implementation — `pnpm boundary:check` allows it here
 * and nowhere else.
 */

export type Application = Readonly<{
  invite: InviteInterface;
}>;

export type ApplicationSettings = Readonly<{
  clock: Clock;
  invite: Readonly<{ validityInMinutes: string | number }>;
}>;

export function createApplication(settings: ApplicationSettings): Application {
  return {
    invite: createInviteModule(parseInviteConfig(settings.invite), {
      clock: settings.clock,
    }),
  };
}
