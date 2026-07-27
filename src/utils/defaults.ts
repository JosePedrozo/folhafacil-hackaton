import { v4 as uuid } from 'uuid';
import type {
  ActivityBlock,
  BlockType,
  DescriptiveData,
  FillBlanksData,
  HeaderData,
  MatchColumnsData,
  MultipleChoiceData,
  ObjectiveData,
  ObjectiveJustifyData,
  SummationData,
  WordSearchData,
} from '../types';
import { summationValue } from '../types';
import { generateWordSearch } from './wordSearch';

export function createHeader(): HeaderData {
  return {
    school: 'Escola Municipal Exemplo',
    title: 'Atividade Avaliativa',
    subject: 'Língua Portuguesa',
    grade: '5º ano',
    studentNameLabel: 'Nome do aluno',
    dateLabel: 'Data',
    instructions:
      'Leia com atenção e responda às questões com caneta azul ou preta. Não use corretivo.',
  };
}

export function createMultipleChoice(): MultipleChoiceData {
  return {
    prompt: 'Qual é o resultado de 7 × 8?',
    options: [
      { id: uuid(), text: '54' },
      { id: uuid(), text: '56' },
      { id: uuid(), text: '63' },
      { id: uuid(), text: '72' },
    ],
    showAnswerLines: false,
  };
}

export function createObjective(): ObjectiveData {
  return {
    prompt:
      'De acordo com o texto, qual é a principal função da fotossíntese?',
    options: [
      { id: uuid(), text: 'Absorver água pelas raízes' },
      { id: uuid(), text: 'Produzir glicose e liberar oxigênio' },
      { id: uuid(), text: 'Aumentar a temperatura das folhas' },
      { id: uuid(), text: 'Eliminar gás carbônico do solo' },
      { id: uuid(), text: 'Reduzir a luminosidade ambiente' },
    ],
    showAnswerBox: true,
  };
}

export function createObjectiveJustify(): ObjectiveJustifyData {
  return {
    prompt:
      'Assinale a alternativa correta sobre o ciclo da água e justifique sua resposta.',
    options: [
      { id: uuid(), text: 'A evaporação ocorre apenas nos oceanos.' },
      {
        id: uuid(),
        text: 'A condensação forma as nuvens na atmosfera.',
      },
      { id: uuid(), text: 'A precipitação nunca ocorre em forma sólida.' },
      {
        id: uuid(),
        text: 'O ciclo da água não envolve a ação do Sol.',
      },
    ],
    justifyLabel: 'Justificativa',
    justifyLines: 4,
  };
}

export function createSummation(): SummationData {
  return {
    prompt:
      'Sobre o Sistema Solar, considere as proposições abaixo.',
    items: [
      {
        id: uuid(),
        value: summationValue(0),
        text: 'A Terra é o terceiro planeta a partir do Sol.',
      },
      {
        id: uuid(),
        value: summationValue(1),
        text: 'Júpiter é o maior planeta do Sistema Solar.',
      },
      {
        id: uuid(),
        value: summationValue(2),
        text: 'A Lua é um planeta do Sistema Solar.',
      },
      {
        id: uuid(),
        value: summationValue(3),
        text: 'Mercúrio é o planeta mais próximo do Sol.',
      },
    ],
    instruction:
      'A soma dos números associados às proposições corretas é:',
    showSumBox: true,
  };
}

export function createDescriptive(): DescriptiveData {
  return {
    prompt:
      'Explique, com suas palavras, a importância da leitura no dia a dia. Dê pelo menos um exemplo.',
    lines: 8,
    showAnswerLabel: true,
    answerLabel: 'Resposta',
  };
}

export function createWordSearch(): WordSearchData {
  const words = ['LIVRO', 'ESCOLA', 'CANETA', 'SABER', 'LER'];
  const gridSize = 10;
  return {
    title: 'Encontre as palavras escondidas',
    words,
    gridSize,
    grid: generateWordSearch(words, gridSize),
  };
}

export function createMatchColumns(): MatchColumnsData {
  return {
    title: 'Ligue cada animal ao seu habitat',
    pairs: [
      { id: uuid(), left: 'Peixe', right: 'Oceano' },
      { id: uuid(), left: 'Leão', right: 'Savana' },
      { id: uuid(), left: 'Urso polar', right: 'Ártico' },
      { id: uuid(), left: 'Macaco', right: 'Floresta' },
    ],
    shuffleRight: true,
  };
}

export function createFillBlanks(): FillBlanksData {
  return {
    title: 'Complete o texto com as palavras do banco',
    text: 'A água do ___ é essencial para a vida. As plantas fazem ___ e liberam ___ no ar. Cuidar do meio ___ é responsabilidade de todos.',
    wordBank: ['planeta', 'fotossíntese', 'oxigênio', 'ambiente'],
    showWordBank: true,
  };
}

export function createBlock(type: BlockType): ActivityBlock {
  const factories: Record<BlockType, () => ActivityBlock['data']> = {
    header: createHeader,
    'multiple-choice': createMultipleChoice,
    objective: createObjective,
    'objective-justify': createObjectiveJustify,
    summation: createSummation,
    descriptive: createDescriptive,
    'word-search': createWordSearch,
    'match-columns': createMatchColumns,
    'fill-blanks': createFillBlanks,
  };

  return {
    id: uuid(),
    type,
    data: factories[type](),
  };
}

export function createInitialBlocks(): ActivityBlock[] {
  return [createBlock('header')];
}
