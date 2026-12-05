import {
  ARMS, Bush, Cloud, Donkey, Flower, Grass, Heart, Hill, Kid, Palm, Person, Rays, Rock, Sea, Sheep, Sky,
  Sparkle, Star, Sun, Tree, rng, W,
} from './kit';

const JESUS_BASE = {
  robe: '#FAF7F0',
  sash: '#4A78C2',
  hair: '#7A4A24',
  beard: '#7A4A24',
  hairStyle: 'long' as const,
};

/* 12 ─ O Nascimento de Jesus */
export function Nascimento() {
  const rand = rng(5);
  return (
    <g>
      <Sky id="g-nasc" from="#0C1747" to="#34479E" />
      {Array.from({ length: 30 }, (_, i) => (
        <Star key={i} x={rand() * W} y={rand() * 280} r={2 + rand() * 3} fill="#FFFFFF" rot={i * 13} />
      ))}
      <Rays x={400} y={90} n={7} len={420} color="#FFF3A8" opacity={0.2} spread={34} />
      <circle cx={400} cy={90} r={64} fill="#FFE066" opacity={0.2} />
      <Star x={400} y={90} r={46} fill="#FFE066" />
      <Sparkle x={400} y={90} r={74} fill="#FFF8CC" opacity={0.85} />
      <Hill y={400} color="#2B3A82" amp={24} phase={12} />
      {/* casinhas de Belém ao fundo */}
      {[[60, 380, 70], [150, 392, 56], [660, 384, 66], [740, 396, 54]].map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x} y={y - 38} width={w} height={38} fill="#C9A66B" opacity={0.7} />
          <rect x={x + w / 2 - 6} y={y - 20} width={12} height={20} fill="#FFD93D" opacity={0.85} />
        </g>
      ))}
      <Hill y={470} color="#1E2B66" amp={18} phase={-6} />

      {/* estábulo */}
      <g>
        <rect x={170} y={250} width={14} height={240} fill="#7A5230" />
        <rect x={616} y={250} width={14} height={240} fill="#7A5230" />
        <path d="M140 262 L400 170 L660 262Z" fill="#9A6A3F" />
        <path d="M400 170 L660 262 L400 262Z" fill="#000" opacity={0.12} />
        <path d="M186 262 L400 196 L614 262" stroke="#6D4C2A" strokeWidth={5} fill="none" />
        <path d="M184 270 H616 V490 H184Z" fill="#FFB74D" opacity={0.15} />
        <circle cx={400} cy={420} r={150} fill="#FFD66B" opacity={0.15} />
        {/* feno */}
        <path d="M184 490 Q400 440 616 490 V520 H184Z" fill="#E8C468" />
      </g>
      <rect x={0} y={500} width={W} height={100} fill="#3A4A2A" />
      <path d="M0 500 Q400 480 800 500 V600 H0Z" fill="#46562F" />

      {/* manjedoura com o bebê */}
      <g>
        <path d="M330 520 L470 520 L490 478 L310 478Z" fill="#8D5A2B" />
        <rect x={322} y={472} width={156} height={14} rx={5} fill="#A06E3A" />
        <path d="M340 480 Q400 456 460 480Z" fill="#F4D77A" />
        <ellipse cx={400} cy={470} rx={46} ry={16} fill="#FFFFFF" />
        <circle cx={364} cy={462} r={19} fill="#F6C7A0" />
        <path d="M346 462 Q364 436 382 462Z" fill="#FFFFFF" />
        <circle cx={358} cy={464} r={2.4} fill="#3E2723" />
        <circle cx={372} cy={464} r={2.4} fill="#3E2723" />
        <path d="M358 471 Q365 476 372 471" stroke="#8D3B2A" strokeWidth={2} fill="none" strokeLinecap="round" />
        <circle cx={364} cy={462} r={34} fill="#FFE9A0" opacity={0.22} />
      </g>
      <Person x={250} y={556} s={1.15} robe="#3F68B8" sash="#FFFFFF" cloth="#EAF1FF" hair={null} arms={ARMS.praying} />
      <Person x={550} y={556} s={1.15} robe="#A8794A" sash="#4E342E" hair="#3E2723" beard="#3E2723" arms={ARMS.hold} flip />
      <Sheep x={110} y={560} s={0.85} />
      <Donkey x={716} y={548} s={0.85} flip />
      <Grass x={40} y={590} color="#5E7A3A" />
      <Grass x={770} y={592} color="#5E7A3A" />
    </g>
  );
}

