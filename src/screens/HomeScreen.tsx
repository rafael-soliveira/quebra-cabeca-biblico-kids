import React, { useCallback } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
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
import { useGame } from '../context/GameContext';

export function HomeScreen() {
  const { state, playSound } = useGame();
  const navigation = useNavigation<any>();

  const handlePlay = useCallback(() => {
    playSound('click');
    navigation.navigate('LevelSelect');
  }, [playSound, navigation]);

  const handleParents = useCallback(() => {
    playSound('click');
    navigation.navigate('Parents');
  }, [playSound, navigation]);

  const handleToggleSound = useCallback(() => {
    playSound('click');
  }, [playSound]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.background} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.appTitle}>📖 Quebra-Cabeça</Text>
          <Text style={styles.appSubtitle}>Bíblico para Crianças</Text>
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity
            style={[styles.button, styles.buttonPlay]}
            onPress={handlePlay}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>Jogar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.buttonParents]}
            onPress={handleParents}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>Pais 👨‍👩‍👧</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.soundRow}>
          <Text style={styles.soundLabel}>Música: {state.soundEnabled ? '🔊' : '🔇'}</Text>
          <TouchableOpacity
            style={styles.soundToggle}
            onPress={handleToggleSound}
            activeOpacity={0.85}
          >
            <Text style={styles.soundIcon}>{state.soundEnabled ? 'ON' : 'OFF'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Para crianças de 4+ anos</Text>
          <Text style={styles.footerText}>Sem anúncios • Sem compras no app</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  background: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  appTitle: {
    fontSize: 48,
    fontWeight: '900',
    color: Colors.primary,
    lineHeight: 52,
    letterSpacing: -2,
  },
  appSubtitle: {
    fontSize: 18,
    color: Colors.textSecondary,
    marginTop: 8,
  },
  buttons: {
    gap: 16,
    marginBottom: 32,
  },
  button: {
    width: 220,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonPlay: {
    backgroundColor: Colors.primary,
  },
  buttonParents: {
    backgroundColor: Colors.secondary,
  },
  buttonText: {
    color: Colors.surface,
    fontSize: 20,
    fontWeight: '800',
  },
  soundRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 24,
  },
  soundLabel: {
    fontSize: 15,
    color: Colors.textSecondary,
  },
  soundToggle: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.textLight,
  },
  soundIcon: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  footer: {
    gap: 6,
  },
  footerText: {
    fontSize: 13,
    color: Colors.textLight,
    textAlign: 'center',
  },
});
