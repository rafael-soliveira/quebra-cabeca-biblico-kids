import { useMemo, useState, type FormEvent } from 'react';
import { BackIcon, LockIcon } from '../components/Icons';
import { useApp } from '../lib/app';
import { navigate, paths } from '../lib/router';
import { STORIES } from '../lib/stories';

/** Pergunta simples de adulto: criança de 4 anos não resolve, e não há PIN fixo no código. */
function Gate({ onPass }: { onPass: () => void }) {
  const [a, b] = useMemo(() => [6 + Math.floor(Math.random() * 4), 6 + Math.floor(Math.random() * 4)], []);
  const [value, setValue] = useState('');
  const [wrong, setWrong] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (Number(value) === a * b) onPass();
    else {
      setWrong(true);
      setValue('');
    }
  };

  return (
    <form className="card gate" onSubmit={submit}>
      <span className="gate-icon"><LockIcon /></span>
      <h2>Área dos pais</h2>
      <p>Para continuar, resolva:</p>
      <p className="gate-q">{a} × {b} = ?</p>
      <input
        className="input"
        inputMode="numeric"
        pattern="[0-9]*"
        autoFocus
        value={value}
        onChange={(e) => { setValue(e.target.value.replace(/\D/g, '')); setWrong(false); }}
        aria-label="Resposta"
        aria-invalid={wrong}
      />
      {wrong && <p className="error" role="alert">Resposta incorreta. Tente novamente.</p>}
      <button type="submit" className="btn btn-primary" disabled={!value}>Entrar</button>
    </form>
  );
}

export function Parents() {
  const { saved, sfx, setSound, setVibration, resetProgress } = useApp();
  const [open, setOpen] = useState(false);
  const doneCount = Object.values(saved.completed).filter((l) => l.length > 0).length;

  return (
    <div className="screen parents">
      <header className="topbar">
        <button type="button" className="icon-btn" aria-label="Voltar ao início" onClick={() => { sfx('click'); navigate(paths.home); }}>
          <BackIcon />
        </button>
        <div className="topbar-title">
          <h1>Área dos pais</h1>
          <p>Configurações e informações</p>
        </div>
        <span className="topbar-spacer" />
      </header>

      <main className="parents-body">
        {!open ? (
          <Gate onPass={() => setOpen(true)} />
        ) : (
          <>
            <section className="card">
              <label className="row">
                <span>Sons e efeitos</span>
                <input type="checkbox" className="switch" checked={saved.sound} onChange={(e) => setSound(e.target.checked)} />
              </label>
              <label className="row">
                <span>Vibração (em celulares)</span>
                <input type="checkbox" className="switch" checked={saved.vibration} onChange={(e) => setVibration(e.target.checked)} />
              </label>
            </section>

            <section className="card">
              <h2>Progresso</h2>
              <p>{doneCount} de {STORIES.length} histórias concluídas neste aparelho.</p>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => {
                  if (confirm('Apagar todo o progresso deste aparelho?')) resetProgress();
                }}
              >
                Apagar progresso
              </button>
            </section>

            <section className="card about">
              <h2>Sobre</h2>
              <p>
                Quebra-cabeças com histórias da Bíblia, de 6 a 12 peças, para crianças a partir de 4 anos.
                Sem anúncios, sem compras e sem coleta de dados pessoais: o progresso fica somente neste aparelho.
              </p>
              <p className="fineprint">Versão 2.0</p>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
