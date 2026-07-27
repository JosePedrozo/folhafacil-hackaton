import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { v4 as uuid } from 'uuid';
import type { ActivityBlock } from '../types';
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
import { formatSummationValue, summationValue } from '../types';
import { generateWordSearch } from '../utils/wordSearch';

interface Props {
  block: ActivityBlock | null;
  onChange: (block: ActivityBlock) => void;
  onRemove: (id: string) => void;
}

export function EditorPanel({ block, onChange, onRemove }: Props) {
  if (!block) {
    return (
      <aside className="editor">
        <h2 className="panel-title">Editor</h2>
        <p className="panel-hint">
          Selecione um bloco na folha A4 para editar o conteúdo.
        </p>
        <div className="editor__empty">
          <span>←</span>
          Clique em qualquer bloco do preview
        </div>
      </aside>
    );
  }

  const update = (data: ActivityBlock['data']) =>
    onChange({ ...block, data });

  return (
    <aside className="editor">
      <div className="editor__head">
        <h2 className="panel-title">Editor</h2>
        {block.type !== 'header' ? (
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => onRemove(block.id)}
          >
            Remover
          </button>
        ) : null}
      </div>

      {block.type === 'header' ? (
        <HeaderEditor
          data={block.data as HeaderData}
          onChange={update}
        />
      ) : null}
      {block.type === 'multiple-choice' ? (
        <MultipleChoiceEditor
          data={block.data as MultipleChoiceData}
          onChange={update}
        />
      ) : null}
      {block.type === 'objective' ? (
        <ObjectiveEditor
          data={block.data as ObjectiveData}
          onChange={update}
        />
      ) : null}
      {block.type === 'objective-justify' ? (
        <ObjectiveJustifyEditor
          data={block.data as ObjectiveJustifyData}
          onChange={update}
        />
      ) : null}
      {block.type === 'summation' ? (
        <SummationEditor
          data={block.data as SummationData}
          onChange={update}
        />
      ) : null}
      {block.type === 'descriptive' ? (
        <DescriptiveEditor
          data={block.data as DescriptiveData}
          onChange={update}
        />
      ) : null}
      {block.type === 'word-search' ? (
        <WordSearchEditor
          data={block.data as WordSearchData}
          onChange={update}
        />
      ) : null}
      {block.type === 'match-columns' ? (
        <MatchColumnsEditor
          data={block.data as MatchColumnsData}
          onChange={update}
        />
      ) : null}
      {block.type === 'fill-blanks' ? (
        <FillBlanksEditor
          data={block.data as FillBlanksData}
          onChange={update}
        />
      ) : null}
    </aside>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

function HeaderEditor({
  data,
  onChange,
}: {
  data: HeaderData;
  onChange: (d: HeaderData) => void;
}) {
  const set = <K extends keyof HeaderData>(key: K, value: HeaderData[K]) =>
    onChange({ ...data, [key]: value });

  return (
    <div className="editor__form">
      <Field label="Escola">
        <input
          value={data.school}
          onChange={(e) => set('school', e.target.value)}
        />
      </Field>
      <Field label="Título da atividade">
        <input
          value={data.title}
          onChange={(e) => set('title', e.target.value)}
        />
      </Field>
      <div className="field-row">
        <Field label="Disciplina">
          <input
            value={data.subject}
            onChange={(e) => set('subject', e.target.value)}
          />
        </Field>
        <Field label="Turma / Ano">
          <input
            value={data.grade}
            onChange={(e) => set('grade', e.target.value)}
          />
        </Field>
      </div>
      <Field label="Instruções">
        <textarea
          rows={3}
          value={data.instructions}
          onChange={(e) => set('instructions', e.target.value)}
        />
      </Field>
    </div>
  );
}

function MultipleChoiceEditor({
  data,
  onChange,
}: {
  data: MultipleChoiceData;
  onChange: (d: MultipleChoiceData) => void;
}) {
  return (
    <div className="editor__form">
      <Field label="Enunciado">
        <textarea
          rows={3}
          value={data.prompt}
          onChange={(e) => onChange({ ...data, prompt: e.target.value })}
        />
      </Field>
      <fieldset className="fieldset">
        <legend>Alternativas</legend>
        {data.options.map((opt, i) => (
          <div key={opt.id} className="option-row">
            <span className="option-row__letter">
              {String.fromCharCode(65 + i)}
            </span>
            <input
              value={opt.text}
              onChange={(e) => {
                const options = data.options.map((o) =>
                  o.id === opt.id ? { ...o, text: e.target.value } : o,
                );
                onChange({ ...data, options });
              }}
            />
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              disabled={data.options.length <= 2}
              onClick={() =>
                onChange({
                  ...data,
                  options: data.options.filter((o) => o.id !== opt.id),
                })
              }
            >
              ×
            </button>
          </div>
        ))}
        {data.options.length < 6 ? (
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() =>
              onChange({
                ...data,
                options: [
                  ...data.options,
                  { id: uuid(), text: 'Nova alternativa' },
                ],
              })
            }
          >
            + Alternativa
          </button>
        ) : null}
      </fieldset>
      <label className="check">
        <input
          type="checkbox"
          checked={data.showAnswerLines}
          onChange={(e) =>
            onChange({ ...data, showAnswerLines: e.target.checked })
          }
        />
        Mostrar linhas para justificar
      </label>
    </div>
  );
}

