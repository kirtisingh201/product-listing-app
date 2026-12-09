import { useEffect, useRef, useState } from 'react';
import { SearchIcon } from './Icons';
import { ListSkeleton } from './Skeleton';

function PriceRange({ min, max, onApply }) {
  const [v, setV] = useState({ min, max });
  useEffect(() => setV({ min, max }), [min, max]); // sync with URL

  const invalid = v.min !== '' && v.max !== '' && +v.min > +v.max;
  const changed = v.min !== min || v.max !== max;

  const applyRef = useRef(onApply);
  applyRef.current = onApply; // latest handler without restarting the timer

  // Auto-apply 500ms after typing stops
  useEffect(() => {
    if (!changed || invalid) return;
    const t = setTimeout(() => applyRef.current(v), 500);
    return () => clearTimeout(t);
  }, [v, changed, invalid]);

  const field = (key, label) => (
    <input
      type="number" min="0" placeholder={label} aria-label={`${label} price`}
      value={v[key]} onChange={(e) => setV({ ...v, [key]: e.target.value })}
    />
  );

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (!invalid) onApply(v); }}>
      <div className="price-inputs">{field('min', 'Min')}{field('max', 'Max')}</div>
      {invalid && <p className="hint">Min should be less than Max</p>}
      <button className="btn-primary" disabled={invalid}>Apply</button>
    </form>
  );
}

const LIMIT = 6;

// First 6 options + checked ones, with "Show more"
function CheckList({ items, isChecked, onToggle, expandAll }) {
  const [open, setOpen] = useState(false);
  const showAll = open || expandAll || items.length <= LIMIT;
  const shown = showAll ? items : items.filter((it, i) => i < LIMIT || isChecked(it.value));

  return (
    <>
      <ul className={`check-list ${showAll && items.length > LIMIT ? 'scroll' : ''}`}>
        {shown.map(({ value, label }) => (
          <li key={value}>
            <label>
              <input type="checkbox" checked={isChecked(value)} onChange={() => onToggle(value)} /> {label}
            </label>
          </li>
        ))}
      </ul>
      {!expandAll && items.length > LIMIT && (
        <button className="link show-more" onClick={() => setOpen(!open)}>
          {open ? 'Show less' : `Show more (${items.length - shown.length})`}
        </button>
      )}
    </>
  );
}

export default function Filters({ filters, update, categories, brands, brandsLoading }) {
  const [term, setTerm] = useState(''); // narrows option lists
  const match = (s) => s.toLowerCase().includes(term.trim().toLowerCase());

  // Checked options always stay visible so they can be unchecked
  const categoryItems = (categories.data ?? [])
    .map((c) => ({ value: c.slug, label: c.name }))
    .filter((c) => match(c.label) || filters.category === c.value);
  const brandItems = [...new Set([...brands, ...filters.brands])]
    .filter((b) => match(b) || filters.brands.includes(b))
    .map((b) => ({ value: b, label: b }));

  // Single category; clicking it again clears it
  const toggleCategory = (slug) => update({ category: filters.category === slug ? '' : slug, brands: [] });
  const toggleBrand = (b) =>
    update({ brands: filters.brands.includes(b) ? filters.brands.filter((x) => x !== b) : [...filters.brands, b] });

  return (
    <aside className="filters">
      <div className="side-search">
        <SearchIcon size={17} />
        <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search..." aria-label="Search filter options" />
        {term && <button type="button" className="clear-btn" onClick={() => setTerm('')} aria-label="Clear filter search">✕</button>}
      </div>

      <section>
        <h4>Categories</h4>
        {categories.loading ? <ListSkeleton /> : categories.error ? (
          <p className="hint">Couldn’t load categories. <button className="link" onClick={categories.retry}>Retry</button></p>
        ) : categoryItems.length ? (
          <CheckList items={categoryItems} isChecked={(v) => filters.category === v} onToggle={toggleCategory} expandAll={!!term} />
        ) : <p className="muted">No match</p>}
      </section>

      <section>
        <h4>Price Range</h4>
        <PriceRange min={filters.min} max={filters.max} onApply={({ min, max }) => update({ min, max })} />
      </section>

      <section>
        <h4>Brands</h4>
        {brandsLoading ? <ListSkeleton /> : brandItems.length ? (
          <CheckList items={brandItems} isChecked={(v) => filters.brands.includes(v)} onToggle={toggleBrand} expandAll={!!term} />
        ) : <p className="muted">No brands available</p>}
      </section>
    </aside>
  );
}
