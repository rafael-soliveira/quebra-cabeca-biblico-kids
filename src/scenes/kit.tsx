/**
 * Kit de ilustração vetorial (SVG, estilo "flat" infantil).
 * Todas as cenas usam um viewBox 800x600 e são compostas com estas peças.
 */
import type { ReactNode } from 'react';

export const W = 800;
export const H = 600;

type P = { x?: number; y?: number; s?: number; children?: ReactNode };

/** Posiciona e escala um grupo. */
export function At({ x = 0, y = 0, s = 1, flip, children }: P & { flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>{children}</g>
  );
}

/* ───────────── Fundo ───────────── */

export function Gradient({ id, from, to, y2 = 1 }: { id: string; from: string; to: string; y2?: number }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2={y2}>
      <stop offset="0" stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  );
}

export function Sky({ id, from, to, h = H }: { id: string; from: string; to: string; h?: number }) {
  return (
    <>
      <defs>
        <Gradient id={id} from={from} to={to} />
      </defs>
      <rect width={W} height={h} fill={`url(#${id})`} />
    </>
  );
}

export function Sun({ x, y, r = 44, color = '#FFD93D' }: { x: number; y: number; r?: number; color?: string }) {
  const rays = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <g>
      <circle cx={x} cy={y} r={r * 2.1} fill={color} opacity={0.14} />
      <circle cx={x} cy={y} r={r * 1.55} fill={color} opacity={0.22} />
      {rays.map((a) => (
        <rect
          key={a}
          x={x - 4}
          y={y - r * 1.5}
          width={8}
          height={r * 0.45}
          rx={4}
          fill={color}
          transform={`rotate(${a} ${x} ${y})`}
        />
      ))}
      <circle cx={x} cy={y} r={r} fill={color} />
      <circle cx={x - r * 0.25} cy={y - r * 0.25} r={r * 0.55} fill="#FFF3A8" opacity={0.6} />
    </g>
  );
}

export function Moon({ x, y, r = 36 }: { x: number; y: number; r?: number }) {
  // Crescente feito com máscara: funciona sobre qualquer cor de fundo.
  const id = `moon-${Math.round(x)}-${Math.round(y)}`;
  return (
    <g>
      <defs>
        <mask id={id}>
          <rect x={x - r * 2} y={y - r * 2} width={r * 4} height={r * 4} fill="#fff" />
          <circle cx={x + r * 0.5} cy={y - r * 0.2} r={r * 0.85} fill="#000" />
        </mask>
      </defs>
      <circle cx={x} cy={y} r={r * 1.8} fill="#FFF8D6" opacity={0.14} />
      <circle cx={x} cy={y} r={r} fill="#FFF6C7" mask={`url(#${id})`} />
    </g>
  );
}

export function Cloud({ x, y, s = 1, fill = '#FFFFFF', opacity = 1 }: P & { fill?: string; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      <ellipse cx={0} cy={14} rx={62} ry={16} fill={fill} />
      <circle cx={-26} cy={0} r={22} fill={fill} />
      <circle cx={6} cy={-10} r={30} fill={fill} />
      <circle cx={36} cy={2} r={20} fill={fill} />
    </g>
  );
}

export function Star({ x, y, r = 10, fill = '#FFE066', rot = 0 }: { x: number; y: number; r?: number; fill?: string; rot?: number }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.45;
    return `${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`;
  }).join(' ');
  return <polygon points={pts} fill={fill} strokeLinejoin="round" transform={`rotate(${rot} ${x} ${y})`} />;
}

/** Estrela cintilante de 4 pontas. */
export function Sparkle({ x, y, r = 8, fill = '#FFFFFF', opacity = 1 }: { x: number; y: number; r?: number; fill?: string; opacity?: number }) {
  return (
    <path
      d={`M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z`}
      fill={fill}
      opacity={opacity}
    />
  );
}

