// Inline SVG icons
const Svg = ({ children, size = 18, weight = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const MenuIcon = () => <Svg size={28} weight={2.4}><path d="M3.5 6h17M3.5 12h17M3.5 18h17" /></Svg>;
export const SearchIcon = ({ size, weight }) => (
  <Svg size={size} weight={weight}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Svg>
);
// Filled top-bar icons
const Fill = ({ children }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{children}</svg>
);
export const CartIcon = () => (
  <Fill><path d="M1 3h3.2l.7 3H22l-2.4 9H7.2L4.3 4.6 3.9 5H1zM8 18.5a2 2 0 1 1 0 .01zm10 0a2 2 0 1 1 0 .01z" /></Fill>
);
export const ProfileIcon = () => (
  <Fill><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm0 14a8 8 0 0 1-6-2.7c.9-1.9 3.3-3.3 6-3.3s5.1 1.4 6 3.3A8 8 0 0 1 12 20z" /></Fill>
);
export const UserIcon = () => (
  <Fill><circle cx="12" cy="7" r="4.5" /><path d="M3 21c0-4.4 4-7 9-7s9 2.6 9 7z" /></Fill>
);
