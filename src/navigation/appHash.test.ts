import { describe, expect, it } from "vitest";
import { buildHash, parseHash } from "./appHash";

describe("appHash", () => {
  it("defaults to ecosystem map view", () => {
    expect(parseHash("")).toEqual({
      lens: "ecosystem",
      panel: "map",
      glossaryQuery: "",
    });
  });

  it("round-trips lens and glossary panel", () => {
    const route = {
      lens: "commerce" as const,
      panel: "glossary" as const,
      glossaryQuery: "uin",
    };
    expect(parseHash(buildHash(route))).toEqual(route);
  });
});
