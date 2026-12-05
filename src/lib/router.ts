import { useEffect, useState } from 'react';
import { isPieceCount, type PieceCount } from './puzzle';

export type Route =
  | { name: 'home' }
  | { name: 'stories' }
  | { name: 'play'; id: string; pieces: PieceCount }
  | { name: 'parents' };

export function parseHash(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'stories') return { name: 'stories' };
  if (parts[0] === 'parents') return { name: 'parents' };
  if (parts[0] === 'play' && parts[1]) {
    const n = Number(parts[2]);
    return { name: 'play', id: parts[1], pieces: isPieceCount(n) ? n : 6 };
  }
  return { name: 'home' };
}

export const paths = {
  home: '#/',
  stories: '#/stories',
  parents: '#/parents',
  play: (id: string, pieces: number) => `#/play/${id}/${pieces}`,
};

export function navigate(path: string, opts?: { replace?: boolean }) {
  if (opts?.replace) {
    history.replaceState(null, '', path);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    location.hash = path;
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
