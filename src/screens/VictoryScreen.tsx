import React, { useCallback } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../assets/colors';
import { CHARACTER_ORDER, CHARACTERS, type CharacterId } from '../assets/characters';
import { useGame } from '../context/GameContext';
import { CharacterScene } from '../components/CharacterScene';

export function VictoryScreen() {
  const { state, dispatch, playSound } = useGame();
  const navigation = useNavigation<any>();

  const completedId = state.currentCharacterId;
  const completed = completedId ? CHARACTERS[completedId] : null;
  const index = completedId ? CHARACTER_ORDER.indexOf(completedId) : -1;
  const nextId: CharacterId | undefined = index >= 0 ? CHARACTER_ORDER[index + 1] : undefined;
  const next = nextId ? CHARACTERS[nextId] : null;

  const startGame = useCallback(
    (id: CharacterId) => {
      dispatch({ type: 'START_GAME', payload: id });
      navigation.navigate('Game');
    },
    [dispatch, navigation]
  );

  const handleNext = useCallback(() => {
    playSound('click');
    if (nextId) {
      startGame(nextId);
    } else if (completedId) {
      startGame(completedId);
    } else {
      navigation.navigate('LevelSelect');
    }
  }, [playSound, nextId, completedId, startGame, navigation]);

  const handleReplay = useCallback(() => {
    playSound('click');
    if (completedId) {
      startGame(completedId);
    }
  }, [playSound, completedId, startGame]);

  const handleChoose = useCallback(() => {
    playSound('click');
    dispatch({ type: 'RESET_GAME' });
    navigation.navigate('LevelSelect');
  }, [playSound, dispatch, navigation]);

  const handleHome = useCallback(() => {
    playSound('click');
    dispatch({ type: 'RESET_GAME' });
    navigation.navigate('Home');
  }, [playSound, dispatch, navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.main}>🎉</Text>
        <Text style={styles.title}>Parabéns!</Text>
        <Text style={styles.subtitle}>
          {completed
            ? `Você completou "${completed.name}" com muito carinho.`
            : 'Você completou o quebra-cabeça com muito carinho.'}
        </Text>

        {next && (
          <View style={styles.nextCard}>
            <Text style={styles.nextLabel}>PRÓXIMO QUEBRA-CABEÇA</Text>
            <View style={styles.nextRow}>
              <View style={styles.nextImage}>
                <CharacterScene id={next.id} width={80} height={80} />
              </View>
              <View style={styles.nextInfo}>
                <Text style={styles.nextName}>{next.name}</Text>
                <Text style={styles.nextPieces}>{next.pieces} peças</Text>
              </View>
            </View>
          </View>
        )}

        <View style={styles.buttons}>
          <TouchableOpacity
            style={[styles.button, styles.buttonNext]}
            onPress={handleNext}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>
              {next ? '▶  Próximo quebra-cabeça' : '▶  Jogar novamente'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.buttonReplay]}
            onPress={handleReplay}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>🔄  Jogar esta história de novo</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.buttonChoose]}
            onPress={handleChoose}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>📚  Escolher outra história</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.homeLink} onPress={handleHome} activeOpacity={0.7}>
            <Text style={styles.homeLinkText}>Voltar ao início</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 32,
  },
  main: {
    fontSize: 56,
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: 22,
    textAlign: 'center',
  },
  nextCard: {
    width: '100%',
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 14,
    marginBottom: 22,
    borderWidth: 2,
    borderColor: Colors.accent,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  nextLabel: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
    color: Colors.textLight,
    marginBottom: 10,
  },
  nextRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nextImage: {
    width: 80,
    height: 80,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: Colors.background,
  },
  nextInfo: {
    flex: 1,
    marginLeft: 14,
  },
  nextName: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  nextPieces: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  buttons: {
    gap: 12,
    width: '100%',
  },
  button: {
    width: '100%',
    height: 54,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonNext: {
    backgroundColor: Colors.success,
  },
  buttonReplay: {
    backgroundColor: Colors.secondary,
  },
  buttonChoose: {
    backgroundColor: Colors.primary,
  },
  buttonText: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '800',
  },
  homeLink: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  homeLinkText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textSecondary,
    textDecorationLine: 'underline',
  },
});
