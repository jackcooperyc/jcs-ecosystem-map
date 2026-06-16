import { useCallback, useEffect, useId, useState } from "react";
import { getDiagramForLens, getLens, ECOSYSTEM_LENSES, type LensId } from "./architecture/lenses";
import { AppHeader } from "./components/AppHeader";
import { DetailPanel } from "./components/DetailPanel";
import { GlossaryPanel } from "./components/GlossaryPanel";
import { LensSelector } from "./components/LensSelector";
import { MermaidDiagram } from "./components/MermaidDiagram";
import { parseHash, syncHash, type AppRoute } from "./navigation/appHash";

const PANEL_ID = "ecosystem-map-panel";

function routeFromLocation(): AppRoute {
  return parseHash(window.location.hash);
}

export default function App() {
  const baseId = useId().replace(/:/g, "");
  const [route, setRoute] = useState<AppRoute>(routeFromLocation);

  const lens = getLens(route.lens);
  const diagram = getDiagramForLens(route.lens);
  const glossaryOpen = route.panel === "glossary";

  const updateRoute = useCallback((patch: Partial<AppRoute>) => {
    setRoute((prev) => {
      const next = { ...prev, ...patch };
      syncHash(next);
      return next;
    });
  }, []);

  useEffect(() => {
    const onHashChange = () => setRoute(routeFromLocation());
    window.addEventListener("hashchange", onHashChange);
    syncHash(routeFromLocation());
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const selectLens = (lensId: LensId) => {
    updateRoute({ lens: lensId, panel: "map" });
  };

  const titleId = `${baseId}-diagram-title`;
  const summaryId = `${baseId}-diagram-summary`;

  return (
    <div className="app-shell">
      <a className="skip-link" href={`#${PANEL_ID}`}>
        Skip to map
      </a>

      <div className="app-chrome">
        <AppHeader onOpenGlossary={() => updateRoute({ panel: "glossary" })} />
        <LensSelector
          lenses={ECOSYSTEM_LENSES}
          activeLensId={route.lens}
          panelId={PANEL_ID}
          onSelect={selectLens}
        />
      </div>

      <div className={`app-body ${glossaryOpen ? "app-body--glossary" : ""}`}>
        <div className="app-body__grid">
          <main
            id={PANEL_ID}
            className="map-stage"
            role="tabpanel"
            aria-labelledby={`tab-${route.lens}`}
            tabIndex={0}
          >
            <div className="map-stage__intro">
              <p className="map-stage__eyebrow">{lens.label}</p>
              <h2 id={titleId} className="map-stage__title">
                {diagram.title}
              </h2>
              <p id={summaryId} className="map-stage__summary">
                {lens.tagline}
              </p>
            </div>

            <div className="map-stage__canvas" key={diagram.id}>
              <MermaidDiagram
                chart={diagram.chart}
                labelledBy={titleId}
                describedBy={summaryId}
                exportBasename={diagram.id}
                compactToolbar
              />
            </div>

            <ul className="map-stage__legend" aria-label="Diagram legend">
              <li className="map-stage__legend-item">
                <span className="map-stage__swatch map-stage__swatch--solid" aria-hidden="true" />
                Solid — catalog, data, or authority
              </li>
              <li className="map-stage__legend-item">
                <span className="map-stage__swatch map-stage__swatch--dashed" aria-hidden="true" />
                Dashed — optional, gated, or async
              </li>
            </ul>
          </main>

          {!glossaryOpen ? (
            <DetailPanel diagram={diagram} onOpenGlossary={() => updateRoute({ panel: "glossary" })} />
          ) : null}

          <GlossaryPanel
            open={glossaryOpen}
            activeLens={route.lens}
            query={route.glossaryQuery}
            onQueryChange={(glossaryQuery) => updateRoute({ glossaryQuery })}
            onClose={() => updateRoute({ panel: "map", glossaryQuery: "" })}
            onSelectLens={selectLens}
          />
        </div>
      </div>
    </div>
  );
}