/* 13 ─ Jesus abençoa as crianças */
export function Jesus() {
  const rand = rng(11);
  return (
    <g>
      <Sky id="g-jesus" from="#8FD3F6" to="#F1FBFF" />
      <Sun x={680} y={90} r={40} />
      <Cloud x={150} y={100} s={1} />
      <Cloud x={430} y={60} s={0.7} opacity={0.9} />
      <Hill y={360} color="#A7DE8C" amp={26} phase={14} />
      <Tree x={90} y={440} s={1.05} />
      <Tree x={730} y={430} s={0.9} />
      <Hill y={440} color="#79CB6B" amp={22} phase={-8} />
      <Hill y={500} color="#5DB95F" amp={16} phase={8} />

      <Person x={400} y={540} s={1.5} {...JESUS_BASE} arms={ARMS.out} />
      <Kid x={218} y={560} s={1.25} shirt="#FF7A7A" hair="#5D4037" up />
      <Kid x={298} y={574} s={1.05} shirt="#4DA3FF" skin="#C68642" hair="#2B1B12" />
      <Kid x={512} y={576} s={1.05} shirt="#FFD93D" skin="#8D5524" hair="#1B120C" />
      <Kid x={598} y={562} s={1.25} shirt="#5ED87A" skin="#FDE0C8" hair="#D9A441" up flip />
      <Heart x={300} y={300} s={1.2} />
      <Heart x={520} y={290} s={1.4} fill="#FF8FA3" />
      <Heart x={640} y={330} s={0.9} />
      <Heart x={170} y={340} s={0.9} fill="#FF8FA3" />
      {Array.from({ length: 12 }, (_, i) => (
        <Flower
          key={i}
          x={20 + i * 68 + rand() * 20}
          y={590 + rand() * 6}
          s={1 + rand() * 0.2}
          color={['#FF6B8B', '#FFD93D', '#FFFFFF', '#B388FF'][i % 4]}
        />
      ))}
    </g>
  );
}

