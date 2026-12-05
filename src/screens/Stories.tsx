import { CheckIcon, BackIcon } from '../components/Icons';
import { LevelPicker } from '../components/LevelPicker';
import { SceneArt } from '../components/SceneArt';
import { useApp } from '../lib/app';
import { LEVELS } from '../lib/puzzle';
import { navigate, paths } from '../lib/router';
import { STORIES } from '../lib/stories';

export function Stories() {
  const { saved, sfx, setPieces } = useApp();
  const doneCount = STORIES.filter((s) => (saved.completed[s.id]?.length ?? 0) > 0).length;

  return (
    <div className="screen stories">
      <header className="topbar">
        <button type="button" className="icon-btn" aria-label="Voltar ao início" onClick={() => { sfx('click'); navigate(paths.home); }}>
          <BackIcon />
        </button>
        <div className="topbar-title">
          <h1>Escolha uma história</h1>
          <p>{doneCount} de {STORIES.length} histórias concluídas</p>
        </div>
        <span className="topbar-spacer" />
      </header>

      <main className="stories-body">
        <LevelPicker value={saved.pieces} onChange={(n) => { sfx('click'); setPieces(n); }} />

        <ul className="story-grid">
          {STORIES.map((story) => {
            const done = saved.completed[story.id] ?? [];
            return (
              <li key={story.id}>
                <button
                  type="button"
                  className="story-card"
                  onClick={() => {
                    sfx('click');
                    navigate(paths.play(story.id, saved.pieces));
                  }}
                >
                  <span className="story-thumb">
                    <SceneArt Scene={story.Scene} />
                    {done.length > 0 && (
                      <span className="story-badge" title="Concluída">
                        <CheckIcon />
                      </span>
                    )}
                  </span>
                  <span className="story-name">{story.name}</span>
                  <span className="story-ref">{story.reference}</span>
                  <span className="story-stars" aria-label={`Concluída com ${done.join(', ') || 'nenhuma'} peças`}>
                    {LEVELS.map((l) => (
                      <i key={l.pieces} className={done.includes(l.pieces) ? 'on' : ''} />
                    ))}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}
