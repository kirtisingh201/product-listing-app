export default function Pagination({ page, total, onChange }) {
  if (total <= 1) return null;
  // Up to 5 page numbers around current page
  const start = Math.max(1, Math.min(page - 2, total - 4));
  const pages = Array.from({ length: Math.min(5, total) }, (_, i) => start + i);

  return (
    <nav className="pagination" aria-label="Pagination">
      <button className="btn" disabled={page === 1} onClick={() => onChange(page - 1)}>← Previous</button>
      {pages.map((n) => (
        <button
          key={n}
          className={`btn ${n === page ? 'active' : ''}`}
          aria-current={n === page ? 'page' : undefined}
          onClick={() => onChange(n)}
        >
          {n}
        </button>
      ))}
      <button className="btn" disabled={page === total} onClick={() => onChange(page + 1)}>Next →</button>
    </nav>
  );
}
