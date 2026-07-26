import { ArticleCard } from './ArticleCard';
import { LoadingSpinner } from './LoadingSpinner';

export function ArticleGrid({ articles, loading, error, onRetry, isBookmarked, onToggleBookmark }) {
  if (loading && articles.length === 0) {
    return <LoadingSpinner />;
  }

  if (error && articles.length === 0) {
    return (
      <div className="error-state" role="alert">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <p className="error-message">{error}</p>
        <button className="retry-btn" onClick={onRetry}>Try again</button>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="error-state" role="status">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <p className="error-message">No articles found. Try a different category or search term.</p>
      </div>
    );
  }

  return (
    <div className="article-grid" role="list" aria-label="News articles">
      {articles.map((article) => (
        <ArticleCard
          key={article.url}
          article={article}
          isBookmarked={isBookmarked(article.url)}
          onToggleBookmark={onToggleBookmark}
        />
      ))}
    </div>
  );
}