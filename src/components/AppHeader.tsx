import { TECHNICAL_APP_URL } from "../config/links";

type Props = {
  onOpenGlossary: () => void;
};

export function AppHeader({ onOpenGlossary }: Props) {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <span className="app-header__eyebrow uin-pill">JCS</span>
        <h1 className="app-header__title">Ecosystem Map</h1>
      </div>

      <p className="app-header__subtitle">
        The comprehensive JCS system as a single visual — brands, spine, data, and live media.
      </p>

      <nav className="app-header__actions" aria-label="App actions">
        <button type="button" className="app-header__btn" onClick={onOpenGlossary}>
          Glossary
        </button>
        <a className="app-header__btn app-header__btn--ghost" href={TECHNICAL_APP_URL} target="_blank" rel="noreferrer">
          Full technical docs
        </a>
      </nav>
    </header>
  );
}
