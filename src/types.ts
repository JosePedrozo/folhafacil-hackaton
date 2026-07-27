export type BlockType =
  | 'header'
  | 'multiple-choice'
  | 'objective'
  | 'objective-justify'
  | 'summation'
  | 'descriptive'
  | 'word-search'
  | 'match-columns'
  | 'fill-blanks';

export interface HeaderData {
  school: string;
  title: string;
  subject: string;
  grade: string;
  studentNameLabel: string;
  dateLabel: string;
  instructions: string;
}

export interface MultipleChoiceOption {
  id: string;
  text: string;
}

export interface MultipleChoiceData {
  prompt: string;
  options: MultipleChoiceOption[];
  showAnswerLines: boolean;
}

/** Questão objetiva clássica (A–E) com quadro de resposta */
export interface ObjectiveData {
  prompt: string;
  options: MultipleChoiceOption[];
  showAnswerBox: boolean;
}

/** Objetiva com espaço para justificar a alternativa */
export interface ObjectiveJustifyData {
  prompt: string;
  options: MultipleChoiceOption[];
  justifyLabel: string;
  justifyLines: number;
}

export interface SummationItem {
  id: string;
  value: number; // 01, 02, 04, 08, 16…
  text: string;
}

/** Questão somatória (estilo vestibular) */
export interface SummationData {
  prompt: string;
  items: SummationItem[];
  instruction: string;
  showSumBox: boolean;
}

export interface WordSearchData {
  title: string;
  words: string[];
  gridSize: number;
  grid: string[][];
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchColumnsData {
  title: string;
  pairs: MatchPair[];
  shuffleRight: boolean;
}

export interface FillBlanksData {
  title: string;
  text: string; // use ___ for blanks
  wordBank: string[];
  showWordBank: boolean;
}

/** Questão descritiva / discursiva */
export interface DescriptiveData {
  prompt: string;
  lines: number;
  showAnswerLabel: boolean;
  answerLabel: string;
}

export type BlockData =
  | HeaderData
  | MultipleChoiceData
  | ObjectiveData
  | ObjectiveJustifyData
  | SummationData
  | DescriptiveData
  | WordSearchData
  | MatchColumnsData
  | FillBlanksData;

export interface ActivityBlock {
  id: string;
  type: BlockType;
  data: BlockData;
}

export interface ActivityMeta {
  title: string;
}

export const BLOCK_LABELS: Record<BlockType, string> = {
  header: 'Cabeçalho',
  'multiple-choice': 'Múltipla escolha',
  objective: 'Objetiva',
  'objective-justify': 'Objetiva justificativa',
  summation: 'Somatória',
  descriptive: 'Descritiva',
  'word-search': 'Caça-palavras',
  'match-columns': 'Ligar colunas',
  'fill-blanks': 'Texto com lacunas',
};

export const BLOCK_HINTS: Record<BlockType, string> = {
  header: 'Escola, turma e dados do aluno',
  'multiple-choice': 'Pergunta com alternativas A–D',
  objective: 'Alternativas A–E com quadro de resposta',
  'objective-justify': 'Escolha a alternativa e justifique',
  summation: 'Proposições 01, 02, 04… some as corretas',
  descriptive: 'Resposta escrita com linhas pautadas',
  'word-search': 'Grade gerada automaticamente',
  'match-columns': 'Associe itens das duas colunas',
  'fill-blanks': 'Complete as lacunas no texto',
};

/** Valores padrão da somatória (potências de 2) */
export function summationValue(index: number): number {
  return 2 ** index;
}

export function formatSummationValue(value: number): string {
  return String(value).padStart(2, '0');
}
