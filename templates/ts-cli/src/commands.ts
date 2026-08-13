import { parseArgs } from "./args.js";

const USAGE = `app - a command-line application

Usage:
  app greet NAME [--loud]
  app --version
  app --help`;

/**
 * Run the CLI against an argv slice and return what to print.
 *
 * Returning the output instead of writing it keeps this testable.
 */
export function run(
  argv: string[],
  version: string,
): { out: string; code: number } {
  const { command, positional, flags } = parseArgs(argv);

  if (flags.has("version")) {
    return { out: version, code: 0 };
  }
  if (flags.has("help") || command === undefined) {
    return { out: USAGE, code: command === undefined ? 1 : 0 };
  }

  if (command === "greet") {
    const name = positional[0];
    if (name === undefined) {
      return { out: "error: greet requires NAME", code: 1 };
    }
    const message = `Hello, ${name}!`;
    return {
      out: flags.has("loud") ? message.toUpperCase() : message,
      code: 0,
    };
  }

  return { out: `error: unknown command "${command}"\n\n${USAGE}`, code: 1 };
}
