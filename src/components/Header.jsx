import { useState } from 'react';

const CATEGORY_LABELS = {
  general: 'General',
  technology: 'Technology',
  sports: 'Sports',
  business: 'Business',
  entertainment: 'Entertainment',
  health: 'Health',
  science: 'Science',
};

export function Header({
  category,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  bookmarksCount,
  onBookmarksToggle,
  bookmarksOpen,
}) {
  const [localQuery, setLocalQuery] = useState(searchQuery);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit(localQuery);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    setLocalQuery('');
    onSearchChange('');
    onSearchSubmit('');
  };

  return (
    <header className="header" role="banner">
      <a href="/" className="header-brand" aria-label="News App Home">
        📰 NewsWave
      </a>

      <div className="header-actions">
        <nav className="category-tabs" role="tablist" aria-label="News categories">
          {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
            <button
              key={value}
              role="tab"
              aria-selected={category === value}
              aria-controls={`panel-${value}`}
              id={`tab-${value}`}
              className={`category-tab ${category === value ? 'active' : ''}`}
              onClick={() => onCategoryChange(value)}
            >
              {label}
            </button>
          ))}
        </nav>

        <form className="search-form" onSubmit={handleSubmit} role="search">
          <label htmlFor="search-input" className="sr-only">Search articles</label>
          <input
            id="search-input"
            type="search"
            className="search-input"
            placeholder="Search articles..."
            value={localQuery}
            onChange={(e) => {
              setLocalQuery(e.target.value);
              onSearchChange(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                handleClear(e);
                e.target.blur();
              }
            }}
            autoComplete="off"
          />
          {localQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={handleClear}
              aria-label="Clear search"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </form>

        <button
          className={`bookmarks-toggle ${bookmarksOpen ? 'active' : ''}`}
          onClick={onBookmarksToggle}
          aria-label={bookmarksOpen ? 'Close bookmarks' : 'Open bookmarks'}
          aria-expanded={bookmarksOpen}
          aria-controls="bookmarks-panel"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
          <span>Bookmarks</span>
          {bookmarksCount > 0 && (
            <span className="bookmark-count" aria-live="polite">{bookmarksCount}</span>
          )}
        </button>
      </div>
    </header>
  );
}