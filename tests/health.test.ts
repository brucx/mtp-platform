import { features } from "@/env";
import { describe, expect, it } from "vitest";

describe("env feature flags", () => {
  it("derives flags from process.env without throwing", () => {
    expect(typeof features.db).toBe("boolean");
    expect(typeof features.auth).toBe("boolean");
    expect(typeof features.errors).toBe("boolean");
    expect(typeof features.logs).toBe("boolean");
  });
});

describe("smoke", () => {
  it("adds numbers (sanity check that vitest runs in CI)", () => {
    expect(1 + 1).toBe(2);
  });
});
