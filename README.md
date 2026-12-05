# 📖 Quebra-Cabeça Bíblico Kids

Aplicativo infantil de quebra-cabeça com personagens da Bíblia, desenvolvido em **React Native + Expo**, voltado para crianças de **4 anos**.

---

## 📱 Como usar no seu celular (passo a passo)

### 1. Instale o Expo Go
No seu celular (Android ou iPhone), instale o app **Expo Go**:
- **Android:** Google Play Store → buscar "Expo Go"
- **iPhone:** App Store → buscar "Expo Go"

### 2. Instale as dependências (primeira vez apenas)
Abra o terminal na pasta do projeto e rode:

```powershell
cd C:\Users\Avell A72\Documents\jogos_react_native
npm install
```

### 3. Inicie o aplicativo
Escolha uma das opções abaixo:

**Opção A – Duplo clique:**
- Dê duplo clique no arquivo `start.bat` (Windows) ou `start.ps1` (PowerShell)

**Opção B – Terminal:**
```powershell
npm start
```

### 4. Escaneie o QR code
No terminal vai aparecer um **QR code**. Abra o Expo Go no celular e escaneie esse código. O aplicativo vai carregar automaticamente no seu celular.

> **Dica:** Celular e computador precisam estar na **mesma rede Wi-Fi**.

---

## 🧩 Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| 🏠 Tela Inicial | Botões grandes e coloridos para jogar ou acessar área dos pais |
| 📚 Seleção de História | Escolha entre 5 personagens bíblicos (Noé, Davi, Jonas, Jesus, Moisés) |
| 🧩 Quebra-Cabeça | Arrastre as peças para o lugar correto. Níveis: 4, 6 ou 9 peças |
| 🎉 Tela de Vitória | Confete, sons de celebração e liberação da próxima história |
| 🔒 Área dos Pais | PIN de acesso para configurações (som, vibração) |
| 🔇 Controle de Som | Ligue/desligue música e efeitos sonoros |

---

## 👶 Personagens incluídos

| Personagem | Referência | Peças | Dificuldade |
|---|---|---:|---|
| Noé e a Arca | Gênesis 6-9 | 4 | Fácil |
| Davi e Golias | 1 Samuel 17 | 6 | Médio |
| Jonas e o Peixe | Jonas 1-4 | 6 | Médio |
| Jesus abençoa as crianças | Marcos 10:13-16 | 9 | Desafiador |
| Moisés e a Sarça | Êxodo 3 | 9 | Desafiador |

---

## 🎨 Design para crianças de 4 anos

- Peças grandes (≥80 dp) e fáceis de tocar com dedo pequeno
- Feedback visual imediato (peça "gruda" quando encaixa)
- Cores suaves e de alto contraste
- Sem texto obrigatório (ícones e emojis)
- Sem timer estressante
- Sem compras no app ou anúncios
- Área dos pais protegida por PIN

---

## 🛠️ Tecnologias

- [Expo](https://expo.dev) (SDK 49)
- [React Native](https://reactnative.dev) 0.73
- [TypeScript](https://www.typescriptlang.org)
- [React Navigation](https://reactnavigation.org)
- [React Native Gesture Handler](https://kmagiera.github.io/react-native-gesture-handler)
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated)
- [expo-av] (áudio) e [expo-haptics] (vibração)

---

## 📁 Estrutura do projeto

```
src/
  assets/        # Cores, personagens e sons
  components/    # PuzzlePiece, PuzzleBoard, LevelButton, Confetti, ParentalGate
  context/       # GameContext (estado global: som, níveis, peças)
  screens/       # Home, LevelSelect, Game, Victory, Parents
  navigation/    # RootNavigator (navegação entre telas)
  utils/         # Lógica do quebra-cabeça (criar, embaralhar, verificar vitória)
```

---

## ⚠️ Assets placeholders

Os arquivos em `assets/` e `src/assets/sounds/` são **placeholders** (arquivos de texto). Para ter ícones e sons de verdade, substitua por:

- `assets/icon.png` — ícone do app (1024×1024)
- `assets/splash.png` — tela de carregamento (1200×1200)
- `assets/adaptive-icon.png` — ícone adaptável Android (1024×1024)
- `assets/favicon.png` — favicon web (48×48)
- `src/assets/sounds/*.mp3` — sons de clique, encaixe, vitória e erro

O aplicativo funciona normalmente mesmo com os placeholders (sem som e com ícone padrão do Expo).

---

## 📄 Licença

Livre para uso educacional e infantil.
