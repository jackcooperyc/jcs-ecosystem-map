import { isLensId, type LensId } from "../architecture/lenses";

const DEFAULT_LENS: LensId = "ecosystem";

export type AppRoute = {
  lens: LensId;
  panel: "map" | "glossary";
  glossaryQuery: string;
};

export function parseHash(hash: string): AppRoute {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  const params = new URLSearchParams(raw);
  const lensParam = params.get("lens") ?? "";
  const panelParam = params.get("panel");
  const glossaryQuery = params.get("q") ?? "";

  return {
    lens: isLensId(lensParam) ? lensParam : DEFAULT_LENS,
    panel: panelParam === "glossary" ? "glossary" : "map",
    glossaryQuery,
  };
}

export function buildHash(route: AppRoute): string {
  const params = new URLSearchParams();
  if (route.lens !== DEFAULT_LENS) {
    params.set("lens", route.lens);
  }
  if (route.panel === "glossary") {
    params.set("panel", "glossary");
  }
  if (route.glossaryQuery.trim()) {
    params.set("q", route.glossaryQuery.trim());
  }
  const serialized = params.toString();
  return serialized ? `#${serialized}` : "";
}

export function syncHash(route: AppRoute) {
  const next = buildHash(route);
  if (window.location.hash === next) return;
  const url = `${window.location.pathname}${window.location.search}${next}`;
  window.history.replaceState(null, "", url);
}
