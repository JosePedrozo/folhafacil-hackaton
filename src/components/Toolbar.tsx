interface Props {
  exporting: boolean;
  onPrint: () => void;
  onExportPdf: () => void;
  blockCount: number;
}

export function Toolbar({
  exporting,
  onPrint,
  onExportPdf,
  blockCount,
}: Props) {
  return (
    <header className="toolbar no-print">
      <div className="toolbar__brand">
        <div>
          <p className="brand-name">FolhaFácil</p>
          <p className="brand-tag">Atividades prontas para imprimir</p>
        </div>
      </div>

      <div className="toolbar__actions">
        <span className="toolbar__meta">
          {blockCount} {blockCount === 1 ? 'bloco' : 'blocos'}
        </span>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={onPrint}
          disabled={blockCount === 0}
        >
          Imprimir
        </button>
        <button
          type="button"
          className="btn btn--primary"
          onClick={onExportPdf}
          disabled={exporting || blockCount === 0}
        >
          {exporting ? 'Gerando PDF…' : 'Exportar PDF'}
        </button>
      </div>
    </header>
  );
}
