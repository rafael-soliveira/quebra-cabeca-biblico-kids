import { useRef, useState, type ComponentType, type KeyboardEvent, type PointerEvent } from 'react';
import { isPlaced } from '../lib/puzzle';

const ART_ID = 'puzzle-art';

type Props = {
  cols: number;
  rows: number;
  slots: number[];
  selected: number | null;
  solved: boolean;
  onTap: (piece: number) => void;
  onSwap: (piece: number, cell: number) => void;
};

type Gesture = { piece: number; sx: number; sy: number; offX: number; offY: number; moved: boolean };

/**
 * Tabuleiro. A ilustração precisa estar definida em um <g id="puzzle-art">
 * (ver <PuzzleArt/>). Cada peça é um recorte (viewBox) da mesma ilustração
 * vetorial, então nunca fica pixelada. Toque em duas peças ou arraste para trocar.
 */
export function PuzzleBoard({ cols, rows, slots, selected, solved, onTap, onSwap }: Props) {
  const boardRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const [drag, setDrag] = useState<{ piece: number; left: number; top: number } | null>(null);

  const cw = 800 / cols;
  const ch = 600 / rows;

  const down = (e: PointerEvent<HTMLDivElement>, piece: number) => {
    if (solved || isPlaced(slots, piece) || !boardRef.current) return;
    const board = boardRef.current.getBoundingClientRect();
    const el = e.currentTarget.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    gesture.current = { piece, sx: e.clientX, sy: e.clientY, offX: el.left - board.left, offY: el.top - board.top, moved: false };
  };

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g) return;
    const dx = e.clientX - g.sx;
    const dy = e.clientY - g.sy;
    if (!g.moved && Math.hypot(dx, dy) < 10) return;
    g.moved = true;
    setDrag({ piece: g.piece, left: g.offX + dx, top: g.offY + dy });
  };

  const up = (e: PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    gesture.current = null;
    setDrag(null);
    if (!g || !boardRef.current) return;
    if (!g.moved) {
      onTap(g.piece);
      return;
    }
    const board = boardRef.current.getBoundingClientRect();
    const col = Math.min(cols - 1, Math.max(0, Math.floor(((e.clientX - board.left) / board.width) * cols)));
    const row = Math.min(rows - 1, Math.max(0, Math.floor(((e.clientY - board.top) / board.height) * rows)));
    onSwap(g.piece, row * cols + col);
  };

  const cancel = () => {
    gesture.current = null;
    setDrag(null);
  };

  const key = (e: KeyboardEvent<HTMLDivElement>, piece: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!solved && !isPlaced(slots, piece)) onTap(piece);
    }
  };

  return (
    <div ref={boardRef} className={`board${solved ? ' solved' : ''}`} role="group" aria-label="Quebra-cabeça">
      {slots.map((cell, piece) => {
        const placed = isPlaced(slots, piece);
        const dragging = drag?.piece === piece;
        const style = {
          width: `${100 / cols}%`,
          height: `${100 / rows}%`,
          left: dragging ? `${drag.left}px` : `${(cell % cols) * (100 / cols)}%`,
          top: dragging ? `${drag.top}px` : `${Math.floor(cell / cols) * (100 / rows)}%`,
        };
        const px = piece % cols;
        const py = Math.floor(piece / cols);
        return (
          <div
            key={piece}
            className={`piece${placed ? ' placed' : ''}${selected === piece ? ' selected' : ''}${dragging ? ' dragging' : ''}`}
            style={style}
            role="button"
            tabIndex={placed || solved ? -1 : 0}
            aria-label={`Peça ${piece + 1}${placed ? ', no lugar certo' : ''}`}
            aria-pressed={selected === piece}
            onPointerDown={(e) => down(e, piece)}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={cancel}
            onKeyDown={(e) => key(e, piece)}
          >
            <svg className="face" viewBox={`${px * cw} ${py * ch} ${cw} ${ch}`} preserveAspectRatio="none" aria-hidden="true">
              <use href={`#${ART_ID}`} />
            </svg>
          </div>
        );
      })}
    </div>
  );
}

/** Define a ilustração uma única vez; todas as peças a reutilizam via <use>. */
export function PuzzleArt({ Scene }: { Scene: ComponentType }) {
  return (
    <svg className="art-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <g id={ART_ID}>
          <Scene />
        </g>
      </defs>
    </svg>
  );
}
