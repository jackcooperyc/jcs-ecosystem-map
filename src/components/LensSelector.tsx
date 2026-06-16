import { useCallback, useRef, type KeyboardEvent } from "react";
import type { EcosystemLens } from "../architecture/lenses";

type Props = {
  lenses: EcosystemLens[];
  activeLensId: string;
  panelId: string;
  onSelect: (lensId: EcosystemLens["id"]) => void;
};

export function LensSelector({ lenses, activeLensId, panelId, onSelect }: Props) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(lenses.length - 1, index));
    tabRefs.current[clamped]?.focus();
  }, [lenses.length]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = lenses.length - 1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = index === last ? 0 : index + 1;
      onSelect(lenses[next].id);
      focusTab(next);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = index === 0 ? last : index - 1;
      onSelect(lenses[next].id);
      focusTab(next);
    } else if (event.key === "Home") {
      event.preventDefault();
      onSelect(lenses[0].id);
      focusTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      onSelect(lenses[last].id);
      focusTab(last);
    }
  };

  return (
    <nav className="lens-bar" aria-label="Ecosystem lenses">
      <div className="app-chrome__inner">
        <div className="lens-bar__track" role="tablist" aria-orientation="horizontal">
          {lenses.map((lens, index) => {
            const selected = lens.id === activeLensId;
            return (
              <button
                key={lens.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${lens.id}`}
                className={`lens-bar__item ${selected ? "lens-bar__item--active" : ""}`}
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => onSelect(lens.id)}
                onKeyDown={(e) => onKeyDown(e, index)}
              >
                {lens.label}
              </button>
            );
          })}
        </div>
        <p className="lens-bar__hint">Use arrow keys to switch lenses. Diagram updates instantly.</p>
      </div>
    </nav>
  );
}
