const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function randomLetter(): string {
  return ALPHABET[Math.floor(Math.random() * ALPHABET.length)]!;
}

function normalizeWord(word: string): string {
  return word
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '');
}

type Direction = [number, number];

const DIRECTIONS: Direction[] = [
  [0, 1],
  [1, 0],
  [1, 1],
  [0, -1],
  [-1, 0],
  [-1, -1],
  [1, -1],
  [-1, 1],
];

function canPlace(
  grid: (string | null)[][],
  word: string,
  row: number,
  col: number,
  [dr, dc]: Direction,
): boolean {
  const size = grid.length;
  for (let i = 0; i < word.length; i++) {
    const r = row + i * dr;
    const c = col + i * dc;
    if (r < 0 || c < 0 || r >= size || c >= size) return false;
    const cell = grid[r]![c];
    if (cell !== null && cell !== word[i]) return false;
  }
  return true;
}

function place(
  grid: (string | null)[][],
  word: string,
  row: number,
  col: number,
  [dr, dc]: Direction,
): void {
  for (let i = 0; i < word.length; i++) {
    grid[row + i * dr]![col + i * dc] = word[i]!;
  }
}

export function generateWordSearch(
  words: string[],
  size: number,
): string[][] {
  const normalized = words
    .map(normalizeWord)
    .filter((w) => w.length > 0 && w.length <= size)
    .sort((a, b) => b.length - a.length);

  const grid: (string | null)[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => null),
  );

  for (const word of normalized) {
    let placed = false;
    const attempts = size * size * DIRECTIONS.length;

    for (let attempt = 0; attempt < attempts && !placed; attempt++) {
      const dir = DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)]!;
      const row = Math.floor(Math.random() * size);
      const col = Math.floor(Math.random() * size);
      if (canPlace(grid, word, row, col, dir)) {
        place(grid, word, row, col, dir);
        placed = true;
      }
    }
  }

  return grid.map((row) => row.map((cell) => cell ?? randomLetter()));
}
