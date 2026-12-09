import { useEffect, useLayoutEffect, useRef } from 'react';
import { useNavigationType } from 'react-router-dom';
import { api, NOT_FOUND } from '../api';
import { useFetch } from '../hooks/useFetch';
import { useFilters } from '../hooks/useFilters';
import Filters from '../components/Filters';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import { SearchIcon } from '../components/Icons';
import { ErrorBox, Empty } from '../components/Status';
import { Bone, GridSkeleton } from '../components/Skeleton';

const PAGE_SIZE = 8; // 2 rows × 4 cards
let savedScroll = 0; // listing scroll position, restored on Back

export default function ProductList({ showFilters, isMobile, onCloseFilters, resetKey, onClear }) {
  const [f, update] = useFilters();
  const navType = useNavigationType();
  const categories = useFetch(api.categories, []);
  const products = useFetch(() => api.products(f.category), [f.category]);

  const ready = !products.loading && !products.error;
  const all = ready ? products.data?.products ?? [] : [];
  const brands = [...new Set(all.map((p) => p.brand).filter(Boolean))].sort();
  const q = f.q.toLowerCase();
  const filtered = all.filter(
    (p) =>
      (!q || p.title.toLowerCase().includes(q)) &&
      (!f.brands.length || f.brands.includes(p.brand)) &&
      (f.min === '' || p.price >= +f.min) &&
      (f.max === '' || p.price <= +f.max)
  );

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const page = Math.min(f.page, Math.max(totalPages, 1));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const hasFilters = f.q || f.category || f.brands.length || f.min || f.max;

  // Lock scroll while drawer is open
  const drawerOpen = isMobile && showFilters;
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  useLayoutEffect(() => {
    savedScroll = window.scrollY; // fresh value even if no scroll happens
    const onScroll = () => { savedScroll = window.scrollY; };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Restore scroll once, on Back
  const restoreTo = useRef(navType === 'POP' ? savedScroll : 0);
  useEffect(() => {
    if (ready && restoreTo.current) {
      window.scrollTo(0, restoreTo.current);
      restoreTo.current = 0;
    }
  }, [ready]);

  const clearAll = () => {
    update({ q: '', category: '', brands: [], min: '', max: '' });
    onClear();
  };

  // key remounts Filters on Clear all → unapplied inputs reset
  const filtersEl = (
    <Filters
      key={resetKey} filters={f} update={update} categories={categories} brands={brands}
      brandsLoading={products.loading}
    />
  );

  const goTo = (n) => {
    update({ page: n });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`listing ${showFilters && !isMobile ? '' : 'no-filters'}`}>
      {isMobile ? (
        // Mobile filter drawer
        <>
          <div className={`backdrop ${showFilters ? 'open' : ''}`} onClick={onCloseFilters} aria-hidden="true" />
          <div className={`drawer ${showFilters ? 'open' : ''}`} role="dialog" aria-label="Filters" aria-hidden={!showFilters} inert={!showFilters}>
            <div className="drawer-head">
              <h3>Filters</h3>
              <button className="icon-btn close" onClick={onCloseFilters} aria-label="Close filters">✕</button>
            </div>
            {filtersEl}
            <div className="drawer-foot">
              <button className="btn-primary" onClick={onCloseFilters}>
                {ready ? `Show ${filtered.length} results` : 'Show results'}
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="side-wrap" aria-hidden={!showFilters} inert={!showFilters}>{filtersEl}</div>
      )}
      <main className="results">
        <div className="results-head">
          <h2><SearchIcon size={20} weight={2.8} /> Filters</h2>
          {ready ? <span className="muted">{filtered.length} products</span> : products.loading && <Bone w="5rem" h=".8rem" />}
          {hasFilters && (
            <button className="link" onClick={clearAll}>
              Clear all
            </button>
          )}
        </div>

        {products.loading ? <GridSkeleton count={PAGE_SIZE} /> :
         products.error === NOT_FOUND ? (
           <Empty>No products found for this category. <button className="link" onClick={clearAll}>Clear all</button></Empty>
         ) :
         products.error ? <ErrorBox message={products.error} onRetry={products.retry} /> :
         filtered.length === 0 ? <Empty>No products match these filters.</Empty> : (
          <>
            <div className="grid">{visible.map((p) => <ProductCard key={p.id} product={p} />)}</div>
            <Pagination page={page} total={totalPages} onChange={goTo} />
          </>
        )}
      </main>
    </div>
  );
}
