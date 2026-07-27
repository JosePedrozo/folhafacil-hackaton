import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { ActivityBlock } from '../types';
import { BLOCK_LABELS } from '../types';
import {
  DescriptiveBlock,
  FillBlanksBlock,
  HeaderBlock,
  MatchColumnsBlock,
  MultipleChoiceBlock,
  ObjectiveBlock,
  ObjectiveJustifyBlock,
  SummationBlock,
  WordSearchBlock,
} from './blocks/SheetBlocks';
import type {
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

interface Props {
  block: ActivityBlock;
  questionNumber: number | null;
  selected: boolean;
  onSelect: () => void;
}

export function SortableSheetBlock({
  block,
  questionNumber,
  selected,
  onSelect,
}: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.55 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`preview-block${selected ? ' is-selected' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <div className="preview-block__chrome no-print">
        <button
          type="button"
          className="preview-block__handle"
          aria-label={`Arrastar ${BLOCK_LABELS[block.type]}`}
          {...attributes}
          {...listeners}
        >
          ⠿
        </button>
        <span className="preview-block__label">
          {BLOCK_LABELS[block.type]}
        </span>
      </div>
      <SheetContent block={block} questionNumber={questionNumber} />
    </div>
  );
}

function SheetContent({
  block,
  questionNumber,
}: {
  block: ActivityBlock;
  questionNumber: number | null;
}) {
  const n = questionNumber ?? 1;

  switch (block.type) {
    case 'header':
      return <HeaderBlock data={block.data as HeaderData} />;
    case 'multiple-choice':
      return (
        <MultipleChoiceBlock
          data={block.data as MultipleChoiceData}
          number={n}
        />
      );
    case 'objective':
      return (
        <ObjectiveBlock data={block.data as ObjectiveData} number={n} />
      );
    case 'objective-justify':
      return (
        <ObjectiveJustifyBlock
          data={block.data as ObjectiveJustifyData}
          number={n}
        />
      );
    case 'summation':
      return (
        <SummationBlock data={block.data as SummationData} number={n} />
      );
    case 'descriptive':
      return (
        <DescriptiveBlock
          data={block.data as DescriptiveData}
          number={n}
        />
      );
    case 'word-search':
      return (
        <WordSearchBlock data={block.data as WordSearchData} number={n} />
      );
    case 'match-columns':
      return (
        <MatchColumnsBlock
          data={block.data as MatchColumnsData}
          number={n}
        />
      );
    case 'fill-blanks':
      return (
        <FillBlanksBlock data={block.data as FillBlanksData} number={n} />
      );
    default:
      return null;
  }
}

export function StaticSheetBlock({
  block,
  questionNumber,
}: {
  block: ActivityBlock;
  questionNumber: number | null;
}) {
  return (
    <div className="preview-block preview-block--static">
      <SheetContent block={block} questionNumber={questionNumber} />
    </div>
  );
}
