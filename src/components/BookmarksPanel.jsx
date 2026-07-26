import { formatRelativeTime } from '../utils/formatDate';

export function BookmarksPanel({
  bookmarks,
  isOpen,
  onClose,
  onRemove,
}) {
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="bookmarks-overlay open"
        onClick={handleOverlayClick}
        aria-hidden="true"
      />
      <aside
        id="bookmarks-panel"
        className="bookmarks-panel open"
        role="complementary"
        aria-label="Bookmarked articles"
        onKeyDown={handleKeyDown}
      >
        <div className="bookmarks-header">
          <h2 className="bookmarks-title">Saved Articles</h2>
          <button
            className="bookmarks-close"
            onClick={onClose}
            aria-label="Close bookmarks panel"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="bookmarks-list" role="list">
          {bookmarks.length === 0 ? (
            <div className="bookmarks-empty">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
              <p>No bookmarks yet</p>
              <p style={{ fontSize: '0.875rem', marginTop: '4px' }}>
                Click the bookmark icon on any article to save it here
              </p>
            </div>
          ) : (
            bookmarks.map((article) => (
              <div key={article.url} className="bookmark-item" role="listitem">
                {article.image && (
                  <img
                    src={article.image}
                    alt=""
                    className="bookmark-image"
                    loading="lazy"
                  />
                )}
                <div className="bookmark-content">
                  <h3 className="bookmark-title">
                    <a href={article.url} target="_blank" rel="noopener noreferrer">
                      {article.title}
                    </a>
                  </h3>
                  <div className="bookmark-meta">
                    <span>{article.source?.name || 'Unknown'}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={article.publishedAt}>
                      {formatRelativeTime(article.publishedAt)}
                    </time>
                    {article.bookmarkedAt && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Saved {formatRelativeTime(new Date(article.bookmarkedAt).toISOString())}</span>
                      </>
                    )}
                  </div>
                </div>
                <button
                  className="bookmark-remove"
                  onClick={() => onRemove(article.url)}
                  aria-label={`Remove "${article.title}" from bookmarks`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  );
}