import { LEVELS, type PieceCount } from '../lib/puzzle';

export function LevelPicker({ value, onChange }: { value: PieceCount; onChange: (n: PieceCount) => void }) {
  return (
    <div className="level-picker" role="radiogroup" aria-label="Quantidade de peças">
      {LEVELS.map((l) => (
        <button
          key={l.pieces}
          type="button"
          role="radio"
          aria-checked={value === l.pieces}
          className={`level-option${value === l.pieces ? ' active' : ''}`}
          onClick={() => onChange(l.pieces)}
        >
          <span className="level-grid" style={{ gridTemplateColumns: `repeat(${l.cols}, 1fr)` }} aria-hidden="true">
            {Array.from({ length: l.pieces }, (_, i) => (
              <i key={i} />
            ))}
          </span>
          <span className="level-text">
            <strong>{l.pieces} peças</strong>
            <small>{l.name}</small>
          </span>
        </button>
      ))}
    </div>
  );
}
