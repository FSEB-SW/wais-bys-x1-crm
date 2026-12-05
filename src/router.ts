import { useEffect, useState } from 'react';

/** Rota pelo hash (#/leads, #/leads/12): roda em qualquer servidor estático, sem configuração. */
export function useRoute(): string[] {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return hash.replace(/^#\/?/, '').split('/').filter(Boolean);
}

export function go(path: string): void {
  window.location.hash = path.startsWith('/') ? path : `/${path}`;
}