function OptionsEditor({
  options,
  max = 5,
  onChange,
}: {
  options: MultipleChoiceData['options'];
  max?: number;
  onChange: (options: MultipleChoiceData['options']) => void;
}) {
  return (
    <fieldset className="fieldset">
      <legend>Alternativas</legend>
      {options.map((opt, i) => (
        <div key={opt.id} className="option-row">
          <span className="option-row__letter">
            {String.fromCharCode(65 + i)}
          </span>
          <input
            value={opt.text}
            onChange={(e) => {
              onChange(
                options.map((o) =>
                  o.id === opt.id ? { ...o, text: e.target.value } : o,
                ),
              );
            }}
          />
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            disabled={options.length <= 2}
            onClick={() => onChange(options.filter((o) => o.id !== opt.id))}
          >
            ×
          </button>
        </div>
      ))}
      {options.length < max ? (
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() =>
            onChange([
              ...options,
              { id: uuid(), text: 'Nova alternativa' },
            ])
          }
        >
          + Alternativa
        </button>
      ) : null}
    </fieldset>
  );
}

function ObjectiveEditor({
  data,
  onChange,
}: {
  data: ObjectiveData;
  onChange: (d: ObjectiveData) => void;
}) {
  return (
    <div className="editor__form">
      <Field label="Enunciado">
        <textarea
          rows={3}
          value={data.prompt}
          onChange={(e) => onChange({ ...data, prompt: e.target.value })}
        />
      </Field>
      <OptionsEditor
        options={data.options}
        max={5}
        onChange={(options) => onChange({ ...data, options })}
      />
      <label className="check">
        <input
          type="checkbox"
          checked={data.showAnswerBox}
          onChange={(e) =>
            onChange({ ...data, showAnswerBox: e.target.checked })
          }
        />
        Mostrar quadro de resposta
      </label>
    </div>
  );
}

function ObjectiveJustifyEditor({
  data,
  onChange,
}: {
  data: ObjectiveJustifyData;
  onChange: (d: ObjectiveJustifyData) => void;
}) {
  return (
    <div className="editor__form">
      <Field label="Enunciado">
        <textarea
          rows={3}
          value={data.prompt}
          onChange={(e) => onChange({ ...data, prompt: e.target.value })}
        />
      </Field>
      <OptionsEditor
        options={data.options}
        max={5}
        onChange={(options) => onChange({ ...data, options })}
      />
      <Field label="Rótulo da justificativa">
        <input
          value={data.justifyLabel}
          onChange={(e) =>
            onChange({ ...data, justifyLabel: e.target.value })
          }
        />
      </Field>
      <Field label={`Linhas de justificativa (${data.justifyLines})`}>
        <input
          type="range"
          min={2}
          max={8}
          value={data.justifyLines}
          onChange={(e) =>
            onChange({ ...data, justifyLines: Number(e.target.value) })
          }
        />
      </Field>
    </div>
  );
}

