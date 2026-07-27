import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import type { ActivityBlock } from '../types';
import { SortableSheetBlock } from './SortableSheetBlock';

interface Props {
  blocks: ActivityBlock[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onReorder: (activeId: string, overId: string) => void;
  sheetRef: React.RefObject<HTMLDivElement | null>;
}

export function A4Preview({
  blocks,
  selectedId,
  onSelect,
  onReorder,
  sheetRef,
}: Props) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      onReorder(String(active.id), String(over.id));
    }
  };

  let questionCounter = 0;

  return (
    <div className="preview-stage" onClick={() => onSelect(null)}>
      <div className="preview-stage__label no-print">
        <span>Preview A4 · WYSIWYG</span>
        <span>210 × 297 mm</span>
      </div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={blocks.map((b) => b.id)}
          strategy={verticalListSortingStrategy}
        >
          <div
            ref={sheetRef}
            id="a4-sheet"
            className="a4-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            {blocks.map((block) => {
              const isQuestion = block.type !== 'header';
              if (isQuestion) questionCounter += 1;
              const qNum = isQuestion ? questionCounter : null;

              return (
                <SortableSheetBlock
                  key={block.id}
                  block={block}
                  questionNumber={qNum}
                  selected={selectedId === block.id}
                  onSelect={() => onSelect(block.id)}
                />
              );
            })}
            {blocks.length === 0 ? (
              <p className="a4-sheet__empty">
                Adicione blocos na barra lateral para montar a atividade.
              </p>
            ) : null}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
