import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { PuzzlePiece as TPiece } from '../utils/puzzle';

type Props = {
  piece: TPiece;
  pieceSize: number;
  boardWidth: number;
  boardHeight: number;
  renderScene: (width: number, height: number) => React.ReactNode;
  selected: boolean;
  isCorrect: boolean;
};

/**
 * Mostra a fatia da ilustração correspondente à posição CORRETA da peça.
 * A ilustração inteira é desenhada maior que a peça e deslocada para fora,
 * deixando visível apenas o pedaço certo.
 */
export function PuzzlePiece({
  piece,
  pieceSize,
  boardWidth,
  boardHeight,
  renderScene,
  selected,
  isCorrect,
}: Props) {
  return (
    <View style={[styles.frame, { width: pieceSize, height: pieceSize }]}>
      <View
        style={{
          position: 'absolute',
          width: boardWidth,
          height: boardHeight,
          left: -piece.correctPosition.col * pieceSize,
          top: -piece.correctPosition.row * pieceSize,
        }}
      >
        {renderScene(boardWidth, boardHeight)}
      </View>

      <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.separator]} />

      {isCorrect && (
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.correctBorder]} />
      )}

      {selected && (
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.selectedBorder]} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
    backgroundColor: '#EFEFEF',
  },
  separator: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.55)',
  },
  correctBorder: {
    borderWidth: 3,
    borderColor: 'rgba(0, 184, 148, 0.9)',
  },
  selectedBorder: {
    borderWidth: 4,
    borderColor: '#2D3436',
  },
});