/* 14 ─ Moisés e a Sarça */
export function Moises() {
  const flame = (x: number, y: number, s: number, c1: string, c2: string, k: string) => (
    <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -90 Q34 -56 26 -24 Q20 -4 0 0 Q-20 -4 -26 -24 Q-34 -56 0 -90Z" fill={c1} />
      <path d="M0 -62 Q16 -40 12 -22 Q8 -10 0 -10 Q-8 -10 -12 -22 Q-16 -40 0 -62Z" fill={c2} />
    </g>
  );
  return (
    <g>
      <Sky id="g-moises" from="#FF9A5C" to="#FFE7B8" />
      <Sun x={190} y={250} r={50} color="#FFD93D" />
      <path d="M300 420 L470 230 L640 420Z" fill="#B5694B" />
      <path d="M470 230 L640 420 L520 420Z" fill="#000" opacity={0.12} />
      <path d="M560 420 L700 300 L840 420Z" fill="#C5795A" />
      <Hill y={420} color="#E0A96B" amp={20} phase={10} />
      <Hill y={490} color="#D69A55" amp={18} phase={-8} />
      <path d="M0 540 Q400 500 800 548 V600 H0Z" fill="#C68A47" />

      {/* sarça ardente */}
      <circle cx={580} cy={430} r={150} fill="#FFD66B" opacity={0.2} />
      <circle cx={580} cy={430} r={100} fill="#FFE08A" opacity={0.28} />
      <g>
        <path d="M520 520 Q500 470 540 450 Q530 410 580 420 Q600 390 640 430 Q670 440 650 490 Q664 520 640 524Z" fill="#6B8F3A" />
        <path d="M530 520 L540 480 M580 520 L580 470 M620 520 L632 480" stroke="#5B3A1E" strokeWidth={7} strokeLinecap="round" />
      </g>
      {flame(540, 470, 1.0, '#FF7043', '#FFCA28', 'f1')}
      {flame(600, 440, 1.5, '#FF5722', '#FFD54F', 'f2')}
      {flame(650, 480, 0.9, '#FF7043', '#FFCA28', 'f3')}
      {flame(575, 500, 0.8, '#FF8A3D', '#FFE082', 'f4')}
      <Sparkle x={500} y={330} r={9} fill="#FFE082" />
      <Sparkle x={680} y={340} r={11} fill="#FFE082" />
      <Sparkle x={590} y={300} r={8} fill="#FFFFFF" />

      <Sheep x={96} y={560} s={0.75} />
      <Rock x={40} y={590} s={0.8} color="#B07A4A" />
      {/* sandálias deixadas no chão */}
      <g fill="#6D4C41">
        <ellipse cx={380} cy={580} rx={20} ry={7} />
        <ellipse cx={420} cy={588} rx={20} ry={7} />
      </g>
      <Person
        x={270}
        y={560}
        s={1.35}
        robe="#8F7B5B"
        sash="#5D4A2B"
        hair="#D5D5D5"
        beard="#E8E8E8"
        arms={ARMS.reach}
        hold={<g><rect x={-3.5} y={-180} width={7} height={230} rx={3.5} fill="#7A4B22" /><path d="M-3 -180 Q-18 -200 0 -208" stroke="#7A4B22" strokeWidth={7} fill="none" strokeLinecap="round" /></g>}
      />
      <Rock x={730} y={580} s={0.9} color="#B07A4A" />
    </g>
  );
}

/* 15 ─ Jesus acalma a tempestade */
export function Tempestade() {
  const rain = Array.from({ length: 22 }, (_, i) => {
    const x = 20 + i * 17;
    const y = 130 + ((i * 53) % 140);
    return <path key={i} d={`M${x} ${y} l-10 26`} stroke="#CFE3F7" strokeWidth={3} strokeLinecap="round" opacity={0.75} />;
  });
  return (
    <g>
      <Sky id="g-temp" from="#434E6C" to="#9EBBE0" />
      {/* luz rompendo as nuvens */}
      <Rays x={600} y={60} n={7} len={520} color="#FFF3B0" opacity={0.32} spread={60} />
      <Sun x={600} y={80} r={34} />
      <Cloud x={190} y={90} s={1.7} fill="#2F3A56" />
      <Cloud x={420} y={130} s={1.4} fill="#3A4663" />
      <Cloud x={90} y={210} s={1.3} fill="#38445F" />
      <Cloud x={300} y={230} s={1.1} fill="#46526E" />
      <Cloud x={690} y={170} s={0.9} fill="#E9F1FA" />
      <path d="M244 160 L214 230 L242 230 L220 296 L284 208 L254 208 L272 160Z" fill="#FFE04D" />
      {rain}
      <Sea y={350} colors={['#3E6FA5', '#2D5A8E', '#1F4673']} amp={26} />

      {/* barco */}
      <g transform="translate(400 400) rotate(-5)">
        <path d="M-190 0 L190 0 Q160 100 90 112 L-90 112 Q-160 100 -190 0Z" fill="#A5703E" />
        <path d="M-190 0 L190 0 L184 22 L-184 22Z" fill="#C48A52" />
        <path d="M-120 56 Q0 74 120 56" stroke="#7A4B22" strokeWidth={4} fill="none" />
        <rect x={-6} y={-250} width={12} height={250} fill="#6D4C41" />
        <path d="M8 -240 Q120 -170 130 -20 L8 -20Z" fill="#FFF8E1" />
        <path d="M-8 -230 Q-90 -150 -100 -20 L-8 -20Z" fill="#F4E8C6" />
        <path d="M8 -240 L40 -258 L8 -266Z" fill="#E53935" />
      </g>
      <g transform="translate(400 400) rotate(-5)">
        <Person x={-6} y={4} s={0.95} {...JESUS_BASE} arms={ARMS.rightUp} />
        <Person x={-120} y={6} s={0.65} robe="#E57373" sash="#FFE0B2" cloth="#FFE0B2" hair={null} beard="#3E2723" arms={ARMS.up} sad />
        <Person x={116} y={6} s={0.65} robe="#66BB6A" sash="#FFF3C4" hair="#3E2723" arms={ARMS.praying} sad />
      </g>

      <Sea y={470} colors={['#2D6AA8', '#1E5189']} amp={24} />
      <path d="M0 520 Q60 490 120 520 T240 520 T360 520 T480 520 T600 520 T720 520 T840 520 V600 H0Z" fill="#17427A" />
      <path d="M0 548 Q70 524 140 548 T280 548 T420 548 T560 548 T700 548 T840 548" fill="none" stroke="#BFE0FF" strokeWidth={4} opacity={0.6} strokeLinecap="round" />
      <Sparkle x={560} y={330} r={10} fill="#FFFFFF" opacity={0.9} />
    </g>
  );
}

