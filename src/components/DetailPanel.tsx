import { diagramOutlineBullets } from "../architecture/glossary";
import type { ArchitectureDiagram } from "../architecture/diagramSource";

type Props = {
  diagram: ArchitectureDiagram;
  tagline: string;
  onOpenGlossary: () => void;
};

export function DetailPanel({ diagram, tagline, onOpenGlossary }: Props) {
  const bullets = diagramOutlineBullets(diagram.id);

  return (
    <aside className="detail-panel" aria-labelledby="detail-panel-title">
      <header className="detail-panel__header">
        <p className="detail-panel__eyebrow">Active view</p>
        <h2 id="detail-panel-title" className="detail-panel__title">
          {diagram.title}
        </h2>
        <p className="detail-panel__tagline">{tagline}</p>
      </header>

      <section className="detail-panel__section" aria-labelledby="connections-heading">
        <h3 id="connections-heading" className="detail-panel__heading">
          How it connects
        </h3>
        <ul className="detail-panel__list">
          {bullets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <footer className="detail-panel__footer">
        <button type="button" className="detail-panel__link-btn" onClick={onOpenGlossary}>
          Browse glossary
        </button>
      </footer>
    </aside>
  );
}
