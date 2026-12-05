import { SceneArt } from '../components/SceneArt';
import { PlayIcon, SoundIcon } from '../components/Icons';
import { useApp } from '../lib/app';
import { navigate, paths } from '../lib/router';
import { storyById } from '../lib/stories';

const HERO = ['noe', 'davi', 'criacao'] as const;

export function Home() {
  const { saved, sfx, setSound } = useApp();
  return (
    <main className="screen home">
      <button
        type="button"
        className="icon-btn corner"
        aria-label={saved.sound ? 'Desligar sons' : 'Ligar sons'}
        onClick={() => setSound(!saved.sound)}
      >
        <SoundIcon on={saved.sound} />
      </button>

      <div className="hero" aria-hidden="true">
        {HERO.map((id, i) => {
          const story = storyById(id)!;
          return (
            <div key={id} className={`hero-card hero-${i}`}>
              <SceneArt Scene={story.Scene} />
            </div>
          );
        })}
      </div>

      <h1 className="logo">
        <span>Quebra-Cabeça</span>
        <small>Bíblico para Crianças</small>
      </h1>

      <div className="home-actions">
        <button
          type="button"
          className="btn btn-primary btn-xl"
          onClick={() => {
            sfx('click');
            navigate(paths.stories);
          }}
        >
          <PlayIcon /> Jogar
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            sfx('click');
            navigate(paths.parents);
          }}
        >
          Área dos pais
        </button>
      </div>

      <p className="fineprint">Para crianças a partir de 4 anos · Sem anúncios · Sem compras</p>
    </main>
  );
}