/** Colina/chão ondulado preenchendo até o fim da cena. */
export function Hill({ y, color, amp = 36, phase = 0 }: { y: number; color: string; amp?: number; phase?: number }) {
  const p = phase;
  return (
    <path
      d={`M0 ${y + p} Q${W * 0.22} ${y - amp + p} ${W * 0.45} ${y} T${W * 0.9} ${y - p * 0.5} T${W + 80} ${y + amp * 0.3} V${H} H0Z`}
      fill={color}
    />
  );
}

export function Ground({ y, color, shade }: { y: number; color: string; shade?: string }) {
  return (
    <g>
      <rect x={0} y={y} width={W} height={H - y} fill={color} />
      {shade && <rect x={0} y={y} width={W} height={10} fill={shade} opacity={0.35} />}
    </g>
  );
}

export function Sea({ y, colors = ['#4FA8E8', '#2F86D1', '#1F6BB3'], amp = 14 }: { y: number; colors?: string[]; amp?: number }) {
  return (
    <g>
      {colors.map((c, i) => {
        const yy = y + i * ((H - y) / (colors.length + 0.6));
        const a = amp - i * 2;
        const d = `M0 ${yy} Q50 ${yy - a} 100 ${yy} T200 ${yy} T300 ${yy} T400 ${yy} T500 ${yy} T600 ${yy} T700 ${yy} T800 ${yy} V${H} H0Z`;
        return <path key={i} d={d} fill={c} />;
      })}
    </g>
  );
}

/* ───────────── Plantas ───────────── */

export function Tree({ x, y, s = 1, leaf = '#4CAF50', leaf2 = '#66BB6A', trunk = '#8D6E63', fruit }: P & { leaf?: string; leaf2?: string; trunk?: string; fruit?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={46} ry={8} fill="#000" opacity={0.12} />
      <path d="M-10 0 L-7 -70 L7 -70 L10 0Z" fill={trunk} />
      <path d="M2 0 L4 -70 L7 -70 L10 0Z" fill="#000" opacity={0.12} />
      <circle cx={-34} cy={-88} r={34} fill={leaf} />
      <circle cx={34} cy={-90} r={32} fill={leaf} />
      <circle cx={0} cy={-122} r={40} fill={leaf2} />
      <circle cx={0} cy={-84} r={38} fill={leaf2} />
      <circle cx={-14} cy={-132} r={16} fill="#fff" opacity={0.12} />
      {fruit && (
        <g fill={fruit}>
          <circle cx={-30} cy={-86} r={7} />
          <circle cx={26} cy={-100} r={7} />
          <circle cx={4} cy={-70} r={7} />
          <circle cx={-6} cy={-126} r={7} />
          <circle cx={38} cy={-76} r={6} />
        </g>
      )}
    </g>
  );
}

export function Palm({ x, y, s = 1 }: P) {
  const frond = (a: number) => (
    <path
      key={a}
      d="M0 0 Q40 -30 90 -6 Q44 -14 0 6Z"
      fill="#43A047"
      transform={`rotate(${a})`}
    />
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={34} ry={6} fill="#000" opacity={0.12} />
      <path d="M-8 0 Q-2 -70 -14 -150 L2 -150 Q10 -70 8 0Z" fill="#A1887F" />
      <g transform="translate(-6 -150)">{[-160, -120, -75, -30, 15, 60, 190].map(frond)}</g>
      <circle cx={-10} cy={-146} r={6} fill="#6D4C41" />
      <circle cx={0} cy={-142} r={6} fill="#6D4C41" />
    </g>
  );
}

export function Bush({ x, y, s = 1, color = '#43A047' }: P & { color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={-22} cy={-14} r={20} fill={color} />
      <circle cx={0} cy={-24} r={26} fill={color} />
      <circle cx={24} cy={-14} r={20} fill={color} />
      <circle cx={-6} cy={-30} r={10} fill="#fff" opacity={0.12} />
    </g>
  );
}

