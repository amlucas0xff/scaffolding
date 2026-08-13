import { describe, expect, it } from "vitest";
import { parseArgs } from "../src/args.js";
import { run } from "../src/commands.js";

describe("parseArgs", () => {
  it("splits command, positionals and flags", () => {
    expect(parseArgs(["greet", "world", "--loud"])).toEqual({
      command: "greet",
      positional: ["world"],
      flags: new Set(["loud"]),
    });
  });

  it("reports no command for an empty argv", () => {
    expect(parseArgs([]).command).toBeUndefined();
  });
});

describe("run", () => {
  it("greets", () => {
    expect(run(["greet", "world"], "0.1.0")).toEqual({
      out: "Hello, world!",
      code: 0,
    });
  });

  it("shouts with --loud", () => {
    expect(run(["greet", "world", "--loud"], "0.1.0").out).toBe(
      "HELLO, WORLD!",
    );
  });

  it("fails when NAME is missing", () => {
    expect(run(["greet"], "0.1.0").code).toBe(1);
  });

  it("prints the version", () => {
    expect(run(["--version"], "1.2.3")).toEqual({ out: "1.2.3", code: 0 });
  });

  it("rejects an unknown command", () => {
    const result = run(["nope"], "0.1.0");
    expect(result.code).toBe(1);
    expect(result.out).toContain("unknown command");
  });

  it("exits non-zero with no arguments", () => {
    expect(run([], "0.1.0").code).toBe(1);
  });
});
