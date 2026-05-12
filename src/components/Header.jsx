function Header({ searchQuery, onSearchChange, navigate }) {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__brand" onClick={() => navigate("#/")} role="button">
          <div className="header__logo">
            <span className="logo-dot" />
            <span className="logo-dot" />
            <span className="logo-dot" />
          </div>
          <span className="header__wordmark">Inkwell</span>
        </div>

        <div className="header__search-wrap">
          <div className="search-box">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Search posts, authors, topics…"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search posts"
            />
            {searchQuery && (
              <button className="search-clear" onClick={() => onSearchChange("")} aria-label="Clear search">
                ×
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