export function Flower({ x, y, s = 1, color = '#FF6B8B', center = '#FFD93D' }: P & { color?: string; center?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 Q-3 -16 0 -30" stroke="#2E7D32" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M0 -12 Q-14 -18 -16 -8 Q-4 -6 0 -12Z" fill="#43A047" />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={0} cy={-40} rx={5.5} ry={8} fill={color} transform={`rotate(${a} 0 -32)`} />
      ))}
      <circle cx={0} cy={-32} r={5} fill={center} />
    </g>
  );
}

export function Grass({ x, y, s = 1, color = '#2E7D32' }: P & { color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
      <path d="M-10 0 Q-12 -14 -16 -22 Q-6 -14 -4 0Z" />
      <path d="M-4 0 Q-2 -20 0 -30 Q4 -18 4 0Z" />
      <path d="M4 0 Q8 -14 16 -20 Q12 -8 10 0Z" />
    </g>
  );
}

export function Wheat({ x, y, s = 1 }: P) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 Q2 -40 0 -80" stroke="#C9A227" strokeWidth={3} fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <ellipse cx={-5} cy={-84 + i * 9} rx={4} ry={8} fill="#F2C94C" transform={`rotate(-25 -5 ${-84 + i * 9})`} />
          <ellipse cx={5} cy={-84 + i * 9} rx={4} ry={8} fill="#E5B93C" transform={`rotate(25 5 ${-84 + i * 9})`} />
        </g>
      ))}
      <ellipse cx={0} cy={-98} rx={3.5} ry={8} fill="#F2C94C" />
    </g>
  );
}

export function Rock({ x, y, s = 1, color = '#9E9E9E' }: P & { color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34 0 Q-38 -20 -18 -32 Q4 -42 26 -26 Q40 -14 36 0Z" fill={color} />
      <path d="M-10 -30 Q8 -38 22 -26 Q4 -28 -10 -30Z" fill="#fff" opacity={0.25} />
    </g>
  );
}

/* ───────────── Pessoas ───────────── */

export type Arms = { l: [number, number]; r: [number, number] };
export const ARMS = {
  down: { l: [-50, -52], r: [50, -52] },
  up: { l: [-52, -150], r: [52, -150] },
  out: { l: [-76, -100], r: [76, -100] },
  hold: { l: [-30, -66], r: [30, -66] },
  rightUp: { l: [-50, -52], r: [58, -148] },
  leftUp: { l: [-58, -148], r: [50, -52] },
  praying: { l: [-12, -96], r: [12, -96] },
  reach: { l: [-50, -52], r: [78, -96] },
} satisfies Record<string, Arms>;

type PersonProps = {
  x: number;
  y: number;
  s?: number;
  robe: string;
  /** cor das mangas (padrão: igual à túnica; útil quando a túnica é um gradiente) */
  sleeve?: string;
  sash?: string;
  skin?: string;
  hair?: string | null;
  hairStyle?: 'short' | 'long';
  cloth?: string; // pano na cabeça
  crown?: boolean;
  beard?: string;
  arms?: Arms;
  flip?: boolean;
  /** objeto desenhado na mão direita (coordenadas locais) */
  hold?: ReactNode;
  sad?: boolean;
};

