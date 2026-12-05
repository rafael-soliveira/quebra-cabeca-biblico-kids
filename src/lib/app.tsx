import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { PieceCount } from './puzzle';
import { buzz, playSfx, type Sfx } from './sound';
import { loadSaved, persist, type Saved } from './storage';

type AppApi = {
  saved: Saved;
  sfx: (name: Sfx) => void;
  vibrate: (ms?: number) => void;
  setSound: (on: boolean) => void;
  setVibration: (on: boolean) => void;
  setPieces: (n: PieceCount) => void;
  markCompleted: (storyId: string, pieces: number) => void;
  resetProgress: () => void;
};

const Ctx = createContext<AppApi | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Saved>(loadSaved);

  useEffect(() => persist(saved), [saved]);

  const sfx = useCallback((name: Sfx) => saved.sound && playSfx(name), [saved.sound]);
  const vibrate = useCallback((ms?: number) => saved.vibration && buzz(ms), [saved.vibration]);

  const api = useMemo<AppApi>(
    () => ({
      saved,
      sfx,
      vibrate,
      setSound: (sound) => setSaved((s) => ({ ...s, sound })),
      setVibration: (vibration) => setSaved((s) => ({ ...s, vibration })),
      setPieces: (pieces) => setSaved((s) => ({ ...s, pieces })),
      markCompleted: (id, pieces) =>
        setSaved((s) => {
          const done = s.completed[id] ?? [];
          if (done.includes(pieces)) return s;
          return { ...s, completed: { ...s.completed, [id]: [...done, pieces].sort((a, b) => a - b) } };
        }),
      resetProgress: () => setSaved((s) => ({ ...s, completed: {} })),
    }),
    [saved, sfx, vibrate]
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useApp() {
  const api = useContext(Ctx);
  if (!api) throw new Error('useApp deve ser usado dentro de <AppProvider>');
  return api;
}
