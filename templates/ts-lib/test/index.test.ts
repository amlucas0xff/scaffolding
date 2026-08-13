import { describe, expect, it } from "vitest";
import { greet } from "../src/index.js";

describe("greet", () => {
  it("greets by name", () => {
    expect(greet("world")).toBe("Hello, world!");
  });

  it("shouts when loud", () => {
    expect(greet("world", { loud: true })).toBe("HELLO, WORLD!");
  });

  it("stays quiet by default", () => {
    expect(greet("world", {})).toBe("Hello, world!");
  });
});