export function Person({
  x,
  y,
  s = 1,
  robe,
  sleeve,
  sash,
  skin = '#F2C29B',
  hair = '#5D4037',
  hairStyle = 'short',
  cloth,
  crown,
  beard,
  arms = ARMS.down,
  flip,
  hold,
  sad,
}: PersonProps) {
  const [lx, ly] = arms.l;
  const [rx, ry] = arms.r;
  const sl = sleeve ?? robe;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={2} rx={50} ry={9} fill="#000" opacity={0.14} />
      {/* sandálias */}
      <ellipse cx={-17} cy={0} rx={13} ry={6} fill="#6D4C41" />
      <ellipse cx={17} cy={0} rx={13} ry={6} fill="#6D4C41" />
      {/* braços (atrás do corpo) */}
      <line x1={-22} y1={-108} x2={lx} y2={ly} stroke={sl} strokeWidth={19} strokeLinecap="round" />
      <line x1={-22} y1={-108} x2={lx} y2={ly} stroke="#000" strokeOpacity={0.08} strokeWidth={19} strokeLinecap="round" />
      {/* túnica */}
      <path d="M-27 -114 Q0 -128 27 -114 L47 -3 Q0 9 -47 -3Z" fill={robe} />
      <path d="M8 -120 L27 -114 L47 -3 Q28 5 10 6Z" fill="#000" opacity={0.1} />
      {sash && <path d="M-35 -64 Q0 -54 35 -64 L38 -50 Q0 -40 -38 -50Z" fill={sash} />}
      <path d="M-6 -118 L0 -96 L6 -118Z" fill={skin} />
      {/* braço direito (na frente) */}
      <line x1={22} y1={-108} x2={rx} y2={ry} stroke={sl} strokeWidth={19} strokeLinecap="round" />
      <circle cx={lx} cy={ly} r={9} fill={skin} />
      <circle cx={rx} cy={ry} r={9} fill={skin} />
      {hold && <g transform={`translate(${rx} ${ry})`}>{hold}</g>}
      {/* cabeça */}
      <rect x={-6} y={-134} width={12} height={16} fill={skin} />
      {hairStyle === 'long' && hair && <path d="M-31 -150 Q-34 -186 0 -186 Q34 -186 31 -150 L34 -106 L-34 -106Z" fill={hair} />}
      {beard && <path d="M-24 -146 Q-26 -108 0 -104 Q26 -108 24 -146 Q12 -128 0 -128 Q-12 -128 -24 -146Z" fill={beard} />}
      <circle cx={0} cy={-148} r={28} fill={skin} />
      <circle cx={-16} cy={-140} r={5.5} fill="#FF8A80" opacity={0.35} />
      <circle cx={16} cy={-140} r={5.5} fill="#FF8A80" opacity={0.35} />
      <circle cx={-9} cy={-150} r={3.4} fill="#3E2723" />
      <circle cx={9} cy={-150} r={3.4} fill="#3E2723" />
      <circle cx={-8} cy={-151.2} r={1.1} fill="#fff" />
      <circle cx={10} cy={-151.2} r={1.1} fill="#fff" />
      <path
        d={sad ? 'M-7 -134 Q0 -139 7 -134' : 'M-8 -137 Q0 -129 8 -137'}
        stroke="#8D3B2A"
        strokeWidth={2.6}
        fill="none"
        strokeLinecap="round"
      />
      {hair && !cloth && <path d="M-29 -146 Q-34 -184 0 -180 Q34 -184 29 -146 Q22 -166 0 -168 Q-22 -166 -29 -146Z" fill={hair} />}
      {cloth && (
        <g>
          <path d="M-32 -142 Q-36 -190 0 -188 Q36 -190 32 -142 L38 -108 L22 -116 Q22 -150 0 -158 Q-22 -150 -22 -116 L-38 -108Z" fill={cloth} />
          <path d="M-30 -164 Q0 -154 30 -164 L29 -156 Q0 -146 -29 -156Z" fill="#000" opacity={0.12} />
        </g>
      )}
      {crown && (
        <g>
          <path d="M-20 -170 L-24 -198 L-10 -184 L0 -202 L10 -184 L24 -198 L20 -170Z" fill="#FFC107" />
          <rect x={-20} y={-173} width={40} height={7} rx={2} fill="#FFB300" />
          <circle cx={0} cy={-185} r={3.2} fill="#E53935" />
          <circle cx={-12} cy={-176} r={2.4} fill="#42A5F5" />
          <circle cx={12} cy={-176} r={2.4} fill="#66BB6A" />
        </g>
      )}
    </g>
  );
}

