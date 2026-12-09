import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { CartIcon, MenuIcon, ProfileIcon, SearchIcon, UserIcon } from './Icons';

export default function Header({ onMenu, listSearch = '', resetKey }) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const urlQ = params.get('q') ?? '';
  const [q, setQ] = useState(urlQ);
  useEffect(() => setQ(urlQ), [urlQ, resetKey]);

  // Search goes to the listing, keeping its filters
  const submit = (e) => {
    e.preventDefault();
    const next = new URLSearchParams(pathname === '/' ? params : listSearch);
    q.trim() ? next.set('q', q.trim()) : next.delete('q');
    next.delete('page');
    navigate(`/?${next}`, { replace: pathname === '/' });
  };

  return (
    <header className="topbar">
      <button className="icon-btn" onClick={onMenu} aria-label="Toggle filters"><MenuIcon /></button>
      <form className="top-search" onSubmit={submit} role="search">
        <SearchIcon size={20} weight={2.2} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." aria-label="Search products" />
      </form>
      <div className="top-icons">
        <span title="Cart"><CartIcon /></span>
        <span title="Profile"><ProfileIcon /></span>
        <span title="Account"><UserIcon /></span>
      </div>
    </header>
  );
}
