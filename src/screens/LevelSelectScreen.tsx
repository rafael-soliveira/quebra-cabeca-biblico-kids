import React, { useCallback } from 'react';
import {
  FlatList,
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
import { CHARACTER_ORDER, CHARACTERS, type CharacterId } from '../assets/characters';
import { useGame } from '../context/GameContext';
import { LevelButton } from '../components/LevelButton';

export function LevelSelectScreen() {
  const { state, dispatch, playSound } = useGame();
  const navigation = useNavigation<any>();
  const { width } = useWindowDimensions();

  const tileSize = Math.floor(Math.min((width - 56) / 2, 180));

  const handleBack = useCallback(() => {
    playSound('click');
    dispatch({ type: 'RESET_GAME' });
    navigation.goBack();
  }, [playSound, dispatch, navigation]);

  const handleSelect = useCallback(
    (id: CharacterId) => {
      playSound('click');
      dispatch({ type: 'START_GAME', payload: id });
      navigation.navigate('Game');
    },
    [playSound, dispatch, navigation]
  );

  const renderItem = ({ item }: { item: CharacterId }) => {
    const character = CHARACTERS[item];
    const unlocked = state.unlockedLevels.includes(item);
    return (
      <LevelButton
        character={character}
        unlocked={unlocked}
        locked={!unlocked}
        size={tileSize}
        onPress={() => handleSelect(item)}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBack}
          activeOpacity={0.85}
        >
          <Text style={styles.backText}>← Voltar</Text>
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.title}>Escolha uma história</Text>
          <Text style={styles.subtitle}>{CHARACTER_ORDER.length} histórias bíblicas</Text>
        </View>
        <View style={styles.backButton} />
      </View>

      <FlatList
        data={CHARACTER_ORDER}
        renderItem={renderItem}
        keyExtractor={(item) => item}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE8E2',
  },
  backButton: {
    width: 76,
    justifyContent: 'center',
  },
  backText: {
    fontSize: 15,
    color: Colors.primary,
    fontWeight: '700',
  },
  headerText: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  row: {
    justifyContent: 'center',
    gap: 12,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
    paddingBottom: 28,
  },
});
