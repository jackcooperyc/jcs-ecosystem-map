import { describe, expect, it } from "vitest";
import { ARCHITECTURE_DIAGRAMS } from "./diagramSource";
import { ECOSYSTEM_LENSES, getDiagramForLens } from "./lenses";

describe("ecosystem lenses", () => {
  it("maps every lens to a real architecture diagram", () => {
    const diagramIds = new Set(ARCHITECTURE_DIAGRAMS.map((d) => d.id));
    for (const lens of ECOSYSTEM_LENSES) {
      expect(diagramIds.has(lens.diagramId)).toBe(true);
      expect(getDiagramForLens(lens.id).id).toBe(lens.diagramId);
    }
  });
});
