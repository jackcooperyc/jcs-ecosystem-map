import { ARCHITECTURE_DIAGRAMS } from "./diagramSource";

export type GlossaryEntry = {
  id: string;
  term: string;
  lensIds: string[];
  summary: string;
};

const MANUAL_ENTRIES: Omit<GlossaryEntry, "id">[] = [
  {
    term: "Unified Inventory Network (UIN)",
    lensIds: ["ecosystem", "commerce"],
    summary: "Central catalog and commerce spine shared by CŪPR.OS, CŪPR, Shop, and partner inventories.",
  },
  {
    term: "CŪPR.OS",
    lensIds: ["ecosystem", "commerce", "live"],
    summary: "B2B SaaS platform — CMS, ops dashboard, ownership infrastructure, and ecosystem bridge for Pro.",
  },
  {
    term: "CŪPR",
    lensIds: ["ecosystem"],
    summary: "Consumer hardware and brand surface feeding the UIN.",
  },
  {
    term: "BudBook",
    lensIds: ["ecosystem", "data", "live"],
    summary: "Journal, social graph, Stash, and Classes — system of record for user inventory context.",
  },
  {
    term: "BudBeat",
    lensIds: ["ecosystem", "live"],
    summary: "Live video sessions that read BudBook profile and Classes; syncs activity to the Journal.",
  },
  {
    term: "Shop",
    lensIds: ["ecosystem", "commerce"],
    summary: "Consumer gateway into the UIN and post-purchase claim flows.",
  },
  {
    term: "My Shops",
    lensIds: ["ecosystem"],
    summary: "Retail companion for favorited partners — loyalty, menus, and deals.",
  },
  {
    term: "BudBook Plus+",
    lensIds: ["ecosystem"],
    summary: "Consumer tier gating BudBook Market, the private P2P exchange.",
  },
  {
    term: "BudBook Market",
    lensIds: ["ecosystem"],
    summary: "P2P exchange for independent buyers and sellers; may reference passport context.",
  },
  {
    term: "BudBook Pro",
    lensIds: ["ecosystem", "commerce", "live"],
    summary: "Business tier with limited UIN/POD, ERC-1155 passes, CŪPR.OS bridge, and BudBeat sponsorship.",
  },
  {
    term: "Ownership layer",
    lensIds: ["ecosystem", "commerce", "live"],
    summary: "Thirdweb + Pinata/IPFS on Base or Polygon — certificates, passes, and claim verification.",
  },
  {
    term: "Compliance AI Studio",
    lensIds: ["commerce"],
    summary: "CMS for assets, publishing, and phygital SKU configuration.",
  },
  {
    term: "Stash",
    lensIds: ["data", "live"],
    summary: "User-owned products and accessories surfaced in sessions and BudBeat Player Icon context.",
  },
  {
    term: "Classes",
    lensIds: ["data", "live"],
    summary: "Gear setups selected in BudBeat lobby; authoritative in BudBook, read-only in BudBeat.",
  },
  {
    term: "Cannadex",
    lensIds: ["data"],
    summary: "Strain and terpene reference data linked from Products for education and insights.",
  },
];

function slugify(term: string): string {
  return term
    .toLowerCase()
    .replace(/[^\w]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = MANUAL_ENTRIES.map((entry) => ({
  ...entry,
  id: slugify(entry.term),
}));

export function searchGlossary(query: string): GlossaryEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return GLOSSARY_ENTRIES;
  return GLOSSARY_ENTRIES.filter(
    (entry) =>
      entry.term.toLowerCase().includes(q) ||
      entry.summary.toLowerCase().includes(q) ||
      entry.lensIds.some((id) => id.includes(q)),
  );
}

export function glossaryForLens(lensId: string): GlossaryEntry[] {
  return GLOSSARY_ENTRIES.filter((entry) => entry.lensIds.includes(lensId));
}

export function diagramOutlineBullets(diagramId: string): string[] {
  return ARCHITECTURE_DIAGRAMS.find((d) => d.id === diagramId)?.textOutline ?? [];
}
