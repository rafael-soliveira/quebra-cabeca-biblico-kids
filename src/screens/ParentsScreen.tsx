import React, { useCallback } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../assets/colors';
import { useGame } from '../context/GameContext';
import { ParentalGate } from '../components/ParentalGate';

export function ParentsScreen() {
  const { state, dispatch, playSound } = useGame();
  const navigation = useNavigation<any>();
  const [gateVisible, setGateVisible] = React.useState(false);

  const handleBack = useCallback(() => {
    playSound('click');
    navigation.goBack();
  }, [playSound, navigation]);

  const handleToggleSound = useCallback(() => {
    playSound('click');
    dispatch({ type: 'TOGGLE_SOUND' });
  }, [playSound, dispatch]);

  const handleToggleVibration = useCallback(() => {
    playSound('click');
    dispatch({ type: 'TOGGLE_VIBRATION' });
  }, [playSound, dispatch]);

  const handleOpenGate = useCallback(() => {
    playSound('click');
    setGateVisible(true);
  }, [playSound]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            activeOpacity={0.85}
          >
            <Text style={styles.backText}>← Voltar</Text>
          </TouchableOpacity>
          <Text style={styles.title}>👨‍👩‍👧 Área dos Pais</Text>
          <Text style={styles.subtitle}>Configurações e informações</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Música e sons</Text>
            <Switch
              value={state.soundEnabled}
              onValueChange={handleToggleSound}
              trackColor={{ false: Colors.textLight, true: Colors.secondary }}
              thumbColor={state.soundEnabled ? Colors.secondary : Colors.textLight}
            />
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>Vibração</Text>
            <Switch
              value={state.vibrationEnabled}
              onValueChange={handleToggleVibration}
              trackColor={{ false: Colors.textLight, true: Colors.secondary }}
              thumbColor={state.vibrationEnabled ? Colors.secondary : Colors.textLight}
            />
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.sectionTitle}>
            <Text style={styles.sectionText}>Histórias desbloqueadas</Text>
          </View>
          {state.unlockedLevels.map((id) => {
            const char = require('../assets/characters').CHARACTERS[id];
            return (
              <TouchableOpacity key={id} style={styles.unlockedItem}>
                <Text style={styles.unlockedEmoji}>
                  {id === 'noe' ? '🌈' : id === 'davi' ? '⚔️' : id === 'jonas' ? '🐟' : id === 'jesus' ? '✔️' : '🔥'}
                </Text>
                <Text style={styles.unlockedName}>{char.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.gateButton}
            onPress={handleOpenGate}
            activeOpacity={0.85}
          >
            <Text style={styles.gateText}>Acessar configurações avançadas (PIN)</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Versão 1.0.0</Text>
          <Text style={styles.footerText}>Desenvolvido com ❤️ para crianças</Text>
          <Text style={styles.footerText}>
            Este aplicativo não coleta dados pessoais e não exibe anúncios.
          </Text>
        </View>
      </ScrollView>

      <ParentalGate
        visible={gateVisible}
        onUnlock={() => {
          setGateVisible(false);
          playSound('click');
        }}
        onClose={() => setGateVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  backButton: {
    marginBottom: 12,
  },
  backText: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '700',
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 6,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEE8E2',
    marginVertical: 8,
  },
  label: {
    fontSize: 16,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  sectionTitle: {
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  unlockedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F1E9',
  },
  unlockedEmoji: {
    fontSize: 22,
    marginRight: 12,
  },
  unlockedName: {
    fontSize: 16,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  gateButton: {
    backgroundColor: Colors.accent,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  gateText: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    marginTop: 30,
    alignItems: 'center',
    gap: 6,
  },
  footerText: {
    fontSize: 12,
    color: Colors.textLight,
    textAlign: 'center',
  },
});
