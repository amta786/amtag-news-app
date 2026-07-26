import { formatRelativeTime } from '../utils/formatDate';

export function ArticleCard({ article, isBookmarked, onToggleBookmark, onClick }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.(article.url);
    }
  };

  return (
    <article className="article-card" tabIndex={0} onKeyDown={handleKeyDown} role="article">
      {article.image && (
        <img
          src={article.image}
          alt=""
          className="article-image"
          loading="lazy"
        />
      )}
      <div className="article-content">
        <div className="article-meta">
          <span className="article-source">{article.source?.name || 'Unknown'}</span>
          <span aria-hidden="true">·</span>
          <time className="article-time" dateTime={article.publishedAt}>
            {formatRelativeTime(article.publishedAt)}
          </time>
        </div>
        <h2 className="article-title">
          <a href={article.url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
            {article.title}
          </a>
        </h2>
        {article.description && (
          <p className="article-description">{article.description}</p>
        )}
        <footer className="article-footer">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="article-link"
            onClick={(e) => e.stopPropagation()}
          >
            Read more
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
          <button
            className={`bookmark-btn ${isBookmarked ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark?.(article);
            }}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
            aria-pressed={isBookmarked}
          >
            <svg viewBox="0 0 24 24" fill={isBookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </button>
        </footer>
      </div>
    </article>
  );
}