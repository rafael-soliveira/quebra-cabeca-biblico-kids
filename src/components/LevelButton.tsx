import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../assets/colors';
import type { Character } from '../assets/characters';

type Props = {
  character: Character;
  unlocked: boolean;
  onPress: () => void;
  locked?: boolean;
  size: number;
};

export function LevelButton({ character, unlocked, onPress, locked = false, size }: Props) {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!unlocked) return;
    const anim = Animated.loop(
      Animated.timing(pulse, {
        toValue: 1,
        duration: 1600,
        useNativeDriver: true,
      })
    );
    anim.start();
    return () => anim.stop();
  }, [unlocked, pulse]);

  const iconSize = Math.round(size * 0.3);

  return (
    <TouchableOpacity
      style={[styles.tile, { width: size, height: size, opacity: unlocked ? 1 : 0.65 }]}
      onPress={unlocked ? onPress : undefined}
      disabled={locked || !unlocked}
      activeOpacity={0.85}
    >
      <View style={[styles.iconArea, { backgroundColor: character.palette[0] }]}>
        <Animated.Text
          style={{
            fontSize: iconSize,
            transform: [
              { scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.06] }) },
            ],
          }}
        >
          {getEmoji(character.id)}
        </Animated.Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {character.name}
        </Text>
        <Text style={styles.pieces}>{character.pieces} peças</Text>
      </View>

      {!unlocked && (
        <View style={styles.lock}>
          <Text style={styles.lockText}>🔒</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

function getEmoji(id: string): string {
  switch (id) {
    case 'criacao': return '🌍';
    case 'noe': return '🌈';
    case 'adao': return '🍎';
    case 'abraao': return '✨';
    case 'jose': return '🧥';
    case 'davi': return '⚔️';
    case 'jonas': return '🐳';
    case 'jerico': return '🏯';
    case 'rute': return '🌾';
    case 'daniel': return '🦁';
    case 'ester': return '👑';
    case 'nascimento': return '🌟';
    case 'jesus': return '✝️';
    case 'moises': return '🔥';
    case 'tempestade': return '⛵';
    case 'samaritano': return '🐴';
    case 'ressurreicao': return '🕊️';
    default: return '⭐';
  }
}

const styles = StyleSheet.create({
  tile: {
    borderRadius: 18,
    backgroundColor: Colors.surface,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 8,
  },
  iconArea: {
    height: '52%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  title: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  pieces: {
    fontSize: 11,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 3,
  },
  lock: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockText: {
    fontSize: 30,
  },
});
