export type PieceCount = 6 | 9 | 12;

export type Level = {
  pieces: PieceCount;
  cols: number;
  rows: number;
  name: string;
};

/** Mínimo de 6 peças. A imagem é sempre 4:3; a grade só muda o corte. */
export const LEVELS: readonly Level[] = [
  { pieces: 6, cols: 3, rows: 2, name: 'Fácil' },
  { pieces: 9, cols: 3, rows: 3, name: 'Médio' },
  { pieces: 12, cols: 4, rows: 3, name: 'Difícil' },
];

export const DEFAULT_PIECES: PieceCount = 6;

export function levelFor(pieces: number): Level {
  return LEVELS.find((l) => l.pieces === pieces) ?? LEVELS[0];
}

export function isPieceCount(n: number): n is PieceCount {
  return LEVELS.some((l) => l.pieces === n);
}

/**
 * `slots[i]` = casa (0..n-1) onde a peça `i` está agora.
 * A peça `i` pertence à casa `i`. O embaralhamento nunca deixa
 * nenhuma peça no lugar certo (derangement).
 */
export function shuffledSlots(n: number): number[] {
  const slots = Array.from({ length: n }, (_, i) => i);
  do {
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [slots[i], slots[j]] = [slots[j], slots[i]];
    }
  } while (slots.some((cell, i) => cell === i));
  return slots;
}

export const isPlaced = (slots: number[], piece: number) => slots[piece] === piece;
export const isSolved = (slots: number[]) => slots.every((cell, i) => cell === i);
export const placedCount = (slots: number[]) => slots.filter((cell, i) => cell === i).length;

/** Troca a peça `piece` com quem estiver na casa `cell`. Devolve null se o movimento não vale. */
export function swapToCell(slots: number[], piece: number, cell: number): number[] | null {
  const from = slots[piece];
  if (from === cell) return null;
  const other = slots.indexOf(cell);
  if (other === -1 || isPlaced(slots, other) || isPlaced(slots, piece)) return null;
  const next = slots.slice();
  next[piece] = cell;
  next[other] = from;
  return next;
}
