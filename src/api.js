const BASE = 'https://dummyjson.com';
const LIST_FIELDS = 'title,price,rating,thumbnail,brand,category';
const cache = new Map(); // path → promise, shared by all callers
export const NOT_FOUND = 'Not found';

async function load(path) {
  const res = await fetch(BASE + path);
  if (res.status === 404) throw new Error(NOT_FOUND);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

// One request per path; failed ones are dropped so Retry refetches
function request(path) {
  if (!cache.has(path)) cache.set(path, load(path).catch((e) => { cache.delete(path); throw e; }));
  return cache.get(path);
}

export const api = {
  categories: () => request('/products/categories'),
  // limit=0 fetches all; price/brand filtered client-side
  products: (category) =>
    request(`${category ? `/products/category/${encodeURIComponent(category)}` : '/products'}?limit=0&select=${LIST_FIELDS}`),
  product: (id) => request(`/products/${encodeURIComponent(id)}`),
};
