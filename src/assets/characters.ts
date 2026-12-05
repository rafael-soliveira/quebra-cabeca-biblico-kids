export type CharacterId =
  | 'criacao'
  | 'noe'
  | 'adao'
  | 'abraao'
  | 'jose'
  | 'davi'
  | 'jonas'
  | 'jerico'
  | 'rute'
  | 'daniel'
  | 'ester'
  | 'nascimento'
  | 'jesus'
  | 'moises'
  | 'tempestade'
  | 'samaritano'
  | 'ressurreicao';

export type Character = {
  id: CharacterId;
  name: string;
  reference: string;
  description: string;
  pieces: 4 | 6 | 9; // grade: 2x2, 2x3 ou 3x3
  // Cores que compõem o "desenho" do personagem (cada cor = uma região da imagem)
  // O array representa as peças da grade (linha por linha, da esquerda para a direita)
  palette: string[];
};

export const CHARACTERS: Record<CharacterId, Character> = {
  criacao: {
    id: 'criacao',
    name: 'A Criação do Mundo',
    reference: 'Gênesis 1',
    description: 'Deus criou o céu, a terra, os animais e as plantas.',
    pieces: 4,
    palette: ['#87CEEB', '#7BD389', '#FFD93D', '#4ECDC4'],
  },
  noe: {
    id: 'noe',
    name: 'Noé e a Arca',
    reference: 'Gênesis 6-9',
    description: 'Noé construiu uma arca grande e salvou os animais.',
    pieces: 4,
    palette: ['#FFD93D', '#4ECDC4', '#FF6B6B', '#A29BFE'],
  },
  adao: {
    id: 'adao',
    name: 'Adão e Eva no Jardim',
    reference: 'Gênesis 2-3',
    description: 'Deus criou um jardim lindo para Adão e Eva cuidarem.',
    pieces: 4,
    palette: ['#7BD389', '#FF6B6B', '#FFD93D', '#4ECDC4'],
  },
  abraao: {
    id: 'abraao',
    name: 'Abraão e as Estrelas',
    reference: 'Gênesis 15',
    description: 'Deus prometeu a Abraão uma família tão grande quanto as estrelas.',
    pieces: 4,
    palette: ['#2C3E7B', '#FFD93D', '#FDCB6E', '#A29BFE'],
  },
  jose: {
    id: 'jose',
    name: 'José e a Túnica Colorida',
    reference: 'Gênesis 37',
    description: 'O pai de José lhe deu uma túnica cheia de cores.',
    pieces: 6,
    palette: ['#FF6B6B', '#FDCB6E', '#4ECDC4', '#A29BFE', '#55EFB4', '#74B9FF'],
  },
  davi: {
    id: 'davi',
    name: 'Davi e Golias',
    reference: '1 Samuel 17',
    description: 'Davi confiou em Deus e venceu o gigante.',
    pieces: 6,
    palette: ['#55EFB4', '#81ECEC', '#FFD93D', '#00B894', '#74B9FF', '#FDCB6E'],
  },
  jonas: {
    id: 'jonas',
    name: 'Jonas e o Peixe',
    reference: 'Jonas 1-4',
    description: 'O peixe grande engoliu o Jonas e depois o cuspiu na praia.',
    pieces: 6,
    palette: ['#00B894', '#74B9FF', '#FFD93D', '#00CEC9', '#0984E3', '#FD79A8'],
  },
  jerico: {
    id: 'jerico',
    name: 'Os Muros de Jericó',
    reference: 'Josué 6',
    description: 'Josué e o povo marcharam e os muros caíram.',
    pieces: 6,
    palette: ['#C49A6C', '#BFEFFF', '#FFD93D', '#E17055', '#4ECDC4', '#A29BFE'],
  },
  rute: {
    id: 'rute',
    name: 'Rute e Noemi',
    reference: 'Rute 1',
    description: 'Rute cuidou de Noemi com muito amor e fidelidade.',
    pieces: 6,
    palette: ['#FFE0B2', '#FFD93D', '#7BD389', '#E17055', '#FDCB6E', '#55EFB4'],
  },
  daniel: {
    id: 'daniel',
    name: 'Daniel na Cova dos Leões',
    reference: 'Daniel 6',
    description: 'Daniel orou a Deus e os leões não lhe fizeram mal.',
    pieces: 6,
    palette: ['#8D6E63', '#FFD93D', '#FDCB6E', '#E17055', '#4ECDC4', '#A29BFE'],
  },
  ester: {
    id: 'ester',
    name: 'Ester, a Rainha Corajosa',
    reference: 'Ester 4',
    description: 'A rainha Ester foi corajosa e salvou o seu povo.',
    pieces: 6,
    palette: ['#B39DDB', '#FFD93D', '#FF6B6B', '#FDCB6E', '#4ECDC4', '#FD79A8'],
  },
  nascimento: {
    id: 'nascimento',
    name: 'O Nascimento de Jesus',
    reference: 'Lucas 2',
    description: 'Jesus nasceu em Belém e uma estrela brilhou no céu.',
    pieces: 6,
    palette: ['#2C3E7B', '#FFD93D', '#FDCB6E', '#8D6E63', '#A29BFE', '#74B9FF'],
  },
  jesus: {
    id: 'jesus',
    name: 'Jesus abençoa as crianças',
    reference: 'Marcos 10:13-16',
    description: 'Jesus ama as crianças e as abençoa com carinho.',
    pieces: 9,
    palette: ['#FDCB6E', '#81ECEC', '#FFD93D', '#74B9FF', '#00B894', '#55EFB4', '#0984E3', '#FF6B6B', '#A29BFE'],
  },
  moises: {
    id: 'moises',
    name: 'Moisés e a Sarça',
    reference: 'Êxodo 3',
    description: 'Deus falou com Moisés através de uma sarça em chamas.',
    pieces: 9,
    palette: ['#FFD93D', '#FF6B6B', '#FD79A8', '#E84393', '#FDCB6E', '#FF9FF3', '#FFEAA7', '#81ECEC', '#55EFB4'],
  },
  tempestade: {
    id: 'tempestade',
    name: 'Jesus Acalma a Tempestade',
    reference: 'Marcos 4:35-41',
    description: 'Jesus disse "acalme-se" e o mar ficou bem calmo.',
    pieces: 9,
    palette: ['#4A6FA5', '#74B9FF', '#0984E3', '#FDCB6E', '#FFEAA7', '#55EFB4', '#A29BFE', '#FF6B6B', '#81ECEC'],
  },
  samaritano: {
    id: 'samaritano',
    name: 'O Bom Samaritano',
    reference: 'Lucas 10:25-37',
    description: 'Um homem bondoso ajudou quem estava precisando.',
    pieces: 9,
    palette: ['#FFE0B2', '#E0B473', '#7BD389', '#FFD93D', '#E17055', '#4ECDC4', '#A29BFE', '#FF6B6B', '#55EFB4'],
  },
  ressurreicao: {
    id: 'ressurreicao',
    name: 'Jesus Ressuscitou',
    reference: 'Mateus 28',
    description: 'Jesus venceu a morte e vive para sempre!',
    pieces: 9,
    palette: ['#FFD9A0', '#FFF3C4', '#B0BEC5', '#FFD93D', '#FFFFFF', '#7BD389', '#A29BFE', '#FF6B6B', '#81ECEC'],
  },
};

export const CHARACTER_ORDER: CharacterId[] = [
  'criacao',
  'noe',
  'adao',
  'abraao',
  'jose',
  'davi',
  'jonas',
  'jerico',
  'rute',
  'daniel',
  'ester',
  'nascimento',
  'jesus',
  'moises',
  'tempestade',
  'samaritano',
  'ressurreicao',
];

export const LEVEL_LABELS: Record<number, string> = {
  4: 'Fácil (4 peças)',
  6: 'Médio (6 peças)',
  9: 'Difícil (9 peças)',
};
