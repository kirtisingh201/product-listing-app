import { useState } from 'react';

const FALLBACK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="1.5"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/></svg>'
  );

// Image with loading placeholder and fallback on error
export default function ProductImage({ src, alt, className = '', ...rest }) {
  const [state, setState] = useState(src ? 'loading' : 'error');
  return (
    <img
      {...rest}
      src={state === 'error' ? FALLBACK : src}
      alt={alt}
      className={`${className} img-${state}`}
      onLoad={() => state !== 'error' && setState('ok')}
      onError={() => setState('error')}
    />
  );
}
