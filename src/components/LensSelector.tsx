import type { EcosystemLens } from "../architecture/lenses";

type Props = {
  lenses: EcosystemLens[];
  activeLensId: string;
  onSelect: (lensId: EcosystemLens["id"]) => void;
};

export function LensSelector({ lenses, activeLensId, onSelect }: Props) {
  return (
    <div className="lens-bar" role="tablist" aria-label="Ecosystem lenses">
      {lenses.map((lens) => {
        const selected = lens.id === activeLensId;
        return (
          <button
            key={lens.id}
            type="button"
            role="tab"
            className={`lens-bar__item ${selected ? "lens-bar__item--active" : ""}`}
            aria-selected={selected}
            onClick={() => onSelect(lens.id)}
          >
            {lens.label}
          </button>
        );
      })}
    </div>
  );
}
