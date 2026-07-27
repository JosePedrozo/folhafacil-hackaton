import { useCallback, useMemo, useRef, useState } from 'react';
import { arrayMove } from '@dnd-kit/sortable';
import { Toolbar } from './components/Toolbar';
import { Palette } from './components/Palette';
import { A4Preview } from './components/A4Preview';
import { EditorPanel } from './components/EditorPanel';
import type { ActivityBlock, BlockType } from './types';
import { createBlock, createInitialBlocks } from './utils/defaults';
import { exportToPdf } from './utils/exportPdf';
import './App.css';

function App() {
  const [blocks, setBlocks] = useState<ActivityBlock[]>(createInitialBlocks);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  const effectiveSelectedId = selectedId ?? blocks[0]?.id ?? null;

  const addBlock = useCallback((type: BlockType) => {
    const block = createBlock(type);
    setBlocks((prev) => [...prev, block]);
    setSelectedId(block.id);
  }, []);

  const updateBlock = useCallback((next: ActivityBlock) => {
    setBlocks((prev) => prev.map((b) => (b.id === next.id ? next : b)));
  }, []);

  const removeBlock = useCallback((id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
    setSelectedId((cur) => (cur === id ? null : cur));
  }, []);

  const reorder = useCallback((activeId: string, overId: string) => {
    setBlocks((prev) => {
      const oldIndex = prev.findIndex((b) => b.id === activeId);
      const newIndex = prev.findIndex((b) => b.id === overId);
      if (oldIndex < 0 || newIndex < 0) return prev;
      return arrayMove(prev, oldIndex, newIndex);
    });
  }, []);

  const handlePrint = () => window.print();

  const handleExportPdf = async () => {
    const el = sheetRef.current;
    if (!el) return;
    setExporting(true);
    try {
      const header = blocks.find((b) => b.type === 'header');
      const raw =
        header && 'title' in header.data
          ? String(header.data.title)
          : 'atividade';
      const slug =
        raw
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^a-z0-9-]/g, '') || 'atividade';
      await exportToPdf(el, `folhafacil-${slug}.pdf`);
    } finally {
      setExporting(false);
    }
  };

  const selected = useMemo(
    () => blocks.find((b) => b.id === effectiveSelectedId) ?? null,
    [blocks, effectiveSelectedId],
  );

  return (
    <div className="app">
      <Toolbar
        exporting={exporting}
        onPrint={handlePrint}
        onExportPdf={handleExportPdf}
        blockCount={blocks.length}
      />
      <main className="workspace">
        <Palette onAdd={addBlock} />
        <A4Preview
          blocks={blocks}
          selectedId={effectiveSelectedId}
          onSelect={setSelectedId}
          onReorder={reorder}
          sheetRef={sheetRef}
        />
        <EditorPanel
          block={selected}
          onChange={updateBlock}
          onRemove={removeBlock}
        />
      </main>
    </div>
  );
}

export default App;
