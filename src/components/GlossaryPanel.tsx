import { useMemo } from "react";
import { GLOSSARY_ENTRIES, searchGlossary } from "../architecture/glossary";
import type { LensId } from "../architecture/lenses";

type Props = {
  open: boolean;
  activeLens: LensId;
  query: string;
  onQueryChange: (query: string) => void;
  onClose: () => void;
  onSelectLens: (lensId: LensId) => void;
};

export function GlossaryPanel({
  open,
  activeLens,
  query,
  onQueryChange,
  onClose,
  onSelectLens,
}: Props) {
  const results = useMemo(() => searchGlossary(query), [query]);

  if (!open) return null;

  return (
    <aside className="glossary-panel" aria-labelledby="glossary-title">
      <header className="glossary-panel__header">
        <div>
          <h2 id="glossary-title" className="glossary-panel__title">
            Glossary
          </h2>
          <p className="glossary-panel__lede">
            Key nodes in the JCS ecosystem. Select a term to jump to its lens.
          </p>
        </div>
        <button type="button" className="glossary-panel__close" onClick={onClose} aria-label="Close glossary">
          ×
        </button>
      </header>

      <label className="glossary-panel__search">
        <span className="visually-hidden">Search glossary</span>
        <input
          type="search"
          value={query}
          placeholder="Search brands, UIN, Shop…"
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </label>

      <ul className="glossary-panel__list">
        {(query ? results : GLOSSARY_ENTRIES).map((entry) => {
          const primaryLens = entry.lensIds[0] as LensId | undefined;
          const highlighted = entry.lensIds.includes(activeLens);
          return (
            <li key={entry.id} className={highlighted ? "glossary-panel__item--highlight" : undefined}>
              <button
                type="button"
                className="glossary-panel__item"
                onClick={() => {
                  if (primaryLens) onSelectLens(primaryLens);
                  onClose();
                }}
              >
                <span className="glossary-panel__term">{entry.term}</span>
                <span className="glossary-panel__summary">{entry.summary}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
