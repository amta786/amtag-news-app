import { useState, useEffect, useMemo } from 'react';

export function useSearch(articles, debounceMs = 300) {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), debounceMs);
    return () => clearTimeout(timer);
  }, [query, debounceMs]);

  const filteredArticles = useMemo(() => {
    if (!debouncedQuery.trim()) return articles;
    const lowerQuery = debouncedQuery.toLowerCase();
    return articles.filter((article) =>
      (article.title?.toLowerCase().includes(lowerQuery)) ||
      (article.description?.toLowerCase().includes(lowerQuery)) ||
      (article.source?.name?.toLowerCase().includes(lowerQuery))
    );
  }, [articles, debouncedQuery]);

  return {
    query,
    setQuery,
    filteredArticles,
    hasResults: filteredArticles.length > 0,
  };
}