/** Criança (menor, cabeça grande). */
export function Kid({ x, y, s = 1, shirt, skin = '#F2C29B', hair = '#5D4037', up, flip }: { x: number; y: number; s?: number; shirt: string; skin?: string; hair?: string; up?: boolean; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={2} rx={34} ry={7} fill="#000" opacity={0.14} />
      <rect x={-14} y={-26} width={10} height={26} rx={4} fill={skin} />
      <rect x={4} y={-26} width={10} height={26} rx={4} fill={skin} />
      <ellipse cx={-9} cy={0} rx={10} ry={5} fill="#6D4C41" />
      <ellipse cx={9} cy={0} rx={10} ry={5} fill="#6D4C41" />
      <line x1={-18} y1={-62} x2={up ? -34 : -30} y2={up ? -92 : -36} stroke={skin} strokeWidth={9} strokeLinecap="round" />
      <line x1={18} y1={-62} x2={up ? 34 : 30} y2={up ? -92 : -36} stroke={skin} strokeWidth={9} strokeLinecap="round" />
      <path d="M-20 -30 Q-24 -66 -12 -72 L12 -72 Q24 -66 20 -30Z" fill={shirt} />
      <circle cx={0} cy={-92} r={22} fill={skin} />
      <path d="M-22 -94 Q-24 -120 0 -118 Q24 -120 22 -94 Q14 -106 0 -106 Q-14 -106 -22 -94Z" fill={hair} />
      <circle cx={-7} cy={-92} r={2.8} fill="#3E2723" />
      <circle cx={7} cy={-92} r={2.8} fill="#3E2723" />
      <circle cx={-13} cy={-85} r={4.4} fill="#FF8A80" opacity={0.35} />
      <circle cx={13} cy={-85} r={4.4} fill="#FF8A80" opacity={0.35} />
      <path d="M-6 -83 Q0 -77 6 -83" stroke="#8D3B2A" strokeWidth={2.3} fill="none" strokeLinecap="round" />
    </g>
  );
}

/* ───────────── Animais ───────────── */

export function Sheep({ x, y, s = 1, flip }: P & { flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={2} rx={38} ry={7} fill="#000" opacity={0.13} />
      <rect x={-22} y={-26} width={7} height={26} rx={3} fill="#4E342E" />
      <rect x={14} y={-26} width={7} height={26} rx={3} fill="#4E342E" />
      <circle cx={-22} cy={-44} r={18} fill="#FAFAFA" />
      <circle cx={-4} cy={-54} r={22} fill="#FFFFFF" />
      <circle cx={18} cy={-44} r={19} fill="#FAFAFA" />
      <circle cx={0} cy={-36} r={22} fill="#F5F5F5" />
      <ellipse cx={34} cy={-50} rx={13} ry={15} fill="#4E342E" />
      <ellipse cx={26} cy={-62} rx={5} ry={8} fill="#4E342E" transform="rotate(-30 26 -62)" />
      <circle cx={37} cy={-54} r={2.4} fill="#fff" />
      <circle cx={37.5} cy={-54} r={1.2} fill="#000" />
    </g>
  );
}

export function Lion({ x, y, s = 1, flip }: P & { flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={2} rx={60} ry={9} fill="#000" opacity={0.14} />
      <path d="M-58 -34 Q-86 -44 -80 -76" stroke="#D69A3C" strokeWidth={8} fill="none" strokeLinecap="round" />
      <circle cx={-80} cy={-78} r={8} fill="#8D5524" />
      <rect x={-48} y={-26} width={14} height={26} rx={6} fill="#E0A94A" />
      <rect x={22} y={-26} width={14} height={26} rx={6} fill="#E0A94A" />
      <ellipse cx={-6} cy={-48} rx={56} ry={30} fill="#E8B04F" />
      <circle cx={52} cy={-62} r={38} fill="#B8741A" />
      <circle cx={52} cy={-62} r={30} fill="#8D5A14" opacity={0.35} />
      <circle cx={52} cy={-60} r={25} fill="#F0BE5E" />
      <circle cx={34} cy={-82} r={8} fill="#F0BE5E" />
      <circle cx={70} cy={-82} r={8} fill="#F0BE5E" />
      <ellipse cx={58} cy={-50} rx={13} ry={10} fill="#FFE3A8" />
      <ellipse cx={61} cy={-54} rx={5} ry={3.4} fill="#5D3A1A" />
      <circle cx={44} cy={-66} r={3} fill="#3E2723" />
      <circle cx={63} cy={-66} r={3} fill="#3E2723" />
      <path d="M56 -48 Q61 -42 68 -47" stroke="#5D3A1A" strokeWidth={2} fill="none" strokeLinecap="round" />
    </g>
  );
}