function SummationEditor({
  data,
  onChange,
}: {
  data: SummationData;
  onChange: (d: SummationData) => void;
}) {
  const reindex = (items: SummationData['items']) =>
    items.map((item, i) => ({ ...item, value: summationValue(i) }));

  return (
    <div className="editor__form">
      <Field label="Enunciado">
        <textarea
          rows={3}
          value={data.prompt}
          onChange={(e) => onChange({ ...data, prompt: e.target.value })}
        />
      </Field>
      <fieldset className="fieldset">
        <legend>Proposições</legend>
        {data.items.map((item) => (
          <div key={item.id} className="option-row">
            <span className="option-row__letter">
              {formatSummationValue(item.value)}
            </span>
            <input
              value={item.text}
              onChange={(e) =>
                onChange({
                  ...data,
                  items: data.items.map((it) =>
                    it.id === item.id ? { ...it, text: e.target.value } : it,
                  ),
                })
              }
            />
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              disabled={data.items.length <= 2}
              onClick={() =>
                onChange({
                  ...data,
                  items: reindex(
                    data.items.filter((it) => it.id !== item.id),
                  ),
                })
              }
            >
              ×
            </button>
          </div>
        ))}
        {data.items.length < 6 ? (
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() =>
              onChange({
                ...data,
                items: reindex([
                  ...data.items,
                  {
                    id: uuid(),
                    value: 0,
                    text: 'Nova proposição',
                  },
                ]),
              })
            }
          >
            + Proposição
          </button>
        ) : null}
      </fieldset>
      <Field label="Texto da soma">
        <textarea
          rows={2}
          value={data.instruction}
          onChange={(e) =>
            onChange({ ...data, instruction: e.target.value })
          }
        />
      </Field>
      <label className="check">
        <input
          type="checkbox"
          checked={data.showSumBox}
          onChange={(e) =>
            onChange({ ...data, showSumBox: e.target.checked })
          }
        />
        Mostrar quadro da soma
      </label>
    </div>
  );
}

function DescriptiveEditor({
  data,
  onChange,
}: {
  data: DescriptiveData;
  onChange: (d: DescriptiveData) => void;
}) {
  return (
    <div className="editor__form">
      <Field label="Enunciado">
        <textarea
          rows={4}
          value={data.prompt}
          onChange={(e) => onChange({ ...data, prompt: e.target.value })}
        />
      </Field>
      <Field label={`Linhas para resposta (${data.lines})`}>
        <input
          type="range"
          min={3}
          max={16}
          value={data.lines}
          onChange={(e) =>
            onChange({ ...data, lines: Number(e.target.value) })
          }
        />
      </Field>
      <label className="check">
        <input
          type="checkbox"
          checked={data.showAnswerLabel}
          onChange={(e) =>
            onChange({ ...data, showAnswerLabel: e.target.checked })
          }
        />
        Mostrar rótulo da resposta
      </label>
      {data.showAnswerLabel ? (
        <Field label="Rótulo">
          <input
            value={data.answerLabel}
            onChange={(e) =>
              onChange({ ...data, answerLabel: e.target.value })
            }
          />
        </Field>
      ) : null}
    </div>
  );
}

