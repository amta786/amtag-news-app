import { useState, useEffect, useCallback } from 'react';
import { fetchTopHeadlines } from '../api/gnews';

const CATEGORIES = ['general', 'technology', 'sports', 'business', 'entertainment', 'health', 'science'];

export function useArticles(initialCategory = 'general') {
  const [category, setCategory] = useState(initialCategory);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchArticles = useCallback(async (cat) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTopHeadlines({ category: cat, max: 20 });
      setArticles(data.articles || []);
    } catch (err) {
      setError(err.message);
      setArticles([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles(category);
  }, [category, fetchArticles]);

  const refetch = useCallback(() => fetchArticles(category), [category, fetchArticles]);

  return {
    articles,
    loading,
    error,
    category,
    setCategory,
    categories: CATEGORIES,
    refetch,
  };
}