import type {
  DescriptiveData,
  FillBlanksData,
  HeaderData,
  MatchColumnsData,
  MatchPair,
  MultipleChoiceData,
  ObjectiveData,
  ObjectiveJustifyData,
  SummationData,
  WordSearchData,
} from '../../types';
import { formatSummationValue } from '../../types';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function HeaderBlock({ data }: { data: HeaderData }) {
  return (
    <header className="sheet-header">
      <div className="sheet-header__top">
        <p className="sheet-header__school">{data.school || '—'}</p>
        <p className="sheet-header__meta">
          {data.subject}
          {data.grade ? ` · ${data.grade}` : ''}
        </p>
      </div>
      <h1 className="sheet-header__title">{data.title || 'Atividade'}</h1>
      <div className="sheet-header__fields">
        <div className="sheet-field">
          <span>{data.studentNameLabel}:</span>
          <span className="sheet-field__line" />
        </div>
        <div className="sheet-field sheet-field--short">
          <span>{data.dateLabel}:</span>
          <span className="sheet-field__line" />
        </div>
      </div>
      {data.instructions ? (
        <p className="sheet-header__instructions">{data.instructions}</p>
      ) : null}
    </header>
  );
}

export function MultipleChoiceBlock({
  data,
  number,
}: {
  data: MultipleChoiceData;
  number: number;
}) {
  return (
    <section className="sheet-block sheet-mc">
      <p className="sheet-block__prompt">
        <strong>{number}.</strong> {data.prompt}
      </p>
      <ul className="sheet-mc__options">
        {data.options.map((opt, i) => (
          <li key={opt.id}>
            <span className="sheet-mc__bullet" aria-hidden>
              ({LETTERS[i]})
            </span>
            <span className="sheet-mc__circle" />
            {opt.text}
          </li>
        ))}
      </ul>
      {data.showAnswerLines ? (
        <div className="sheet-lines" aria-hidden>
          <span />
          <span />
        </div>
      ) : null}
    </section>
  );
}

export function ObjectiveBlock({
  data,
  number,
}: {
  data: ObjectiveData;
  number: number;
}) {
  return (
    <section className="sheet-block sheet-obj">
      <p className="sheet-block__prompt">
        <strong>{number}.</strong> {data.prompt}
      </p>
      <ul className="sheet-mc__options">
        {data.options.map((opt, i) => (
          <li key={opt.id}>
            <span className="sheet-mc__bullet" aria-hidden>
              ({LETTERS[i]})
            </span>
            <span className="sheet-mc__circle" />
            {opt.text}
          </li>
        ))}
      </ul>
      {data.showAnswerBox ? (
        <div className="sheet-answer-box">
          <span>Resposta:</span>
          <span className="sheet-answer-box__slot" />
        </div>
      ) : null}
    </section>
  );
}

export function ObjectiveJustifyBlock({
  data,
  number,
}: {
  data: ObjectiveJustifyData;
  number: number;
}) {
  const lines = Array.from(
    { length: Math.max(2, Math.min(8, data.justifyLines)) },
    (_, i) => i,
  );

  return (
    <section className="sheet-block sheet-obj-justify">
      <p className="sheet-block__prompt">
        <strong>{number}.</strong> {data.prompt}
      </p>
      <ul className="sheet-mc__options">
        {data.options.map((opt, i) => (
          <li key={opt.id}>
            <span className="sheet-mc__bullet" aria-hidden>
              ({LETTERS[i]})
            </span>
            <span className="sheet-mc__circle" />
            {opt.text}
          </li>
        ))}
      </ul>
      <div className="sheet-answer-box">
        <span>Alternativa:</span>
        <span className="sheet-answer-box__slot" />
      </div>
      <p className="sheet-justify__label">
        {data.justifyLabel || 'Justificativa'}:
      </p>
      <div className="sheet-lines" aria-hidden>
        {lines.map((i) => (
          <span key={i} />
        ))}
      </div>
    </section>
  );
}