export function Fish({ x, y, s = 1, body = '#FF8A3D', fin = '#F4511E', flip }: P & { body?: string; fin?: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-26 0 L-48 -16 Q-42 0 -48 16Z" fill={fin} />
      <ellipse cx={0} cy={0} rx={30} ry={18} fill={body} />
      <path d="M-4 -16 Q8 -30 18 -14Z" fill={fin} />
      <path d="M2 -12 Q10 0 2 12" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} fill="none" />
      <circle cx={18} cy={-4} r={4.5} fill="#fff" />
      <circle cx={19.4} cy={-4} r={2.2} fill="#222" />
    </g>
  );
}

export function Dove({ x, y, s = 1, flip }: P & { flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-30 6 Q-50 -6 -52 -22 Q-30 -10 -10 -2Z" fill="#ECEFF1" />
      <ellipse cx={0} cy={0} rx={28} ry={13} fill="#FFFFFF" />
      <path d="M-4 -6 Q-8 -40 -34 -50 Q-14 -24 12 -4Z" fill="#E3EAF0" />
      <path d="M-6 -4 Q2 -36 30 -42 Q12 -18 14 -2Z" fill="#F7F9FA" />
      <circle cx={26} cy={-8} r={10} fill="#FFFFFF" />
      <path d="M34 -8 L44 -5 L34 -2Z" fill="#FFA726" />
      <circle cx={28} cy={-10} r={2.3} fill="#333" />
      <path d="M36 -4 Q50 -2 54 8" stroke="#43A047" strokeWidth={3} fill="none" strokeLinecap="round" />
      <ellipse cx={46} cy={2} rx={7} ry={3.5} fill="#66BB6A" transform="rotate(30 46 2)" />
    </g>
  );
}

export function Elephant({ x, y, s = 1, flip, color = '#90A4AE' }: P & { flip?: boolean; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={2} rx={66} ry={9} fill="#000" opacity={0.14} />
      <rect x={-46} y={-36} width={22} height={36} rx={9} fill={color} />
      <rect x={14} y={-36} width={22} height={36} rx={9} fill={color} />
      <ellipse cx={-6} cy={-60} rx={58} ry={36} fill={color} />
      <circle cx={46} cy={-70} r={30} fill={color} />
      <ellipse cx={26} cy={-66} rx={20} ry={26} fill="#78909C" />
      <path d="M62 -62 Q84 -48 76 -20 Q72 -14 66 -20 Q72 -44 56 -52Z" fill={color} />
      <circle cx={52} cy={-76} r={3.2} fill="#263238" />
      <path d="M70 -50 Q78 -48 82 -36" stroke="#fff" strokeWidth={2.4} fill="none" opacity={0.35} strokeLinecap="round" />
      <path d="M-64 -66 Q-80 -54 -72 -34" stroke={color} strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
}

export function Giraffe({ x, y, s = 1, flip }: P & { flip?: boolean }) {
  const spots: [number, number, number][] = [[-16, -56, 7], [10, -50, 6], [-2, -70, 5], [4, -120, 5], [8, -160, 5], [14, -196, 4]];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={2} rx={48} ry={8} fill="#000" opacity={0.13} />
      <rect x={-30} y={-46} width={10} height={46} rx={4} fill="#F2B84B" />
      <rect x={18} y={-46} width={10} height={46} rx={4} fill="#F2B84B" />
      <path d="M0 -70 L20 -70 L34 -190 L14 -190Z" fill="#F7C75D" />
      <ellipse cx={-4} cy={-58} rx={40} ry={26} fill="#F7C75D" />
      <ellipse cx={34} cy={-204} rx={24} ry={16} fill="#F7C75D" transform="rotate(-8 34 -204)" />
      <rect x={20} y={-228} width={4} height={16} rx={2} fill="#8D5524" />
      <rect x={34} y={-230} width={4} height={16} rx={2} fill="#8D5524" />
      <circle cx={22} cy={-230} r={4} fill="#8D5524" />
      <circle cx={36} cy={-232} r={4} fill="#8D5524" />
      <circle cx={40} cy={-208} r={3} fill="#3E2723" />
      <ellipse cx={52} cy={-196} rx={8} ry={6} fill="#F2B84B" />
      <path d="M-38 -66 Q-52 -50 -46 -32" stroke="#C98A2B" strokeWidth={4} fill="none" strokeLinecap="round" />
      <g fill="#C98A2B" opacity={0.85}>
        {spots.map(([sx, sy, sr], i) => (
          <circle key={i} cx={sx} cy={sy} r={sr} />
        ))}
      </g>
    </g>
  );
}

