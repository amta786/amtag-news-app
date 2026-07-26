export function LoadingSpinner() {
  return (
    <div className="loading-spinner" role="status" aria-label="Loading articles">
      <div className="spinner" />
      <span className="sr-only">Loading articles...</span>
    </div>
  );
}