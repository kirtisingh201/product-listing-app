import { useEffect, useState } from 'react';

// Fetches on deps change; aborts stale requests
export function useFetch(fn, deps) {
  const [attempt, setAttempt] = useState(0);
  const key = JSON.stringify([...deps, attempt]);
  const [state, setState] = useState({ key: null, data: null, error: null });

  useEffect(() => {
    const ctrl = new AbortController();
    fn(ctrl.signal)
      .then((data) => setState({ key, data, error: null }))
      .catch((e) => {
        if (e.name !== 'AbortError') setState({ key, data: null, error: e.message });
      });
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Result belongs to older deps → still loading
  const done = state.key === key;
  return {
    data: done ? state.data : null,
    error: done ? state.error : null,
    loading: !done,
    retry: () => setAttempt((n) => n + 1),
  };
}