/* 16 ─ O Bom Samaritano */
export function Samaritano() {
  return (
    <g>
      <Sky id="g-samar" from="#A5D9F5" to="#FFF3D6" />
      <Sun x={110} y={90} r={36} />
      <Cloud x={380} y={90} s={0.9} />
      <Cloud x={620} y={150} s={0.7} opacity={0.9} />
      <path d="M0 360 L180 250 L360 360Z" fill="#C9B38A" />
      <Hill y={380} color="#CDBE82" amp={22} phase={12} />
      {/* estalagem */}
      <g>
        <rect x={600} y={320} width={160} height={110} fill="#E6C99A" />
        <path d="M586 324 L680 262 L774 324Z" fill="#B5473A" />
        <rect x={660} y={366} width={40} height={64} rx={20} fill="#6D4C2A" />
        <rect x={616} y={340} width={30} height={26} rx={5} fill="#FFF3C4" stroke="#8D6234" strokeWidth={3} />
        <rect x={714} y={340} width={30} height={26} rx={5} fill="#FFF3C4" stroke="#8D6234" strokeWidth={3} />
      </g>
      <Palm x={560} y={440} s={0.9} />
      <Hill y={440} color="#B8C86A" amp={20} phase={-6} />
      {/* estrada */}
      <path d="M0 540 Q300 470 560 470 Q700 466 800 430 V470 Q700 520 560 530 Q300 540 100 600 H0Z" fill="#D9B27A" />
      <path d="M0 560 Q300 500 560 492" stroke="#C49A62" strokeWidth={4} fill="none" strokeDasharray="14 14" />
      <Bush x={60} y={470} s={0.9} color="#5A9E4B" />
      <Rock x={460} y={430} s={0.7} />

      {/* homem ferido */}
      <g transform="translate(590 560)">
        <ellipse cx={0} cy={4} rx={96} ry={10} fill="#000" opacity={0.15} />
        <ellipse cx={80} cy={-8} rx={14} ry={7} fill="#6D4C41" />
        <rect x={-70} y={-40} width={140} height={40} rx={20} fill="#B0645A" />
        <circle cx={-86} cy={-22} r={25} fill="#F2C29B" />
        <path d="M-108 -30 Q-86 -58 -64 -30 L-64 -22 Q-86 -42 -108 -22Z" fill="#FFFFFF" />
        <path d="M-96 -22 Q-92 -26 -88 -22 M-80 -22 Q-76 -26 -72 -22" stroke="#3E2723" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <path d="M-90 -10 Q-82 -14 -74 -10" stroke="#8D3B2A" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <rect x={-24} y={-34} width={26} height={10} rx={5} fill="#FFFFFF" />
      </g>
      <Donkey x={160} y={560} s={1.15} />
      <Person x={380} y={570} s={1.3} robe="#E9A23B" sash="#2E7D6B" cloth="#2E7D6B" hair={null} beard="#212121" arms={ARMS.reach} hold={<Heart x={0} y={-24} s={0.9} />} />
      <Grass x={30} y={590} />
      <Grass x={760} y={594} />
    </g>
  );
}

