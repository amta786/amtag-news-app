// GNews API client with in-memory caching
const BASE_URL = 'https://gnews.io/api/v4';
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

const cache = new Map();

function getCacheKey(endpoint, params) {
  const sortedParams = Object.keys(params).sort().map(k => `${k}=${params[k]}`).join('&');
  return `${endpoint}?${sortedParams}`;
}

async function fetchWithCache(endpoint, params) {
  const key = getCacheKey(endpoint, params);
  const cached = cache.get(key);

  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  const apiKey = import.meta.env.VITE_GNEWS_API_KEY;
  if (!apiKey) {
    throw new Error('GNews API key not configured. Please add VITE_GNEWS_API_KEY to your .env file.');
  }

  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.append('apikey', apiKey);
  Object.entries(params).forEach(([k, v]) => url.searchParams.append(k, v));

  const response = await fetch(url.toString());

  if (response.status === 429) {
    // Rate limited - return cached data if available, even if stale
    if (cached) {
      console.warn('Rate limited, returning stale cache');
      return cached.data;
    }
    throw new Error('Rate limit exceeded. Please try again later.');
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `API error: ${response.status}`);
  }

  const data = await response.json();
  cache.set(key, { data, timestamp: Date.now() });
  return data;
}

export async function fetchTopHeadlines({ category = 'general', q, lang = 'en', max = 20 } = {}) {
  const params = { category, lang, max: String(max) };
  if (q) params.q = q;
  return fetchWithCache('/top-headlines', params);
}

export async function fetchSearch({ q, lang = 'en', max = 20 } = {}) {
  if (!q) throw new Error('Search query required');
  return fetchWithCache('/search', { q, lang, max: String(max) });
}

export function clearCache() {
  cache.clear();
}