# NewsWave - Latest News App

A modern news website built with React + Vite that fetches latest articles from GNews API with category filtering, search, and bookmark functionality.

## Features

- 📰 **Latest News**: Fetch top headlines from GNews API
- 🏷️ **Category Filtering**: Browse by Technology, Sports, Business, Entertainment, Health, Science, General
- 🔍 **Real-time Search**: Search articles by keyword with debounced filtering
- 🔖 **Bookmarks**: Save articles for later (persisted in localStorage)
- 🌓 **Dark Mode**: Automatic dark/light theme based on system preference
- 📱 **Responsive**: Works on mobile, tablet, and desktop
- ♿ **Accessible**: Keyboard navigation, ARIA labels, focus management

## Setup

1. **Get a free API key** from [GNews.io](https://gnews.io) (100 requests/day on free tier)

2. **Create environment file**:
   ```bash
   cp .env.example .env
   ```

3. **Add your API key** to `.env`:
   ```
   VITE_GNEWS_API_KEY=your_actual_api_key_here
   ```

4. **Install dependencies**:
   ```bash
   npm install
   ```

5. **Start development server**:
   ```bash
   npm run dev
   ```

6. **Build for production**:
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── api/
│   └── gnews.js          # GNews API client with caching
├── components/
│   ├── Header.jsx        # Navigation, category tabs, search
│   ├── ArticleCard.jsx   # Individual article display
│   ├── ArticleGrid.jsx   # Grid of articles
│   ├── BookmarksPanel.jsx # Slide-out bookmarks panel
│   └── LoadingSpinner.jsx
├── hooks/
│   ├── useArticles.js    # Fetch & cache articles by category
│   ├── useSearch.js      # Debounced search filtering
│   └── useBookmarks.js   # localStorage bookmark management
├── utils/
│   └── formatDate.js     # Relative time formatting
├── styles/
│   ├── variables.css     # CSS custom properties
│   ├── global.css        # Reset & base styles
│   └── components.css    # Component-specific styles
├── App.jsx               # Main app composition
└── main.jsx              # Entry point
```

## API

Uses [GNews API](https://gnews.io/docs) - `top-headlines` endpoint with:
- Category filtering
- Keyword search
- Language: English
- Max 20 articles per request

## Caching

- In-memory cache with 5-minute TTL
- Automatic fallback to stale cache on rate limit (429)
- No external dependencies for caching

## Bookmarks

Stored in `localStorage` under key `news-bookmarks`. Persists across sessions.

## License

MIT