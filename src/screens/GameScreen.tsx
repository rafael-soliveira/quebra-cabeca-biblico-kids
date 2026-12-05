import React, { useCallback, useEffect, useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../assets/colors';
import { useGame } from '../context/GameContext';
import { CHARACTERS } from '../assets/characters';
import { gridSizeFromPieces, isSolved } from '../utils/puzzle';
import { PuzzleBoard } from '../components/PuzzleBoard';
import { CharacterScene } from '../components/CharacterScene';
import { Confetti } from '../components/Confetti';

export function GameScreen() {
  const { state, dispatch, playSound, vibrate } = useGame();
  const navigation = useNavigation<any>();
  const { width, height } = useWindowDimensions();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const character = state.currentCharacterId ? CHARACTERS[state.currentCharacterId] : null;
  const pieces = state.pieces;
  const solved = pieces.length > 0 && isSolved(pieces);

  const { rows, cols } = gridSizeFromPieces(pieces);
  const placedCount = pieces.filter(
    (p) =>
      p.currentPosition.row === p.correctPosition.row &&
      p.currentPosition.col === p.correctPosition.col
  ).length;

  // Espaço disponível descontando cabeçalho, rodapé, botões e bordas.
  const availableWidth = width - 40;
  const availableHeight = height - 250;
  const pieceSize = Math.max(
    40,
    Math.floor(Math.min(availableWidth / cols, availableHeight / rows, 220))
  );

  const characterId = character?.id;

  // Ao trocar de história (ex.: "Próximo quebra-cabeça"), limpa o estado local.
  useEffect(() => {
    setSelectedId(null);
    setShowConfetti(false);
  }, [characterId]);

  const renderScene = useCallback(
    (w: number, h: number) =>
      characterId ? <CharacterScene id={characterId} width={w} height={h} /> : null,
    [characterId]
  );

  // 1) Detecta a vitória e registra a conclusão (somente uma vez).
  useEffect(() => {
    if (!solved || state.isSolving) return;

    playSound('win');
    vibrate();
    setShowConfetti(true);
    setSelectedId(null);

    if (state.currentCharacterId) {
      dispatch({ type: 'LEVEL_COMPLETED', payload: state.currentCharacterId });
    }
  }, [solved, state.isSolving, playSound, vibrate, dispatch, state.currentCharacterId]);

  // 2) Depois de concluir, abre a tela de Parabéns (com o botão do próximo jogo).
  //    Este efeito é separado para o timer NÃO ser cancelado quando o estado muda.
  useEffect(() => {
    if (!state.isSolving) return;

    const timer = setTimeout(() => {
      navigation.navigate('Victory');
    }, 1400);

    return () => clearTimeout(timer);
  }, [state.isSolving, navigation]);

  // Esconde o confete quando um novo jogo começa (evita ficar preso na tela).
  useEffect(() => {
    if (!solved) setShowConfetti(false);
  }, [solved]);

  const handlePiecePress = useCallback(
    (pieceId: string) => {
      if (selectedId === null) {
        playSound('click');
        setSelectedId(pieceId);
        return;
      }

      if (selectedId === pieceId) {
        playSound('click');
        setSelectedId(null);
        return;
      }

      const target = pieces.find((p) => p.id === pieceId);
      if (target) {
        playSound('snap');
        vibrate();
        dispatch({
          type: 'MOVE_PIECE',
          payload: { pieceId: selectedId, position: target.currentPosition },
        });
      }
      setSelectedId(null);
    },
    [selectedId, pieces, dispatch, playSound, vibrate]
  );

  const handleRestart = useCallback(() => {
    playSound('click');
    if (character) {
      dispatch({ type: 'START_GAME', payload: character.id });
    }
    setSelectedId(null);
    setShowConfetti(false);
  }, [playSound, dispatch, character]);

  const handleBack = useCallback(() => {
    playSound('click');
    dispatch({ type: 'RESET_GAME' });
    navigation.goBack();
  }, [playSound, dispatch, navigation]);

  if (!character || pieces.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Escolha uma história para começar.</Text>
          <TouchableOpacity
            style={styles.emptyButton}
            onPress={() => navigation.navigate('LevelSelect')}
            activeOpacity={0.85}
          >
            <Text style={styles.emptyButtonText}>Ver histórias</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Confetti visible={showConfetti} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={handleBack} activeOpacity={0.7}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.title} numberOfLines={1}>
            {character.name}
          </Text>
          <Text style={styles.subtitle}>
            {solved
              ? 'Muito bem!'
              : selectedId
                ? 'Agora toque em outra peça'
                : 'Toque em uma peça'}
          </Text>
        </View>
        <TouchableOpacity style={styles.iconButton} onPress={handleRestart} activeOpacity={0.7}>
          <Text style={styles.restartText}>🔄</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.boardContainer}>
        <PuzzleBoard
          pieces={pieces}
          pieceSize={pieceSize}
          renderScene={renderScene}
          selectedId={selectedId}
          onPiecePress={handlePiecePress}
        />
      </View>

      <View style={styles.footer}>
        <View style={styles.modelCard}>
          <CharacterScene id={character.id} width={120} height={120} />
        </View>
        <View style={styles.footerText}>
          <Text style={styles.footerTitle}>Monte igual ao modelo</Text>
          <Text style={styles.footerSub}>
            {placedCount} de {pieces.length} peças no lugar
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE8E2',
  },
  headerText: {
    flex: 1,
    alignItems: 'center',
  },
  iconButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backText: {
    fontSize: 26,
    color: Colors.primary,
    fontWeight: '700',
  },
  restartText: {
    fontSize: 22,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  boardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 18,
    paddingTop: 4,
  },
  modelCard: {
    width: 120,
    height: 120,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: Colors.accent,
    backgroundColor: Colors.surface,
  },
  footerText: {
    flex: 1,
    marginLeft: 16,
  },
  footerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  footerSub: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 20,
    textAlign: 'center',
  },
  emptyButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 14,
  },
  emptyButtonText: {
    color: Colors.surface,
    fontWeight: '800',
    fontSize: 16,
  },
});
