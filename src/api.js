const BASE = 'https://dummyjson.com';
const LIST_FIELDS = 'title,price,rating,thumbnail,brand,category';
const cache = new Map(); // path → response data
export const NOT_FOUND = 'Not found';

async function request(path, signal) {
  if (cache.has(path)) return cache.get(path);
  const res = await fetch(BASE + path, { signal });
  if (res.status === 404) throw new Error(NOT_FOUND);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  const data = await res.json();
  cache.set(path, data);
  return data;
}

export const api = {
  categories: (signal) => request('/products/categories', signal),
  // limit=0 fetches all; price/brand filtered client-side
  products: (category, signal) =>
    request(
      `${category ? `/products/category/${encodeURIComponent(category)}` : '/products'}?limit=0&select=${LIST_FIELDS}`,
      signal
    ),
  product: (id, signal) => request(`/products/${encodeURIComponent(id)}`, signal),
};
