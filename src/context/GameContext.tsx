import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
  type ReactNode,
} from 'react';
import { CHARACTERS, CHARACTER_ORDER, type CharacterId } from '../assets/characters';
import {
  createPieces,
  shufflePieces,
  isSolved,
  type PuzzlePiece,
} from '../utils/puzzle';

type GameState = {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  unlockedLevels: CharacterId[];
  currentCharacterId: CharacterId | null;
  pieces: PuzzlePiece[];
  isSolving: boolean;
};

type GameAction =
  | { type: 'TOGGLE_SOUND' }
  | { type: 'TOGGLE_VIBRATION' }
  | { type: 'SELECT_CHARACTER'; payload: CharacterId }
  | { type: 'START_GAME'; payload: CharacterId }
  | { type: 'MOVE_PIECE'; payload: { pieceId: string; position: { row: number; col: number } } }
  | { type: 'SET_PIECES'; payload: PuzzlePiece[] }
  | { type: 'LEVEL_COMPLETED'; payload: CharacterId }
  | { type: 'RESET_GAME' };

const initialState: GameState = {
  soundEnabled: true,
  vibrationEnabled: true,
  unlockedLevels: [...CHARACTER_ORDER],
  currentCharacterId: null,
  pieces: [],
  isSolving: false,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'TOGGLE_SOUND':
      return { ...state, soundEnabled: !state.soundEnabled };
    case 'TOGGLE_VIBRATION':
      return { ...state, vibrationEnabled: !state.vibrationEnabled };
    case 'SELECT_CHARACTER':
      return { ...state, currentCharacterId: action.payload };
    case 'START_GAME': {
      const character = CHARACTERS[action.payload];
      const pieces = createPieces(character);
      const shuffled = shufflePieces(pieces);
      return {
        ...state,
        currentCharacterId: action.payload,
        pieces: shuffled,
        isSolving: false,
      };
    }
    case 'MOVE_PIECE': {
      const { pieceId, position } = action.payload;
      const moving = state.pieces.find((p) => p.id === pieceId);
      if (!moving) return state;

      // Peça que já ocupa a casa de destino (se houver) — troca de lugar.
      const target = state.pieces.find(
        (p) =>
          p.id !== pieceId &&
          p.currentPosition.row === position.row &&
          p.currentPosition.col === position.col
      );

      return {
        ...state,
        pieces: state.pieces.map((p) => {
          if (p.id === pieceId) {
            return { ...p, currentPosition: { ...position } };
          }
          if (target && p.id === target.id) {
            return { ...p, currentPosition: { ...moving.currentPosition } };
          }
          return p;
        }),
      };
    }
    case 'SET_PIECES':
      return { ...state, pieces: action.payload };
    case 'LEVEL_COMPLETED': {
      const completedId = action.payload;
      const allIds: CharacterId[] = Object.keys(CHARACTERS) as CharacterId[];
      const completedIndex = allIds.indexOf(completedId);
      const nextId = allIds[completedIndex + 1];
      let unlocked = [...state.unlockedLevels];
      if (nextId && !unlocked.includes(nextId)) {
        unlocked.push(nextId);
      }
      return { ...state, unlockedLevels: unlocked, isSolving: true };
    }
    case 'RESET_GAME':
      return { ...state, currentCharacterId: null, pieces: [], isSolving: false };
    default:
      return state;
  }
}

export const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  playSound: (name: 'click' | 'snap' | 'win' | 'error') => void;
  vibrate: (pattern?: number[]) => void;
} | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const playSound = useCallback(
    async (name: 'click' | 'snap' | 'win' | 'error') => {
      if (!state.soundEnabled) return;
      try {
        // Integração futura com expo-av para efeitos sonoros reais
        // Substitua os arquivos placeholders em src/assets/sounds/ por MP3 válidos
        // eslint-disable-next-line no-console
        console.log(`[som] ${name}`);
      } catch {
        // ignorar
      }
    },
    [state.soundEnabled]
  );

  const vibrate = useCallback(() => {
    if (!state.vibrationEnabled) return;
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const Haptics = require('expo-haptics');
      if (Haptics && typeof Haptics.impactAsync === 'function') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      }
    } catch {
      // eslint-disable-next-line no-console
      console.log('[vibrar]');
    }
  }, [state.vibrationEnabled]);

  const value = {
    state,
    dispatch,
    playSound,
    vibrate,
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame deve ser usado dentro de um GameProvider');
  }
  return context;
}