/* 17 ─ Jesus Ressuscitou */
export function Ressurreicao() {
  return (
    <g>
      <Sky id="g-ress" from="#7FA6F2" to="#FFE3A3" />
      <Rays x={400} y={380} n={13} len={520} color="#FFF3B0" opacity={0.22} spread={170} />
      <Sun x={400} y={380} r={76} color="#FFD54F" />
      <Cloud x={130} y={130} s={1.1} fill="#FFF1D8" />
      <Cloud x={650} y={110} s={1} fill="#FFF1D8" />
      <Cloud x={520} y={220} s={0.7} fill="#FFE6C2" opacity={0.9} />
      <Hill y={400} color="#8CC26A" amp={22} phase={14} />

      {/* rocha e túmulo */}
      <g>
        <path d="M60 470 Q90 270 260 250 Q420 240 470 470Z" fill="#A89B8C" />
        <path d="M260 250 Q420 240 470 470 L330 470Z" fill="#000" opacity={0.08} />
        <path d="M150 470 V380 Q150 330 205 330 Q260 330 260 380 V470Z" fill="#2B2230" />
        <path d="M150 470 V380 Q150 330 205 330" stroke="#6F6154" strokeWidth={8} fill="none" />
        <circle cx={350} cy={430} r={50} fill="#BDB2A4" />
        <circle cx={350} cy={430} r={50} fill="none" stroke="#8F8476" strokeWidth={6} />
        <path d="M322 410 Q350 396 380 412" stroke="#fff" strokeWidth={4} fill="none" opacity={0.45} strokeLinecap="round" />
        <path d="M60 470 H470" stroke="#8F8476" strokeWidth={4} />
      </g>
      <Hill y={480} color="#6FB75C" amp={18} phase={-6} />
      <Hill y={540} color="#58A84E" amp={14} phase={6} />

      {/* anjo */}
      <g transform="translate(610 540)">
        <circle cx={0} cy={-170} r={90} fill="#FFFBE0" opacity={0.35} />
        <path d="M-28 -110 Q-120 -190 -104 -250 Q-70 -180 -20 -150Z" fill="#FFFFFF" />
        <path d="M-28 -90 Q-132 -130 -128 -190 Q-84 -140 -24 -122Z" fill="#F1F5FA" />
        <path d="M28 -110 Q120 -190 104 -250 Q70 -180 20 -150Z" fill="#FFFFFF" />
        <path d="M28 -90 Q132 -130 128 -190 Q84 -140 24 -122Z" fill="#F1F5FA" />
      </g>
      <Person x={610} y={540} s={1.35} robe="#FFFFFF" sash="#FFE082" hair="#F6D77A" hairStyle="long" arms={ARMS.rightUp} />
      <ellipse cx={610} cy={284} rx={34} ry={9} fill="none" stroke="#FFD54F" strokeWidth={5} />

      <Person x={110} y={568} s={0.85} robe="#E57373" sash="#FFF3C4" cloth="#FFF3C4" hair={null} arms={ARMS.hold} />
      <Person x={470} y={574} s={0.8} robe="#7E57C2" sash="#FFF3C4" cloth="#E1D4F7" hair={null} arms={ARMS.up} />
      <Flower x={40} y={590} color="#FF6B8B" />
      <Flower x={240} y={596} color="#FFFFFF" />
      <Flower x={540} y={594} color="#FFD93D" />
      <Flower x={730} y={594} color="#B388FF" />
    </g>
  );
}
