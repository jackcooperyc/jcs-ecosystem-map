import { diagramOutlineBullets } from "../architecture/glossary";
import type { ArchitectureDiagram } from "../architecture/diagramSource";

type Props = {
  diagram: ArchitectureDiagram;
  onOpenGlossary: () => void;
};

export function DetailPanel({ diagram, onOpenGlossary }: Props) {
  const bullets = diagramOutlineBullets(diagram.id);

  return (
    <aside className="detail-panel" aria-labelledby="detail-panel-heading">
      <p className="detail-panel__eyebrow">Connections</p>
      <h2 id="detail-panel-heading" className="detail-panel__heading">
        How {diagram.title.toLowerCase()} fits
      </h2>
      <p className="detail-panel__lede">{diagram.summary}</p>

      <ol className="connection-list">
        {bullets.map((line, index) => (
          <li key={line} className="connection-card">
            <span className="connection-card__index" aria-hidden="true">
              {index + 1}
            </span>
            <p className="connection-card__text">{line}</p>
          </li>
        ))}
      </ol>

      <footer className="detail-panel__footer">
        <button type="button" className="detail-panel__link-btn" onClick={onOpenGlossary}>
          Browse ecosystem glossary
        </button>
      </footer>
    </aside>
  );
}
