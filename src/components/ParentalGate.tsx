import React, { useState } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors } from '../assets/colors';

type Props = {
  onUnlock: () => void;
  visible: boolean;
  onClose: () => void;
};

const PIN = '0402'; // PIN simples para responsáveis

export function ParentalGate({ onUnlock, visible, onClose }: Props) {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const shake = new Animated.Value(0);

  const handleUnlock = () => {
    if (input === PIN) {
      setError(false);
      onUnlock();
    } else {
      setError(true);
      Animated.sequence([
        Animated.timing(shake, { toValue: 10, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: -10, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: 10, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start();
      setInput('');
    }
  };

  if (!visible) return null;

  return (
    <View style={styles.overlay} pointerEvents="box-none">
      <View style={styles.backdrop} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.cardContainer}
      >
        <Animated.View style={[styles.card, { transform: [{ translateX: shake }] }]}>
          <Text style={styles.title}>Área dos Pais</Text>
          <Text style={styles.subtitle}>
            Digite o PIN para continuar
          </Text>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            keyboardType="numeric"
            maxLength={4}
            secureTextEntry
            placeholder="0000"
            placeholderTextColor="rgba(255,255,255,0.5)"
          />
          {error && (
            <Text style={styles.error}>PIN incorreto. Tente novamente.</Text>
          )}
          <View style={styles.buttons}>
            <TouchableOpacity
              style={[styles.button, styles.buttonCancel]}
              onPress={onClose}
            >
              <Text style={styles.buttonText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.buttonOk]}
              onPress={handleUnlock}
            >
              <Text style={styles.buttonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.overlay,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 32,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 32,
    width: 300,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    borderWidth: 2,
    color: Colors.textPrimary,
    paddingHorizontal: 16,
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 24,
  },
  error: {
    color: Colors.danger,
    fontSize: 13,
    marginBottom: 20,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  button: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 6,
  },
  buttonCancel: {
    backgroundColor: Colors.textLight,
  },
  buttonOk: {
    backgroundColor: Colors.primary,
  },
  buttonText: {
    color: Colors.surface,
    fontWeight: '800',
    fontSize: 16,
  },
});
