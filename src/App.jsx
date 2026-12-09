import { useEffect, useRef, useState } from 'react';
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';

const MOBILE = '(max-width: 768px)';

// True on small screens (filters become a drawer)
function useIsMobile() {
  const [mobile, setMobile] = useState(() => window.matchMedia(MOBILE).matches);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE);
    const onChange = (e) => setMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return mobile;
}

export default function App() {
  const isMobile = useIsMobile();
  const [showFilters, setShowFilters] = useState(!isMobile);
  useEffect(() => setShowFilters(!isMobile), [isMobile]);

  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const listSearch = useRef('');
  const [clearCount, setClearCount] = useState(0); // bumps on "Clear all"
  if (pathname === '/') listSearch.current = search; // last listing filters

  // Hamburger: toggle filters, or open listing (with its filters) from detail page
  const onMenu = () =>
    pathname === '/' ? setShowFilters((s) => !s) : (setShowFilters(true), navigate(`/${listSearch.current}`));

  return (
    <div className="shell">
      <Header onMenu={onMenu} listSearch={listSearch.current} resetKey={clearCount} />
      <Routes>
        <Route
          path="/"
          element={
            <ProductList
              showFilters={showFilters} isMobile={isMobile} onCloseFilters={() => setShowFilters(false)}
              resetKey={clearCount} onClear={() => setClearCount((n) => n + 1)}
            />
          }
        />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="*" element={<p className="status">Page not found. <Link to="/">Go home</Link></p>} />
      </Routes>
    </div>
  );
}
