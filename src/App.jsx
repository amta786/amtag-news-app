import { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ArticleGrid } from './components/ArticleGrid';
import { BookmarksPanel } from './components/BookmarksPanel';
import { useArticles } from './hooks/useArticles';
import { useSearch } from './hooks/useSearch';
import { useBookmarks } from './hooks/useBookmarks';

function App() {
  const {
    articles: allArticles,
    loading,
    error,
    category,
    setCategory,
    categories,
    refetch,
  } = useArticles('general');

  const {
    query,
    setQuery,
    filteredArticles,
    hasResults,
  } = useSearch(allArticles);

  const {
    bookmarks,
    isBookmarked,
    toggleBookmark,
    removeBookmark,
    count: bookmarksCount,
  } = useBookmarks();

  const [bookmarksOpen, setBookmarksOpen] = useState(false);

  const handleSearchSubmit = useCallback((searchQuery) => {
    // Search is handled client-side via useSearch hook
    // This is called when user presses Enter in search box
  }, []);

  const handleCategoryChange = useCallback((newCategory) => {
    setCategory(newCategory);
    setQuery(''); // Clear search when changing category
  }, [setCategory]);

  const handleSearchChange = useCallback((searchQuery) => {
    setQuery(searchQuery);
  }, [setQuery]);

  const handleBookmarksToggle = useCallback(() => {
    setBookmarksOpen((prev) => !prev);
  }, []);

  const handleCloseBookmarks = useCallback(() => {
    setBookmarksOpen(false);
  }, []);

  // Close bookmarks panel on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && bookmarksOpen) {
        setBookmarksOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [bookmarksOpen]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header
        category={category}
        onCategoryChange={handleCategoryChange}
        searchQuery={query}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        bookmarksCount={bookmarksCount}
        onBookmarksToggle={handleBookmarksToggle}
        bookmarksOpen={bookmarksOpen}
      />

      <main style={{ flex: 1 }}>
        <ArticleGrid
          articles={filteredArticles}
          loading={loading}
          error={error}
          onRetry={refetch}
          isBookmarked={isBookmarked}
          onToggleBookmark={toggleBookmark}
        />
      </main>

      <BookmarksPanel
        bookmarks={bookmarks}
        isOpen={bookmarksOpen}
        onClose={handleCloseBookmarks}
        onRemove={removeBookmark}
      />
    </div>
  );
}

export default App;