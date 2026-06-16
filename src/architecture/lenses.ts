import { ARCHITECTURE_DIAGRAMS } from "./diagramSource";

export type LensId = "ecosystem" | "commerce" | "data" | "live";

export type EcosystemLens = {
  id: LensId;
  label: string;
  tagline: string;
  diagramId: string;
};

/** Presentation lenses — each maps to one canonical architecture diagram. */
export const ECOSYSTEM_LENSES: EcosystemLens[] = [
  {
    id: "ecosystem",
    label: "Ecosystem",
    tagline: "One operating layer connecting SaaS, consumer, social, media, and commerce.",
    diagramId: "ecosystem-map",
  },
  {
    id: "commerce",
    label: "Commerce & intelligence",
    tagline: "Discovery, ops signals, UIN, ownership claim, and ads targeting.",
    diagramId: "commerce-data-spine",
  },
  {
    id: "data",
    label: "BudBook data",
    tagline: "User, Stash, Sessions, Cannadex, and social graph relationships.",
    diagramId: "budbook-data-model",
  },
  {
    id: "live",
    label: "Live media bridge",
    tagline: "BudBook authority, BudBeat sessions, gating, and Journal sync.",
    diagramId: "budbeat-bridge",
  },
];

const LENS_BY_ID = new Map(ECOSYSTEM_LENSES.map((lens) => [lens.id, lens]));
const DIAGRAM_BY_ID = new Map(ARCHITECTURE_DIAGRAMS.map((diagram) => [diagram.id, diagram]));

export function getLens(lensId: LensId): EcosystemLens {
  const lens = LENS_BY_ID.get(lensId);
  if (!lens) {
    throw new Error(`Unknown lens: ${lensId}`);
  }
  return lens;
}

export function getDiagramForLens(lensId: LensId) {
  const lens = getLens(lensId);
  const diagram = DIAGRAM_BY_ID.get(lens.diagramId);
  if (!diagram) {
    throw new Error(`Diagram missing for lens ${lensId}: ${lens.diagramId}`);
  }
  return diagram;
}

export function lensIdFromDiagramId(diagramId: string): LensId | null {
  const match = ECOSYSTEM_LENSES.find((lens) => lens.diagramId === diagramId);
  return match?.id ?? null;
}

export function isLensId(value: string): value is LensId {
  return LENS_BY_ID.has(value as LensId);
}
