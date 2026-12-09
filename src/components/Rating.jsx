export default function Rating({ value }) {
  const v = Math.min(5, Math.max(0, Number(value) || 0));
  const full = Math.round(v);
  return (
    <span className="rating" aria-label={`Rated ${v} out of 5`}>
      <span className="stars">{'★'.repeat(full)}{'☆'.repeat(5 - full)}</span>
      <span className="muted">({v.toFixed(1)})</span>
    </span>
  );
}
