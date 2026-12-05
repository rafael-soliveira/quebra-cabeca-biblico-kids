import { useCallback, useEffect, useRef, useState } from 'react';
import { Confetti } from '../components/Confetti';
import { BackIcon, EyeIcon, HomeIcon, RestartIcon } from '../components/Icons';
import { PuzzleArt, PuzzleBoard } from '../components/PuzzleBoard';
import { SceneArt } from '../components/SceneArt';
import { useApp } from '../lib/app';
import { isPlaced, isSolved, levelFor, placedCount, shuffledSlots, swapToCell, type PieceCount } from '../lib/puzzle';
import { navigate, paths } from '../lib/router';
import { nextStory, storyById } from '../lib/stories';

export function Game({ id, pieces }: { id: string; pieces: PieceCount }) {
  const story = storyById(id);
  useEffect(() => {
    if (!story) navigate(paths.stories, { replace: true });
  }, [story]);
  if (!story) return null;
  // `key` recria a partida inteira ao trocar de história ou de dificuldade.
  return <Round key={`${id}-${pieces}`} id={id} pieces={pieces} />;
}

function Round({ id, pieces }: { id: string; pieces: PieceCount }) {
  const story = storyById(id)!;
  const level = levelFor(pieces);
  const { sfx, vibrate, markCompleted } = useApp();

  const [slots, setSlots] = useState(() => shuffledSlots(level.pieces));
  const [selected, setSelected] = useState<number | null>(null);
  const [showModel, setShowModel] = useState(false);
  const [victory, setVictory] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const solved = isSolved(slots);
  const placed = placedCount(slots);
  const wasSolved = useRef(false);

  // Vitória: efeitos colaterais uma única vez (a guarda evita repetir quando o contexto muda).
  useEffect(() => {
    if (!solved || wasSolved.current) return;
    wasSolved.current = true;
    setSelected(null);
    setCelebrate(true);
    sfx('win');
    vibrate(60);
    markCompleted(id, pieces);
  }, [solved, id, pieces, sfx, vibrate, markCompleted]);

  // Abre a tela de parabéns depois de a imagem "fechar". Efeito separado: depende só de `celebrate`.
  useEffect(() => {
    if (!celebrate) return;
    const t = setTimeout(() => setVictory(true), 1500);
    return () => clearTimeout(t);
  }, [celebrate]);

  const applySwap = useCallback(
    (piece: number, cell: number) => {
      const next = swapToCell(slots, piece, cell);
      if (!next) {
        if (slots[piece] !== cell) sfx('error');
        setSelected(null);
        return;
      }
      const landed = isPlaced(next, piece) || next.some((c, i) => c === i && !isPlaced(slots, i));
      sfx(landed ? 'snap' : 'swap');
      vibrate(landed ? 25 : 10);
      setSlots(next);
      setSelected(null);
    },
    [slots, sfx, vibrate]
  );

  const onTap = useCallback(
    (piece: number) => {
      if (selected === null) {
        sfx('click');
        setSelected(piece);
      } else if (selected === piece) {
        sfx('click');
        setSelected(null);
      } else {
        applySwap(selected, slots[piece]);
      }
    },
    [selected, slots, applySwap, sfx]
  );

  const restart = () => {
    sfx('click');
    wasSolved.current = false;
    setSlots(shuffledSlots(level.pieces));
    setSelected(null);
    setVictory(false);
    setCelebrate(false);
  };

  const status = solved
    ? 'Muito bem! 🎉'
    : selected !== null
      ? 'Agora toque onde quer colocar'
      : 'Toque ou arraste as peças';

  const next = nextStory(id);

  return (
    <div className="screen game">
      <PuzzleArt Scene={story.Scene} />

      <header className="topbar">
        <button type="button" className="icon-btn" aria-label="Voltar às histórias" onClick={() => { sfx('click'); navigate(paths.stories); }}>
          <BackIcon />
        </button>
        <div className="topbar-title">
          <h1>{story.name}</h1>
          <p aria-live="polite">{status}</p>
        </div>
        <button type="button" className="icon-btn" aria-label="Embaralhar de novo" onClick={restart}>
          <RestartIcon />
        </button>
      </header>

      <main className="game-body">
        <div className="board-wrap">
          <PuzzleBoard cols={level.cols} rows={level.rows} slots={slots} selected={selected} solved={solved} onTap={onTap} onSwap={applySwap} />
        </div>

        <aside className="game-side">
          <button
            type="button"
            className={`model${showModel ? ' open' : ''}`}
            aria-pressed={showModel}
            aria-label="Ver o modelo da imagem"
            onPointerDown={() => setShowModel(true)}
            onPointerUp={() => setShowModel(false)}
            onPointerLeave={() => setShowModel(false)}
            onPointerCancel={() => setShowModel(false)}
            onContextMenu={(e) => e.preventDefault()}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setShowModel(true)}
            onKeyUp={() => setShowModel(false)}
            onBlur={() => setShowModel(false)}
          >
            <SceneArt Scene={story.Scene} />
            <span className="model-hint">
              <EyeIcon /> Segure para ver
            </span>
          </button>
          <div className="progress">
            <strong>
              {placed} de {level.pieces}
            </strong>
            <span>peças no lugar</span>
            <div className="progress-bar" aria-hidden="true">
              <i style={{ width: `${(placed / level.pieces) * 100}%` }} />
            </div>
          </div>
        </aside>
      </main>

      {celebrate && !victory && <Confetti />}

      {victory && (
        <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="victory-title">
          <Confetti count={90} />
          <div className="victory">
            <div className="victory-art">
              <SceneArt Scene={story.Scene} title={story.name} />
            </div>
            <h2 id="victory-title">Parabéns! 🎉</h2>
            <p className="victory-verse">
              <strong>{story.reference}</strong> — {story.description}
            </p>
            <div className="victory-actions">
              <button type="button" className="btn btn-success" onClick={() => { sfx('click'); navigate(paths.play(next.id, pieces)); }}>
                Próxima história
              </button>
              <button type="button" className="btn btn-primary" onClick={restart}>
                Jogar de novo
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => { sfx('click'); navigate(paths.stories); }}>
                Escolher outra
              </button>
              <button type="button" className="btn btn-link" onClick={() => { sfx('click'); navigate(paths.home); }}>
                <HomeIcon /> Início
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
