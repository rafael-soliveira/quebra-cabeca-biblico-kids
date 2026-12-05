import type { ComponentType } from 'react';

/** Ilustração completa (4:3), vetorial: nítida em qualquer tamanho de tela. */
export function SceneArt({ Scene, title }: { Scene: ComponentType; title?: string }) {
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className="scene-art"
    >
      <Scene />
    </svg>
  );
}
