import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'news-bookmarks';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
    } catch (err) {
      console.error('Failed to save bookmarks:', err);
    }
  }, [bookmarks]);

  const isBookmarked = useCallback((url) => {
    return bookmarks.some((b) => b.url === url);
  }, [bookmarks]);

  const toggleBookmark = useCallback((article) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.url === article.url);
      if (exists) {
        return prev.filter((b) => b.url !== article.url);
      }
      return [{ ...article, bookmarkedAt: Date.now() }, ...prev];
    });
  }, []);

  const removeBookmark = useCallback((url) => {
    setBookmarks((prev) => prev.filter((b) => b.url !== url));
  }, []);

  const clearBookmarks = useCallback(() => {
    setBookmarks([]);
  }, []);

  return {
    bookmarks,
    isBookmarked,
    toggleBookmark,
    removeBookmark,
    clearBookmarks,
    count: bookmarks.length,
  };
}