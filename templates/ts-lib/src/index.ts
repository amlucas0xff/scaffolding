/**
 * Greet someone by name.
 *
 * @param name - who to greet
 * @param options - formatting options
 * @returns the greeting
 */
export function greet(name: string, options: GreetOptions = {}): string {
  const message = `Hello, ${name}!`;
  return options.loud === true ? message.toUpperCase() : message;
}

export interface GreetOptions {
  /** Shout the greeting. */
  loud?: boolean;
}
