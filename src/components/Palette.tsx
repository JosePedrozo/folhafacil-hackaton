import type { BlockType } from '../types';
import { BLOCK_HINTS, BLOCK_LABELS } from '../types';

const PALETTE: BlockType[] = [
  'header',
  'multiple-choice',
  'objective',
  'objective-justify',
  'summation',
  'descriptive',
  'word-search',
  'match-columns',
  'fill-blanks',
];

const ICONS: Record<BlockType, string> = {
  header: '▣',
  'multiple-choice': '◉',
  objective: 'ABC',
  'objective-justify': '✎',
  summation: 'Σ',
  descriptive: '¶',
  'word-search': '▦',
  'match-columns': '⇄',
  'fill-blanks': '___',
};

interface Props {
  onAdd: (type: BlockType) => void;
}

export function Palette({ onAdd }: Props) {
  return (
    <aside className="palette">
      <h2 className="panel-title">Blocos</h2>
      <p className="panel-hint">
        Clique para adicionar à folha A4. Arraste no preview para reordenar.
      </p>
      <ul className="palette__list">
        {PALETTE.map((type) => (
          <li key={type}>
            <button
              type="button"
              className="palette__item"
              onClick={() => onAdd(type)}
            >
              <span className="palette__icon" aria-hidden>
                {ICONS[type]}
              </span>
              <span className="palette__text">
                <strong>{BLOCK_LABELS[type]}</strong>
                <small>{BLOCK_HINTS[type]}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
