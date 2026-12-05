import { DEFAULT_PIECES, isPieceCount, type PieceCount } from './puzzle';

export type Saved = {
  sound: boolean;
  vibration: boolean;
  /** dificuldade escolhida por último */
  pieces: PieceCount;
  /** história -> quantidades de peças já concluídas */
  completed: Record<string, number[]>;
};

const KEY = 'qcb:v2';

export const defaultSaved = (): Saved => ({
  sound: true,
  vibration: true,
  pieces: DEFAULT_PIECES,
  completed: {},
});

export function loadSaved(): Saved {
  const base = defaultSaved();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return base;
    const data = JSON.parse(raw) as Partial<Saved>;
    return {
      sound: typeof data.sound === 'boolean' ? data.sound : base.sound,
      vibration: typeof data.vibration === 'boolean' ? data.vibration : base.vibration,
      pieces: typeof data.pieces === 'number' && isPieceCount(data.pieces) ? data.pieces : base.pieces,
      completed: data.completed && typeof data.completed === 'object' ? data.completed : {},
    };
  } catch {
    return base;
  }
}

export function persist(saved: Saved) {
  try {
    localStorage.setItem(KEY, JSON.stringify(saved));
  } catch {
    // modo privado / cota cheia: o jogo continua funcionando sem salvar
  }
}
