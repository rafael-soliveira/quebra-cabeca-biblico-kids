import React, { useEffect, useState } from 'react';
import { Animated, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Colors } from '../assets/colors';

type Props = {
  visible: boolean;
};

type Particle = {
  x: Animated.Value;
  y: Animated.Value;
  rot: Animated.Value;
  size: number;
  color: string;
};

const COLORS = [Colors.primary, Colors.secondary, Colors.accent, Colors.success, Colors.warning];
const COUNT = 40;

export function Confetti({ visible }: Props) {
  const { width, height } = useWindowDimensions();
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (!visible) {
      setParticles([]);
      return;
    }

    const list: Particle[] = Array.from({ length: COUNT }, (_, i) => ({
      x: new Animated.Value(Math.random() * Math.max(width - 20, 0)),
      y: new Animated.Value(-40),
      rot: new Animated.Value(0),
      size: 7 + Math.random() * 10,
      color: COLORS[i % COLORS.length],
    }));

    setParticles(list);

    list.forEach((p) => {
      // translateX / translateY são suportados pelo driver nativo.
      Animated.timing(p.y, {
        toValue: height + 60,
        duration: 1900 + Math.random() * 900,
        delay: Math.random() * 350,
        useNativeDriver: true,
      }).start();

      Animated.timing(p.rot, {
        toValue: 1,
        duration: 1600 + Math.random() * 600,
        useNativeDriver: true,
      }).start();
    });

    return () => {
      list.forEach((p) => {
        p.y.stopAnimation();
        p.rot.stopAnimation();
      });
    };
  }, [visible, width, height]);

  if (!visible) return null;

  return (
    <View style={styles.container} pointerEvents="none">
      {particles.map((p, i) => (
        <Animated.View
          key={i}
          style={[
            styles.particle,
            {
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              borderRadius: p.size / 4,
              transform: [
                { translateX: p.x },
                { translateY: p.y },
                {
                  rotate: p.rot.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', '720deg'],
                  }),
                },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  particle: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
});
