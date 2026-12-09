import { useEffect, useState } from 'react';

// Fetches on deps change; ignores stale results
export function useFetch(fn, deps) {
  const [attempt, setAttempt] = useState(0);
  const key = JSON.stringify([...deps, attempt]);
  const [state, setState] = useState({ key: null, data: null, error: null });

  useEffect(() => {
    let active = true;
    fn()
      .then((data) => active && setState({ key, data, error: null }))
      .catch((e) => active && setState({ key, data: null, error: e.message }));
    return () => { active = false; };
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
