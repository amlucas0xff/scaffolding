/** A parsed command line. */
export interface ParsedArgs {
  command: string | undefined;
  positional: string[];
  flags: Set<string>;
}

/**
 * Split argv into a command, its positional arguments, and its flags.
 *
 * Kept dependency-free and pure so it can be tested without spawning a
 * process — the same reason `internal/cli` exists in the go-cli template.
 */
export function parseArgs(argv: string[]): ParsedArgs {
  const flags = new Set<string>();
  const positional: string[] = [];

  for (const arg of argv) {
    if (arg.startsWith("--")) {
      flags.add(arg.slice(2));
    } else {
      positional.push(arg);
    }
  }

  return { command: positional[0], positional: positional.slice(1), flags };
}
