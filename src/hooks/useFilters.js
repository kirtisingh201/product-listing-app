import { useSearchParams } from 'react-router-dom';

// Filters are stored in URL params
const num = (v) => (v && Number.isFinite(+v) ? v : ''); // ignore invalid prices

const parse = (p) => ({
  q: p.get('q') ?? '',
  category: p.get('category') ?? '',
  brands: p.getAll('brand'),
  min: num(p.get('min')),
  max: num(p.get('max')),
  page: Math.max(1, Math.floor(Number(p.get('page'))) || 1),
});

const toParams = (f) => {
  const p = new URLSearchParams();
  if (f.q) p.set('q', f.q);
  if (f.category) p.set('category', f.category);
  f.brands.forEach((b) => p.append('brand', b));
  if (f.min !== '') p.set('min', f.min);
  if (f.max !== '') p.set('max', f.max);
  if (f.page > 1) p.set('page', f.page);
  return p;
};

export function useFilters() {
  const [params, setParams] = useSearchParams();
  // Filter change resets page to 1
  const update = (patch) =>
    setParams((prev) => toParams({ ...parse(prev), page: 1, ...patch }), { replace: true });
  return [parse(params), update];
}