export function Camel({ x, y, s = 1, flip }: P & { flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={2} rx={64} ry={9} fill="#000" opacity={0.14} />
      <rect x={-42} y={-56} width={10} height={56} rx={4} fill="#C8975A" />
      <rect x={28} y={-56} width={10} height={56} rx={4} fill="#C8975A" />
      <path d="M-56 -70 Q-56 -112 -30 -100 Q-18 -118 0 -100 Q14 -74 46 -86 L40 -60 Q0 -40 -56 -50Z" fill="#D9A869" />
      <path d="M36 -86 Q52 -116 60 -138 L76 -134 Q70 -108 56 -84Z" fill="#D9A869" />
      <ellipse cx={74} cy={-138} rx={19} ry={12} fill="#D9A869" />
      <circle cx={70} cy={-142} r={3} fill="#3E2723" />
      <path d="M-56 -66 Q-70 -56 -64 -34" stroke="#B88246" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M-10 -80 L0 -80 L0 -58 L-10 -58Z" fill="#C0392B" opacity={0.9} />
      <path d="M-22 -92 Q0 -82 22 -92 L22 -84 Q0 -74 -22 -84Z" fill="#E67E22" opacity={0.9} />
    </g>
  );
}

export function Donkey({ x, y, s = 1, flip }: P & { flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={2} rx={52} ry={8} fill="#000" opacity={0.14} />
      <rect x={-34} y={-44} width={9} height={44} rx={4} fill="#8D8D8D" />
      <rect x={22} y={-44} width={9} height={44} rx={4} fill="#8D8D8D" />
      <ellipse cx={-4} cy={-62} rx={46} ry={24} fill="#A8A8A8" />
      <path d="M26 -72 L50 -108 L68 -96 L50 -62Z" fill="#A8A8A8" />
      <ellipse cx={62} cy={-92} rx={22} ry={15} fill="#A8A8A8" transform="rotate(20 62 -92)" />
      <ellipse cx={76} cy={-84} rx={10} ry={8} fill="#E0D4C3" />
      <ellipse cx={46} cy={-116} rx={5} ry={16} fill="#8D8D8D" transform="rotate(-12 46 -116)" />
      <circle cx={62} cy={-98} r={3} fill="#222" />
      <path d="M-48 -68 Q-62 -54 -54 -34" stroke="#707070" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M-24 -84 L8 -84 L10 -54 L-26 -54Z" fill="#C0392B" opacity={0.9} />
    </g>
  );
}

/* ───────────── Construções e objetos ───────────── */

