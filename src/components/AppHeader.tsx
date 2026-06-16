import { TECHNICAL_APP_URL } from "../config/links";

type Props = {
  onOpenGlossary: () => void;
};

export function AppHeader({ onOpenGlossary }: Props) {
  return (
    <header className="app-header app-chrome__inner">
      <div className="app-header__brand">
        <div className="app-header__mark" aria-hidden="true">
          JCS
        </div>
        <div className="app-header__titles">
          <h1 className="app-header__title">Ecosystem Map</h1>
          <p className="app-header__subtitle">
            One visual system — brands, commerce spine, data model, and live media bridge.
          </p>
        </div>
      </div>

      <nav className="app-header__actions" aria-label="App actions">
        <button type="button" className="app-header__btn app-header__btn--primary" onClick={onOpenGlossary}>
          Glossary
        </button>
        <a
          className="app-header__btn app-header__btn--ghost"
          href={TECHNICAL_APP_URL}
          target="_blank"
          rel="noreferrer noopener"
        >
          Technical docs
        </a>
      </nav>
    </header>
  );
}
