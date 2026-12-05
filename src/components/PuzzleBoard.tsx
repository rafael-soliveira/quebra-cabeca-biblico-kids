import React, { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Colors } from '../assets/colors';
import { PuzzlePiece } from './PuzzlePiece';
import { gridSizeFromPieces, type PuzzlePiece as TPiece } from '../utils/puzzle';

type Props = {
  pieces: TPiece[];
  pieceSize: number;
  renderScene: (width: number, height: number) => React.ReactNode;
  selectedId: string | null;
  onPiecePress: (pieceId: string) => void;
};

export function PuzzleBoard({ pieces, pieceSize, renderScene, selectedId, onPiecePress }: Props) {
  const { rows, cols } = useMemo(() => gridSizeFromPieces(pieces), [pieces]);

  // Peça que está em cada casa
  const byPosition = useMemo(() => {
    const map = new Map<string, TPiece>();
    pieces.forEach((p) => map.set(`${p.currentPosition.row},${p.currentPosition.col}`, p));
    return map;
  }, [pieces]);

  const boardWidth = cols * pieceSize;
  const boardHeight = rows * pieceSize;

  return (
    <View style={styles.frame}>
      {Array.from({ length: rows }).map((_, row) => (
        <View key={`row-${row}`} style={styles.row}>
          {Array.from({ length: cols }).map((_, col) => {
            const piece = byPosition.get(`${row},${col}`);
            const isCorrect =
              !!piece &&
              piece.currentPosition.row === piece.correctPosition.row &&
              piece.currentPosition.col === piece.correctPosition.col;

            return (
              <TouchableOpacity
                key={`cell-${row}-${col}`}
                activeOpacity={0.85}
                disabled={!piece}
                onPress={() => piece && onPiecePress(piece.id)}
                style={{ width: pieceSize, height: pieceSize }}
              >
                {piece && (
                  <PuzzlePiece
                    piece={piece}
                    pieceSize={pieceSize}
                    boardWidth={boardWidth}
                    boardHeight={boardHeight}
                    renderScene={renderScene}
                    selected={piece.id === selectedId}
                    isCorrect={isCorrect}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    borderWidth: 4,
    borderColor: Colors.accent,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 8,
  },
  row: {
    flexDirection: 'row',
  },
});