function WordSearchEditor({
  data,
  onChange,
}: {
  data: WordSearchData;
  onChange: (d: WordSearchData) => void;
}) {
  const [draft, setDraft] = useState(data.words.join('\n'));

  useEffect(() => {
    setDraft(data.words.join('\n'));
  }, [data.words]);

  const applyWords = (raw: string, gridSize = data.gridSize) => {
    const words = raw
      .split('\n')
      .map((w) => w.trim())
      .filter(Boolean);
    setDraft(words.join('\n'));
    onChange({
      ...data,
      words,
      gridSize,
      grid: generateWordSearch(words, gridSize),
    });
  };

  return (
    <div className="editor__form">
      <Field label="Título">
        <input
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
        />
      </Field>
      <Field label="Palavras (uma por linha)">
        <textarea
          rows={6}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={(e) => applyWords(e.target.value)}
        />
      </Field>
      <Field label={`Tamanho da grade (${data.gridSize}×${data.gridSize})`}>
        <input
          type="range"
          min={8}
          max={14}
          value={data.gridSize}
          onChange={(e) => applyWords(draft, Number(e.target.value))}
        />
      </Field>
      <button
        type="button"
        className="btn btn--secondary"
        onClick={() => applyWords(draft)}
      >
        Regenerar grade
      </button>
      <p className="panel-hint" style={{ margin: 0 }}>
        Ao sair do campo ou clicar em Regenerar, a grade é atualizada.
      </p>
    </div>
  );
}

function MatchColumnsEditor({
  data,
  onChange,
}: {
  data: MatchColumnsData;
  onChange: (d: MatchColumnsData) => void;
}) {
  return (
    <div className="editor__form">
      <Field label="Enunciado">
        <input
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
        />
      </Field>
      <fieldset className="fieldset">
        <legend>Pares (esquerda → direita)</legend>
        {data.pairs.map((pair) => (
          <div key={pair.id} className="pair-row">
            <input
              value={pair.left}
              placeholder="Coluna A"
              onChange={(e) =>
                onChange({
                  ...data,
                  pairs: data.pairs.map((p) =>
                    p.id === pair.id ? { ...p, left: e.target.value } : p,
                  ),
                })
              }
            />
            <span>→</span>
            <input
              value={pair.right}
              placeholder="Coluna B"
              onChange={(e) =>
                onChange({
                  ...data,
                  pairs: data.pairs.map((p) =>
                    p.id === pair.id ? { ...p, right: e.target.value } : p,
                  ),
                })
              }
            />
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              disabled={data.pairs.length <= 2}
              onClick={() =>
                onChange({
                  ...data,
                  pairs: data.pairs.filter((p) => p.id !== pair.id),
                })
              }
            >
              ×
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() =>
            onChange({
              ...data,
              pairs: [
                ...data.pairs,
                { id: uuid(), left: 'Item', right: 'Correspondência' },
              ],
            })
          }
        >
          + Par
        </button>
      </fieldset>
      <label className="check">
        <input
          type="checkbox"
          checked={data.shuffleRight}
          onChange={(e) =>
            onChange({ ...data, shuffleRight: e.target.checked })
          }
        />
        Embaralhar coluna da direita na impressão
      </label>
    </div>
  );
}

function FillBlanksEditor({
  data,
  onChange,
}: {
  data: FillBlanksData;
  onChange: (d: FillBlanksData) => void;
}) {
  return (
    <div className="editor__form">
      <Field label="Título">
        <input
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
        />
      </Field>
      <Field label="Texto (use ___ para lacunas)">
        <textarea
          rows={5}
          value={data.text}
          onChange={(e) => onChange({ ...data, text: e.target.value })}
        />
      </Field>
      <Field label="Banco de palavras (vírgula ou linha)">
        <textarea
          rows={3}
          value={data.wordBank.join(', ')}
          onChange={(e) =>
            onChange({
              ...data,
              wordBank: e.target.value
                .split(/[,\n]/)
                .map((w) => w.trim())
                .filter(Boolean),
            })
          }
        />
      </Field>
      <label className="check">
        <input
          type="checkbox"
          checked={data.showWordBank}
          onChange={(e) =>
            onChange({ ...data, showWordBank: e.target.checked })
          }
        />
        Mostrar banco de palavras
      </label>
    </div>
  );
}
