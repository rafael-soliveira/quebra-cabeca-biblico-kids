import type { ComponentType } from 'react';
import { Abraao, Adao, Criacao, Jose, Noe } from '../scenes/genesis';
import { Daniel, Davi, Ester, Jerico, Jonas, Rute } from '../scenes/heroes';
import { Jesus, Moises, Nascimento, Ressurreicao, Samaritano, Tempestade } from '../scenes/jesus';

export type Story = {
  id: string;
  name: string;
  reference: string;
  description: string;
  Scene: ComponentType;
};

export const STORIES: readonly Story[] = [
  { id: 'criacao', name: 'A Criação do Mundo', reference: 'Gênesis 1', description: 'Deus criou o céu, a terra, os animais e as plantas.', Scene: Criacao },
  { id: 'noe', name: 'Noé e a Arca', reference: 'Gênesis 6-9', description: 'Noé construiu uma arca grande e salvou os animais.', Scene: Noe },
  { id: 'adao', name: 'Adão e Eva no Jardim', reference: 'Gênesis 2-3', description: 'Deus criou um jardim lindo para Adão e Eva cuidarem.', Scene: Adao },
  { id: 'abraao', name: 'Abraão e as Estrelas', reference: 'Gênesis 15', description: 'Deus prometeu a Abraão uma família tão grande quanto as estrelas.', Scene: Abraao },
  { id: 'jose', name: 'José e a Túnica Colorida', reference: 'Gênesis 37', description: 'O pai de José lhe deu uma túnica cheia de cores.', Scene: Jose },
  { id: 'moises', name: 'Moisés e a Sarça', reference: 'Êxodo 3', description: 'Deus falou com Moisés através de uma sarça em chamas.', Scene: Moises },
  { id: 'jerico', name: 'Os Muros de Jericó', reference: 'Josué 6', description: 'Josué e o povo marcharam e os muros caíram.', Scene: Jerico },
  { id: 'rute', name: 'Rute e Noemi', reference: 'Rute 1', description: 'Rute cuidou de Noemi com muito amor e fidelidade.', Scene: Rute },
  { id: 'davi', name: 'Davi e Golias', reference: '1 Samuel 17', description: 'Davi confiou em Deus e venceu o gigante.', Scene: Davi },
  { id: 'daniel', name: 'Daniel na Cova dos Leões', reference: 'Daniel 6', description: 'Daniel orou a Deus e os leões não lhe fizeram mal.', Scene: Daniel },
  { id: 'ester', name: 'Ester, a Rainha Corajosa', reference: 'Ester 4', description: 'A rainha Ester foi corajosa e salvou o seu povo.', Scene: Ester },
  { id: 'jonas', name: 'Jonas e o Peixe', reference: 'Jonas 1-4', description: 'O peixe grande engoliu o Jonas e depois o cuspiu na praia.', Scene: Jonas },
  { id: 'nascimento', name: 'O Nascimento de Jesus', reference: 'Lucas 2', description: 'Jesus nasceu em Belém e uma estrela brilhou no céu.', Scene: Nascimento },
  { id: 'jesus', name: 'Jesus abençoa as crianças', reference: 'Marcos 10:13-16', description: 'Jesus ama as crianças e as abençoa com carinho.', Scene: Jesus },
  { id: 'tempestade', name: 'Jesus Acalma a Tempestade', reference: 'Marcos 4:35-41', description: 'Jesus disse "acalme-se" e o mar ficou bem calmo.', Scene: Tempestade },
  { id: 'samaritano', name: 'O Bom Samaritano', reference: 'Lucas 10:25-37', description: 'Um homem bondoso ajudou quem estava precisando.', Scene: Samaritano },
  { id: 'ressurreicao', name: 'Jesus Ressuscitou', reference: 'Mateus 28', description: 'Jesus venceu a morte e vive para sempre!', Scene: Ressurreicao },
];

export const storyById = (id: string) => STORIES.find((s) => s.id === id);
export const nextStory = (id: string) => {
  const i = STORIES.findIndex((s) => s.id === id);
  return STORIES[(i + 1) % STORIES.length];
};
