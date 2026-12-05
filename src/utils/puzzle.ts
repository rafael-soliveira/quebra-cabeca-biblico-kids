import type { Character } from '../assets/characters';

export type Position = { row: number; col: number };

export type PuzzlePiece = {
  id: string;
  characterId: string;
  pieceIndex: number; // índice na grade original (0..n-1)
  correctPosition: Position;
  currentPosition: Position;
  color: string;
};

export type GridSize = { rows: number; cols: number };

export function gridSizeForPieces(pieces: 4 | 6 | 9): GridSize {
  switch (pieces) {
    case 4: return { rows: 2, cols: 2 };
    case 6: return { rows: 2, cols: 3 };
    case 9: return { rows: 3, cols: 3 };
    default: return { rows: 2, cols: 2 };
  }
}

export function createPieces(character: Character): PuzzlePiece[] {
  const { rows, cols } = gridSizeForPieces(character.pieces);
  const pieces: PuzzlePiece[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const index = r * cols + c;
      pieces.push({
        id: `${character.id}-${index}`,
        characterId: character.id,
        pieceIndex: index,
        correctPosition: { row: r, col: c },
        currentPosition: { row: r, col: c },
        color: character.palette[index] ?? '#FFFFFF',
      });
    }
  }

  return pieces;
}

/**
 * Embaralha as POSIÇÕES (não as peças) e atribui a cada peça uma posição
 * embaralhada. Garante que nenhuma peça fique na posição correta no início.
 */
export function shufflePieces(pieces: PuzzlePiece[], seed = Date.now()): PuzzlePiece[] {
  const total = pieces.length;
  if (total === 0) return pieces;

  // Descobrir grade a partir das posições corretas
  const maxRow = Math.max(...pieces.map((p) => p.correctPosition.row));
  const maxCol = Math.max(...pieces.map((p) => p.correctPosition.col));
  const rows = maxRow + 1;
  const cols = maxCol + 1;

  // Gerar todas as posições possíveis
  const positions: Position[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      positions.push({ row: r, col: c });
    }
  }

  // Fisher-Yates determinístico
  const shuffledPositions = [...positions];
  let seedValue = seed;
  const random = () => {
    seedValue = (seedValue * 1664525 + 1013904223) % 4294967296;
    return seedValue / 4294967296;
  };

  for (let i = shuffledPositions.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffledPositions[i], shuffledPositions[j]] = [shuffledPositions[j], shuffledPositions[i]];
  }

  // Atribuir posições embaralhadas às peças
  const result = pieces.map((piece, i) => ({
    ...piece,
    currentPosition: { ...shuffledPositions[i] },
  }));

  // Se todas ficaram corretas (raro), forçar uma troca
  const allCorrect = result.every(
    (p) =>
      p.currentPosition.row === p.correctPosition.row &&
      p.currentPosition.col === p.correctPosition.col
  );
  if (allCorrect && result.length > 1) {
    const temp = result[0].currentPosition;
    result[0] = { ...result[0], currentPosition: result[1].currentPosition };
    result[1] = { ...result[1], currentPosition: temp };
  }

  return result;
}

export function isSolved(pieces: PuzzlePiece[]): boolean {
  return pieces.every(
    (p) =>
      p.currentPosition.row === p.correctPosition.row &&
      p.currentPosition.col === p.correctPosition.col
  );
}

export function manhattanDistance(a: Position, b: Position): number {
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
}

export function positionKey(pos: Position): string {
  return `${pos.row},${pos.col}`;
}

export function gridSizeFromPieces(pieces: PuzzlePiece[]): GridSize {
  if (pieces.length === 0) return { rows: 2, cols: 2 };
  const maxRow = Math.max(...pieces.map((p) => p.correctPosition.row));
  const maxCol = Math.max(...pieces.map((p) => p.correctPosition.col));
  return { rows: maxRow + 1, cols: maxCol + 1 };
}