export function SummationBlock({
  data,
  number,
}: {
  data: SummationData;
  number: number;
}) {
  return (
    <section className="sheet-block sheet-sum">
      <p className="sheet-block__prompt">
        <strong>{number}.</strong> {data.prompt}
      </p>
      <ul className="sheet-sum__items">
        {data.items.map((item) => (
          <li key={item.id}>
            <span className="sheet-sum__value">
              ({formatSummationValue(item.value)})
            </span>
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
      <p className="sheet-sum__instruction">
        {data.instruction ||
          'A soma dos números associados às proposições corretas é:'}
      </p>
      {data.showSumBox ? (
        <div className="sheet-sum__box">
          <span>Soma</span>
          <span className="sheet-sum__field" />
        </div>
      ) : null}
    </section>
  );
}

export function DescriptiveBlock({
  data,
  number,
}: {
  data: DescriptiveData;
  number: number;
}) {
  const lines = Array.from(
    { length: Math.max(3, Math.min(16, data.lines)) },
    (_, i) => i,
  );

  return (
    <section className="sheet-block sheet-desc">
      <p className="sheet-block__prompt">
        <strong>{number}.</strong> {data.prompt}
      </p>
      {data.showAnswerLabel ? (
        <p className="sheet-justify__label">
          {data.answerLabel || 'Resposta'}:
        </p>
      ) : null}
      <div className="sheet-lines sheet-lines--desc" aria-hidden>
        {lines.map((i) => (
          <span key={i} />
        ))}
      </div>
    </section>
  );
}

export function WordSearchBlock({
  data,
  number,
}: {
  data: WordSearchData;
  number: number;
}) {
  return (
    <section className="sheet-block sheet-ws">
      <p className="sheet-block__prompt">
        <strong>{number}.</strong> {data.title}
      </p>
      <div className="sheet-ws__layout">
        <table className="sheet-ws__grid">
          <tbody>
            {data.grid.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="sheet-ws__words">
          {data.words.map((word) => (
            <li key={word}>{word}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function shuffledRights(pairs: MatchPair[]): string[] {
  const copy = pairs.map((p) => p.right);
  const seed = pairs.map((p) => p.left + p.right).join('|');
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  for (let i = copy.length - 1; i > 0; i--) {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    const j = Math.abs(h) % (i + 1);
    const tmp = copy[i]!;
    copy[i] = copy[j]!;
    copy[j] = tmp;
  }
  return copy;
}

export function MatchColumnsBlock({
  data,
  number,
}: {
  data: MatchColumnsData;
  number: number;
}) {
  const rightItems = data.shuffleRight
    ? shuffledRights(data.pairs)
    : data.pairs.map((p) => p.right);

  return (
    <section className="sheet-block sheet-match">
      <p className="sheet-block__prompt">
        <strong>{number}.</strong> {data.title}
      </p>
      <div className="sheet-match__cols">
        <ol className="sheet-match__left">
          {data.pairs.map((pair, i) => (
            <li key={pair.id}>
              <span className="sheet-match__num">{i + 1}.</span>
              <span>{pair.left}</span>
              <span className="sheet-match__dot" />
            </li>
          ))}
        </ol>
        <ol className="sheet-match__right" start={1}>
          {rightItems.map((text, i) => (
            <li key={`${text}-${i}`}>
              <span className="sheet-match__dot" />
              <span className="sheet-match__letter">
                ({LETTERS[i]})
              </span>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FillBlanksBlock({
  data,
  number,
}: {
  data: FillBlanksData;
  number: number;
}) {
  const parts = data.text.split(/(___+)/g);

  return (
    <section className="sheet-block sheet-blanks">
      <p className="sheet-block__prompt">
        <strong>{number}.</strong> {data.title}
      </p>
      {data.showWordBank && data.wordBank.length > 0 ? (
        <p className="sheet-blanks__bank">
          <strong>Banco de palavras:</strong>{' '}
          {data.wordBank.join(' · ')}
        </p>
      ) : null}
      <p className="sheet-blanks__text">
        {parts.map((part, i) =>
          /^_+$/.test(part) ? (
            <span key={i} className="sheet-blanks__gap">
              {'\u00A0'.repeat(12)}
            </span>
          ) : (
            <span key={i}>{part}</span>
          ),
        )}
      </p>
    </section>
  );
}
