import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { CharacterId } from '../assets/characters';

type Props = {
  id: CharacterId;
  width: number;
  height: number;
};

/**
 * Ilustrações das histórias desenhadas com formas e emojis.
 * Escalam com o tamanho do tabuleiro e podem ser "fatiadas" em peças.
 */
export function CharacterScene({ id, width, height }: Props) {
  const u = Math.min(width, height);
  const s = (n: number) => u * n;

  const sceneStyle = [styles.scene, { width, height }];
  const emoji = (n: number) => [styles.emoji, { fontSize: s(n) }];

  // Faixa de chão/mar no rodapé da cena
  const ground = (top: string, color: string) => (
    <View
      style={{ position: 'absolute', left: 0, right: 0, top, bottom: 0, backgroundColor: color }}
    />
  );

  if (id === 'criacao') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#8ED1FC' }]}>
        {ground('72%', '#7BD389')}
        <Text style={[emoji(0.13), { left: '80%', top: '3%' }]}>☀️</Text>
        <Text style={[emoji(0.1), { left: '6%', top: '4%' }]}>🌙</Text>
        <Text style={[emoji(0.08), { left: '42%', top: '5%' }]}>⭐</Text>
        <Text style={[emoji(0.07), { left: '62%', top: '16%' }]}>✨</Text>
        <Text style={[emoji(0.2), { left: '6%', top: '42%' }]}>🌳</Text>
        <Text style={[emoji(0.18), { left: '72%', top: '38%' }]}>🌴</Text>
        <Text style={[emoji(0.16), { left: '30%', top: '58%' }]}>🐘</Text>
        <Text style={[emoji(0.13), { left: '58%', top: '68%' }]}>🐢</Text>
        <Text style={[emoji(0.12), { left: '78%', top: '74%' }]}>🐰</Text>
        <Text style={[emoji(0.1), { left: '4%', top: '78%' }]}>🌷</Text>
        <Text style={[emoji(0.15), { left: '84%', top: '58%' }]}>🦒</Text>
      </View>
    );
  }

  if (id === 'noe') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#8ED1FC' }]}>
        <Text style={[emoji(0.14), { left: '80%', top: '4%' }]}>☀️</Text>
        <Text style={[emoji(0.4), { left: '2%', top: '6%' }]}>🌈</Text>
        <Text style={[emoji(0.11), { left: '56%', top: '10%' }]}>☁️</Text>

        <View style={styles.sea} />
        <View style={styles.seaLine} />

        <View style={styles.hull} />
        <View style={styles.cabin} />
        <View style={styles.roof} />

        <Text style={[emoji(0.16), { left: '18%', top: '20%' }]}>👴</Text>
        <Text style={[emoji(0.15), { left: '42%', top: '23%' }]}>🦁</Text>
        <Text style={[emoji(0.16), { left: '62%', top: '16%' }]}>🦒</Text>

        <Text style={[emoji(0.1), { left: '6%', top: '74%' }]}>🐟</Text>
        <Text style={[emoji(0.1), { left: '80%', top: '78%' }]}>🐠</Text>
      </View>
    );
  }

  if (id === 'adao') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#A8E6A3' }]}>
        {ground('74%', '#7BD389')}
        <Text style={[emoji(0.12), { left: '82%', top: '4%' }]}>☀️</Text>
        <Text style={[emoji(0.34), { left: '2%', top: '18%' }]}>🌳</Text>
        <Text style={[emoji(0.08), { left: '16%', top: '32%' }]}>🍎</Text>
        <Text style={[emoji(0.07), { left: '26%', top: '20%' }]}>🍎</Text>
        <Text style={[emoji(0.1), { left: '30%', top: '42%' }]}>🐍</Text>
        <Text style={[emoji(0.2), { left: '44%', top: '40%' }]}>👨</Text>
        <Text style={[emoji(0.2), { left: '64%', top: '40%' }]}>👩</Text>
        <Text style={[emoji(0.1), { left: '6%', top: '76%' }]}>🌷</Text>
        <Text style={[emoji(0.1), { left: '80%', top: '74%' }]}>🌻</Text>
        <Text style={[emoji(0.1), { left: '50%', top: '78%' }]}>🦋</Text>
      </View>
    );
  }

  if (id === 'abraao') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#2C3E7B' }]}>
        {ground('78%', '#4A5A9B')}
        <Text style={[emoji(0.12), { left: '80%', top: '4%' }]}>🌙</Text>
        <Text style={[emoji(0.1), { left: '8%', top: '7%' }]}>⭐</Text>
        <Text style={[emoji(0.08), { left: '30%', top: '3%' }]}>⭐</Text>
        <Text style={[emoji(0.09), { left: '54%', top: '9%' }]}>✨</Text>
        <Text style={[emoji(0.09), { left: '70%', top: '22%' }]}>🌟</Text>
        <Text style={[emoji(0.07), { left: '18%', top: '28%' }]}>⭐</Text>
        <Text style={[emoji(0.26), { left: '8%', top: '50%' }]}>⛺</Text>
        <Text style={[emoji(0.2), { left: '44%', top: '48%' }]}>🧔</Text>
        <Text style={[emoji(0.2), { left: '66%', top: '54%' }]}>🐪</Text>
      </View>
    );
  }

  if (id === 'jose') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#FFE9A8' }]}>
        {ground('76%', '#7BD389')}
        <Text style={[emoji(0.12), { left: '84%', top: '4%' }]}>☀️</Text>

        {/* túnica colorida */}
        <View style={styles.coat}>
          {['#FF6B6B', '#FDCB6E', '#4ECDC4', '#A29BFE', '#55EFB4', '#74B9FF'].map((c) => (
            <View key={c} style={{ flex: 1, backgroundColor: c }} />
          ))}
        </View>

        <Text style={[emoji(0.2), { left: '46%', top: '36%' }]}>🧒</Text>
        <Text style={[emoji(0.14), { left: '74%', top: '62%' }]}>🐑</Text>
        <Text style={[emoji(0.11), { left: '6%', top: '64%' }]}>🌾</Text>
        <Text style={[emoji(0.1), { left: '60%', top: '78%' }]}>🌿</Text>
      </View>
    );
  }

  if (id === 'davi') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#BFEFFF' }]}>
        <Text style={[emoji(0.12), { left: '82%', top: '4%' }]}>☀️</Text>
        <Text style={[emoji(0.09), { left: '20%', top: '8%' }]}>☁️</Text>
        <Text style={[emoji(0.08), { left: '48%', top: '5%' }]}>🕊️</Text>

        <View style={styles.hillBack} />
        <View style={styles.hillFront} />

        <Text style={[emoji(0.22), { left: '10%', top: '40%' }]}>🧒</Text>
        <Text style={[emoji(0.1), { left: '26%', top: '54%' }]}>🪨</Text>

        <Text style={[emoji(0.34), { left: '58%', top: '28%' }]}>🗿</Text>
        <Text style={[emoji(0.1), { left: '44%', top: '44%' }]}>⚔️</Text>

        <Text style={[emoji(0.08), { left: '8%', top: '74%' }]}>🌿</Text>
        <Text style={[emoji(0.08), { left: '84%', top: '80%' }]}>🌿</Text>
      </View>
    );
  }

  if (id === 'jonas') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#8ED1FC' }]}>
        <Text style={[emoji(0.11), { left: '84%', top: '4%' }]}>☀️</Text>
        <Text style={[emoji(0.08), { left: '16%', top: '6%' }]}>☁️</Text>

        <View style={styles.ocean} />
        <View style={styles.oceanLine} />

        <Text style={[emoji(0.2), { left: '6%', top: '26%' }]}>⛵</Text>
        <Text style={[emoji(0.5), { left: '26%', top: '38%' }]}>🐳</Text>
        <Text style={[emoji(0.15), { left: '58%', top: '46%' }]}>🧔</Text>

        <Text style={[emoji(0.09), { left: '4%', top: '80%' }]}>🐟</Text>
        <Text style={[emoji(0.09), { left: '84%', top: '84%' }]}>🐠</Text>
        <Text style={[emoji(0.07), { left: '68%', top: '88%' }]}>🐡</Text>
      </View>
    );
  }

  if (id === 'jerico') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#BFEFFF' }]}>
        <Text style={[emoji(0.12), { left: '82%', top: '4%' }]}>☀️</Text>
        {ground('72%', '#E8C07D')}

        {/* muro de tijolos */}
        <View style={styles.wall}>
          {[0.34, 0.67].map((f) => (
            <View
              key={`h-${f}`}
              style={{ position: 'absolute', top: `${f * 100}%`, left: 0, right: 0, height: 2, backgroundColor: '#A87F52' }}
            />
          ))}
          {[0.2, 0.5, 0.8].map((f) => (
            <View
              key={`v-${f}`}
              style={{ position: 'absolute', left: `${f * 100}%`, top: 0, bottom: 0, width: 2, backgroundColor: '#A87F52' }}
            />
          ))}
        </View>

        <Text style={[emoji(0.14), { left: '4%', top: '58%' }]}>🧑</Text>
        <Text style={[emoji(0.12), { left: '30%', top: '56%' }]}>📯</Text>
        <Text style={[emoji(0.13), { left: '62%', top: '58%' }]}>🧑</Text>
        <Text style={[emoji(0.11), { left: '78%', top: '60%' }]}>🧑</Text>
      </View>
    );
  }

  if (id === 'rute') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#FFE0B2' }]}>
        <Text style={[emoji(0.12), { left: '82%', top: '4%' }]}>☀️</Text>
        {ground('66%', '#E0B473')}

        <Text style={[emoji(0.16), { left: '70%', top: '20%' }]}>🏠</Text>
        <Text style={[emoji(0.2), { left: '38%', top: '44%' }]}>👩</Text>
        <Text style={[emoji(0.2), { left: '56%', top: '44%' }]}>👩</Text>

        <Text style={[emoji(0.16), { left: '4%', top: '58%' }]}>🌾</Text>
        <Text style={[emoji(0.14), { left: '18%', top: '68%' }]}>🌾</Text>
        <Text style={[emoji(0.16), { left: '78%', top: '62%' }]}>🌾</Text>
        <Text style={[emoji(0.12), { left: '30%', top: '74%' }]}>🐑</Text>
        <Text style={[emoji(0.09), { left: '90%', top: '80%' }]}>🌻</Text>
      </View>
    );
  }

  if (id === 'daniel') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#5D4037' }]}>
        {/* feixe de luz na cova */}
        <View style={styles.lightBeam} />

        <Text style={[emoji(0.2), { left: '40%', top: '30%' }]}>🧔</Text>
        <Text style={[emoji(0.13), { left: '46%', top: '48%' }]}>🙏</Text>

        <Text style={[emoji(0.2), { left: '8%', top: '54%' }]}>🦁</Text>
        <Text style={[emoji(0.2), { left: '72%', top: '50%' }]}>🦁</Text>
        <Text style={[emoji(0.16), { left: '24%', top: '76%' }]}>🦁</Text>

        <Text style={[emoji(0.11), { left: '4%', top: '22%' }]}>🪨</Text>
        <Text style={[emoji(0.09), { left: '78%', top: '14%' }]}>✨</Text>
      </View>
    );
  }

  if (id === 'ester') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#B39DDB' }]}>
        {ground('80%', '#9C7BD6')}
        <Text style={[emoji(0.12), { left: '84%', top: '4%' }]}>☀️</Text>

        <Text style={[emoji(0.26), { left: '6%', top: '18%' }]}>🏰</Text>
        <Text style={[emoji(0.26), { left: '42%', top: '36%' }]}>👸</Text>
        <Text style={[emoji(0.14), { left: '47%', top: '20%' }]}>👑</Text>

        <Text style={[emoji(0.1), { left: '12%', top: '62%' }]}>❤️</Text>
        <Text style={[emoji(0.1), { left: '78%', top: '64%' }]}>💛</Text>
        <Text style={[emoji(0.1), { left: '30%', top: '84%' }]}>🌷</Text>
        <Text style={[emoji(0.09), { left: '62%', top: '84%' }]}>🌷</Text>
      </View>
    );
  }

  if (id === 'nascimento') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#2C3E7B' }]}>
        <Text style={[emoji(0.16), { left: '42%', top: '2%' }]}>🌟</Text>
        <Text style={[emoji(0.08), { left: '16%', top: '10%' }]}>⭐</Text>
        <Text style={[emoji(0.08), { left: '74%', top: '12%' }]}>⭐</Text>
        <Text style={[emoji(0.1), { left: '84%', top: '4%' }]}>🌙</Text>

        {ground('74%', '#8D6E63')}

        <View style={styles.manger} />
        <Text style={[emoji(0.14), { left: '42%', top: '50%' }]}>👶</Text>
        <Text style={[emoji(0.2), { left: '18%', top: '44%' }]}>👩</Text>
        <Text style={[emoji(0.2), { left: '64%', top: '44%' }]}>🧔</Text>
        <Text style={[emoji(0.14), { left: '4%', top: '62%' }]}>🐑</Text>
        <Text style={[emoji(0.16), { left: '80%', top: '62%' }]}>🐄</Text>
      </View>
    );
  }

  if (id === 'jesus') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#FFE9A8' }]}>
        <Text style={[emoji(0.11), { left: '82%', top: '4%' }]}>☀️</Text>
        <Text style={[emoji(0.08), { left: '8%', top: '6%' }]}>🕊️</Text>
        <Text style={[emoji(0.08), { left: '52%', top: '6%' }]}>🕊️</Text>

        <View style={styles.robe} />

        <Text style={[emoji(0.28), { left: '36%', top: '20%' }]}>👨</Text>

        <Text style={[emoji(0.19), { left: '8%', top: '52%' }]}>🧒</Text>
        <Text style={[emoji(0.19), { left: '26%', top: '62%' }]}>👧</Text>
        <Text style={[emoji(0.19), { left: '54%', top: '62%' }]}>👦</Text>
        <Text style={[emoji(0.19), { left: '72%', top: '52%' }]}>🧒</Text>

        <Text style={[emoji(0.1), { left: '6%', top: '84%' }]}>❤️</Text>
        <Text style={[emoji(0.09), { left: '80%', top: '86%' }]}>💛</Text>
      </View>
    );
  }

  if (id === 'moises') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#FFE0B2' }]}>
        <Text style={[emoji(0.11), { left: '84%', top: '4%' }]}>☀️</Text>

        {ground('52%', '#E0B473')}
        <View style={styles.desertLine} />

        <Text style={[emoji(0.26), { left: '62%', top: '22%' }]}>⛰️</Text>

        <Text style={[emoji(0.3), { left: '12%', top: '40%' }]}>🌿</Text>
        <Text style={[emoji(0.2), { left: '16%', top: '36%' }]}>🔥</Text>

        <Text style={[emoji(0.24), { left: '38%', top: '44%' }]}>🧔</Text>

        <View style={styles.staff} />

        <Text style={[emoji(0.11), { left: '74%', top: '70%' }]}>🐑</Text>
        <Text style={[emoji(0.07), { left: '4%', top: '82%' }]}>🌵</Text>
      </View>
    );
  }

  if (id === 'tempestade') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#4A6FA5' }]}>
        <Text style={[emoji(0.14), { left: '4%', top: '3%' }]}>☁️</Text>
        <Text style={[emoji(0.16), { left: '38%', top: '1%' }]}>☁️</Text>
        <Text style={[emoji(0.14), { left: '72%', top: '5%' }]}>☁️</Text>
        <Text style={[emoji(0.12), { left: '86%', top: '20%' }]}>⚡</Text>
        <Text style={[emoji(0.08), { left: '18%', top: '22%' }]}>💧</Text>
        <Text style={[emoji(0.07), { left: '30%', top: '30%' }]}>💧</Text>

        {ground('58%', '#1B6CA8')}
        <View style={styles.oceanLine} />

        <Text style={[emoji(0.26), { left: '28%', top: '40%' }]}>⛵</Text>
        <Text style={[emoji(0.14), { left: '46%', top: '46%' }]}>👨</Text>
        <Text style={[emoji(0.12), { left: '56%', top: '50%' }]}>🧑</Text>
        <Text style={[emoji(0.1), { left: '4%', top: '78%' }]}>〰️</Text>
        <Text style={[emoji(0.08), { left: '80%', top: '84%' }]}>🐟</Text>
      </View>
    );
  }

  if (id === 'samaritano') {
    return (
      <View style={[sceneStyle, { backgroundColor: '#FFE0B2' }]}>
        <Text style={[emoji(0.12), { left: '82%', top: '4%' }]}>☀️</Text>
        {ground('62%', '#E0B473')}

        <Text style={[emoji(0.14), { left: '38%', top: '14%' }]}>🏠</Text>
        <Text style={[emoji(0.18), { left: '74%', top: '24%' }]}>🌳</Text>
        <Text style={[emoji(0.12), { left: '4%', top: '38%' }]}>🪨</Text>

        <Text style={[emoji(0.2), { left: '22%', top: '52%' }]}>🐴</Text>
        <Text style={[emoji(0.18), { left: '44%', top: '46%' }]}>🧑</Text>
        <Text style={[emoji(0.15), { left: '62%', top: '56%' }]}>🧍</Text>

        <Text style={[emoji(0.1), { left: '8%', top: '76%' }]}>🌿</Text>
        <Text style={[emoji(0.09), { left: '84%', top: '78%' }]}>🌿</Text>
      </View>
    );
  }

  // ressurreicao
  return (
    <View style={[sceneStyle, { backgroundColor: '#FFD9A0' }]}>
      {ground('74%', '#7BD389')}
      <Text style={[emoji(0.14), { left: '78%', top: '4%' }]}>☀️</Text>

      {/* túmulo vazio */}
      <View style={styles.tomb} />
      <View style={styles.stone} />

      <Text style={[emoji(0.2), { left: '50%', top: '28%' }]}>😇</Text>
      <Text style={[emoji(0.2), { left: '68%', top: '42%' }]}>👨</Text>

      <Text style={[emoji(0.1), { left: '28%', top: '14%' }]}>🕊️</Text>
      <Text style={[emoji(0.09), { left: '58%', top: '10%' }]}>🕊️</Text>
      <Text style={[emoji(0.09), { left: '6%', top: '76%' }]}>🌷</Text>
      <Text style={[emoji(0.08), { left: '84%', top: '62%' }]}>✨</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scene: {
    overflow: 'hidden',
  },
  emoji: {
    position: 'absolute',
  },
  sea: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '64%',
    bottom: 0,
    backgroundColor: '#3AA8E0',
  },
  seaLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '64%',
    height: '3%',
    backgroundColor: '#7FD4F5',
  },
  hull: {
    position: 'absolute',
    left: '14%',
    top: '50%',
    width: '72%',
    height: '20%',
    backgroundColor: '#B5651D',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  cabin: {
    position: 'absolute',
    left: '26%',
    top: '38%',
    width: '48%',
    height: '14%',
    backgroundColor: '#8B4513',
    borderRadius: 6,
  },
  roof: {
    position: 'absolute',
    left: '23%',
    top: '34%',
    width: '54%',
    height: '6%',
    backgroundColor: '#A0522D',
    borderRadius: 6,
  },
  hillBack: {
    position: 'absolute',
    left: '-15%',
    top: '52%',
    width: '85%',
    height: '70%',
    backgroundColor: '#7BD389',
    borderRadius: 999,
  },
  hillFront: {
    position: 'absolute',
    left: '38%',
    top: '60%',
    width: '85%',
    height: '70%',
    backgroundColor: '#5FBF6F',
    borderRadius: 999,
  },
  ocean: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '38%',
    bottom: 0,
    backgroundColor: '#1B6CA8',
  },
  oceanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '38%',
    height: '3%',
    backgroundColor: '#4FA3D9',
  },
  robe: {
    position: 'absolute',
    left: '32%',
    top: '30%',
    width: '36%',
    height: '48%',
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  desertLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '52%',
    height: '3%',
    backgroundColor: '#EFCB95',
  },
  staff: {
    position: 'absolute',
    left: '44%',
    top: '38%',
    width: 5,
    height: '30%',
    backgroundColor: '#8B5A2B',
    borderRadius: 3,
    transform: [{ rotate: '10deg' }],
  },
  coat: {
    position: 'absolute',
    left: '16%',
    top: '30%',
    width: '26%',
    height: '40%',
    borderRadius: 14,
    overflow: 'hidden',
  },
  wall: {
    position: 'absolute',
    left: '8%',
    top: '34%',
    width: '84%',
    height: '38%',
    backgroundColor: '#C49A6C',
    borderRadius: 6,
    overflow: 'hidden',
  },
  lightBeam: {
    position: 'absolute',
    left: '36%',
    top: 0,
    width: '28%',
    height: '62%',
    backgroundColor: 'rgba(255, 235, 150, 0.45)',
  },
  manger: {
    position: 'absolute',
    left: '28%',
    top: '58%',
    width: '44%',
    height: '14%',
    backgroundColor: '#A1887F',
    borderRadius: 8,
  },
  tomb: {
    position: 'absolute',
    left: '10%',
    top: '40%',
    width: '36%',
    height: '34%',
    backgroundColor: '#B0BEC5',
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
  },
  stone: {
    position: 'absolute',
    left: '40%',
    top: '58%',
    width: '12%',
    height: '16%',
    backgroundColor: '#90A4AE',
    borderRadius: 999,
  },
});