export function Tent({ x, y, s = 1, color = '#D7A86E' }: P & { color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={90} ry={10} fill="#000" opacity={0.15} />
      <path d="M-84 0 L0 -108 L84 0Z" fill={color} />
      <path d="M0 -108 L84 0 L30 0Z" fill="#000" opacity={0.12} />
      <path d="M-20 0 L0 -62 L20 0Z" fill="#4E342E" />
      <path d="M0 -108 L0 -124" stroke="#6D4C41" strokeWidth={4} />
      <path d="M0 -124 L18 -118 L0 -112Z" fill="#E53935" />
    </g>
  );
}

export function Basket({ x, y, s = 1 }: P) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 -26 Q0 -70 30 -26" stroke="#8D6E63" strokeWidth={5} fill="none" />
      <path d="M-34 -28 L34 -28 L26 0 L-26 0Z" fill="#B98B5E" />
      <path d="M-30 -18 L30 -18 M-28 -8 L28 -8" stroke="#8D6234" strokeWidth={2} />
    </g>
  );
}

export function Torch({ x, y, s = 1 }: P) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-5} y={-50} width={10} height={50} rx={3} fill="#6D4C41" />
      <path d="M0 -102 Q22 -76 16 -58 Q10 -46 0 -46 Q-10 -46 -16 -58 Q-22 -76 0 -102Z" fill="#FF7043" />
      <path d="M0 -88 Q12 -72 8 -60 Q4 -52 0 -52 Q-4 -52 -8 -60 Q-12 -72 0 -88Z" fill="#FFCA28" />
    </g>
  );
}

export function Trumpet({ x, y, s = 1 }: P) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -4 L52 -4 L74 -18 L74 14 L52 4 L0 4Z" fill="#FFC107" />
      <path d="M0 -4 L52 -4 L74 -18 L74 -8 L52 -2 L0 -1Z" fill="#fff" opacity={0.35} />
      <rect x={-6} y={-6} width={10} height={12} rx={3} fill="#FFB300" />
    </g>
  );
}

/** Pedras de muro (tijolos) dentro de um retângulo. */
export function Bricks({ x, y, w, h, color = '#D9B382', line = '#B88C57', bw = 40, bh = 24 }: { x: number; y: number; w: number; h: number; color?: string; line?: string; bw?: number; bh?: number }) {
  const rows = Math.ceil(h / bh);
  const lines: ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const yy = y + r * bh;
    lines.push(<line key={`h${r}`} x1={x} x2={x + w} y1={yy} y2={yy} stroke={line} strokeWidth={2} />);
    const off = r % 2 ? bw / 2 : 0;
    for (let cx = x + off; cx < x + w; cx += bw) {
      if (cx > x) lines.push(<line key={`v${r}-${cx}`} x1={cx} x2={cx} y1={yy} y2={Math.min(yy + bh, y + h)} stroke={line} strokeWidth={2} />);
    }
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={color} />
      {lines}
    </g>
  );
}

export function Rays({ x, y, n = 9, len = 600, color = '#FFF4B0', opacity = 0.22, spread = 150 }: { x: number; y: number; n?: number; len?: number; color?: string; opacity?: number; spread?: number }) {
  return (
    <g opacity={opacity} fill={color}>
      {Array.from({ length: n }, (_, i) => {
        const a = -spread / 2 + (spread / (n - 1)) * i;
        return <path key={i} d={`M${x} ${y} L${x - 16} ${y + len} L${x + 16} ${y + len}Z`} transform={`rotate(${a} ${x} ${y})`} />;
      })}
    </g>
  );
}

/** Gerador pseudo-aleatório determinístico (as cenas precisam ser estáveis). */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function Heart({ x, y, s = 1, fill = '#FF5C7A' }: P & { fill?: string }) {
  return (
    <path
      d="M0 8 C-18 -6 -14 -22 0 -14 C14 -22 18 -6 0 8Z"
      fill={fill}
      transform={`translate(${x} ${y}) scale(${s})`}
    />
  );
}
