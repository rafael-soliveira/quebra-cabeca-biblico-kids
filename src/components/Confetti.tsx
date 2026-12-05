import { useMemo } from 'react';

const COLORS = ['#FF6B6B', '#FFD93D', '#4ECDC4', '#A29BFE', '#55EFB4', '#74B9FF', '#FD79A8'];

export function Confetti({ count = 70 }: { count?: number }) {
  const bits = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.9,
        dur: 2.2 + Math.random() * 1.8,
        size: 8 + Math.random() * 8,
        color: COLORS[i % COLORS.length],
        rot: Math.random() * 360,
        round: i % 3 === 0,
      })),
    [count]
  );
  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((b, i) => (
        <span
          key={i}
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.round ? b.size : b.size * 0.6,
            background: b.color,
            borderRadius: b.round ? '50%' : 2,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.dur}s`,
            transform: `rotate(${b.rot}deg)`,
          }}
        />
      ))}
    </div>
  );
}
