import type { ReactNode } from 'react';
import {
  ARMS, Bricks, Basket, Bush, Cloud, Flower, Grass, Hill, Lion, Moon, Palm, Person, Rays, Rock, Sea, Sheep,
  Sky, Sparkle, Star, Sun, Torch, Trumpet, Wheat, rng, W, H,
} from './kit';

/* 6 ─ Davi e Golias */
export function Davi() {
  return (
    <g>
      <Sky id="g-davi" from="#8FD0F5" to="#EAF7FF" />
      <Sun x={90} y={90} r={36} />
      <Cloud x={330} y={100} s={0.9} />
      <Cloud x={600} y={70} s={0.7} opacity={0.9} />
      <path d="M200 380 L360 220 L520 380Z" fill="#B7C4A6" />
      <path d="M520 380 L640 260 L800 380Z" fill="#A9B999" />
      <Hill y={400} color="#8FCB6B" amp={24} phase={12} />
      <Hill y={470} color="#6DB75B" amp={20} phase={-10} />
      <Bush x={330} y={470} s={0.9} color="#4FA24F" />

      {/* Golias */}
      <g>
        {/* lança */}
        <line x1={690} y1={90} x2={690} y2={560} stroke="#6D4C41" strokeWidth={9} strokeLinecap="round" />
        <path d="M690 40 L704 92 L676 92Z" fill="#CFD8DC" />
        <Person
          x={590}
          y={566}
          s={2.1}
          robe="#78909C"
          sash="#37474F"
          cloth="#B0BEC5"
          hair="#212121"
          beard="#212121"
          arms={{ l: [-56, -78], r: [100, -80] }}
          flip
        />
        {/* escudo */}
        <circle cx={490} cy={400} r={58} fill="#8D6E63" />
        <circle cx={490} cy={400} r={46} fill="#A1887F" />
        <circle cx={490} cy={400} r={12} fill="#FFC107" />
      </g>

      {/* Davi */}
      <Sheep x={74} y={556} s={0.7} />
      <Person
        x={210}
        y={566}
        s={1.1}
        robe="#F0A35C"
        sash="#8D5A2B"
        hair="#9C5B25"
        arms={ARMS.rightUp}
        hold={
          <g>
            <path d="M0 -10 Q30 -50 60 -24 Q70 -10 52 -6 Q30 -4 8 6" stroke="#8D6E63" strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <circle cx={58} cy={-8} r={6} fill="#9E9E9E" />
          </g>
        }
      />
      <Rock x={320} y={560} s={0.6} />
      <Rock x={358} y={570} s={0.4} color="#B0B0B0" />
      <Flower x={130} y={588} color="#FFFFFF" />
      <Flower x={420} y={592} color="#FF6B8B" />
      <Grass x={270} y={594} />
    </g>
  );
}

/* 7 ─ Jonas e o Peixe */
export function Jonas() {
  const drops = [[300, 330], [262, 296], [226, 292], [190, 312], [160, 346]];
  return (
    <g>
      <Sky id="g-jonas" from="#7DBDEB" to="#E3F4FF" />
      <Sun x={690} y={90} r={36} />
      <Cloud x={160} y={100} s={0.9} />
      <Cloud x={470} y={70} s={0.7} opacity={0.9} />
      <Sea y={300} colors={['#59B4EE', '#3C98DF', '#2A7BC4', '#1D62A6']} amp={12} />

      {/* barquinho ao longe */}
      <g transform="translate(600 306)">
        <path d="M-34 0 L34 0 L24 16 L-24 16Z" fill="#8D5A2B" />
        <path d="M0 0 L0 -38" stroke="#5D4037" strokeWidth={3} />
        <path d="M2 -36 L26 -8 L2 -8Z" fill="#FFF8E1" />
      </g>

      {/* baleia */}
      <g>
        <path d="M640 420 Q700 330 690 280 Q674 296 664 322 Q656 288 626 270 Q640 320 616 372Z" fill="#3F78C4" />
        <path d="M360 420 Q380 300 500 290 Q620 286 648 400 Q650 470 500 480 Q380 484 360 420Z" fill="#4F8FD6" />
        <path d="M376 430 Q440 470 560 468 Q630 462 640 420 Q600 452 500 452 Q420 452 376 430Z" fill="#CFE6FA" />
        {/* boca aberta */}
        <path d="M360 410 Q330 360 372 340 Q400 330 420 358 Q392 380 400 420Z" fill="#E4577A" />
        <path d="M366 350 L376 366 L386 346 L396 362 L406 344" stroke="#fff" strokeWidth={5} fill="none" strokeLinejoin="round" />
        <circle cx={448} cy={360} r={10} fill="#fff" />
        <circle cx={450} cy={360} r={5} fill="#1B2A41" />
        <circle cx={430} cy={388} r={9} fill="#FF8FA3" opacity={0.45} />
        {/* esguicho */}
        <path d="M520 290 Q514 250 500 232 M520 290 Q526 250 542 232 M520 290 L520 236" stroke="#BFE6FF" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>

      {/* gotas do cuspe */}
      {drops.map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 10} Q${x + 7} ${y} ${x} ${y + 6} Q${x - 7} ${y} ${x} ${y - 10}Z`} fill="#BFE6FF" />
      ))}

      {/* praia */}
      <path d="M0 440 Q160 410 320 470 Q380 500 400 600 H0Z" fill="#F3D69B" />
      <path d="M0 500 Q140 470 280 520 Q330 546 340 600 H0Z" fill="#E8C47F" />
      <path d="M0 440 Q160 410 320 470" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
      <Palm x={70} y={500} s={1} />
      <Person x={210} y={548} s={1.15} robe="#4DB6AC" sash="#F9A825" hair="#5D4037" arms={ARMS.up} />
      <Sparkle x={150} y={420} r={10} fill="#fff" />
      <Sparkle x={300} y={400} r={8} fill="#fff" />
    </g>
  );
}

/* 8 ─ Os Muros de Jericó */
export function Jerico() {
  const merlons = (x0: number, x1: number, y: number) =>
    Array.from({ length: Math.floor((x1 - x0) / 36) }, (_, i) => (
      <rect key={`${x0}-${i}`} x={x0 + 4 + i * 36} y={y - 20} width={24} height={20} fill="#D9B382" />
    ));
  return (
    <g>
      <Sky id="g-jerico" from="#8FCFF2" to="#FFF0D2" />
      <Sun x={400} y={80} r={38} />
      <Cloud x={130} y={110} s={0.9} />
      <Cloud x={660} y={140} s={0.8} opacity={0.9} />

      {/* muros (com a abertura no meio) */}
      <g>
        <Bricks x={0} y={250} w={330} h={190} bw={44} bh={26} />
        {merlons(0, 330, 250)}
        <Bricks x={470} y={250} w={330} h={190} bw={44} bh={26} />
        {merlons(470, 800, 250)}
        {/* torres */}
        <Bricks x={40} y={170} w={120} h={270} color="#E0BC8A" bw={40} bh={26} />
        {merlons(40, 160, 170)}
        <path d="M80 440 V380 Q100 350 120 380 V440Z" fill="#6D4C2A" />
        <Bricks x={640} y={170} w={120} h={270} color="#E0BC8A" bw={40} bh={26} />
        {merlons(640, 760, 170)}
        <rect x={680} y={210} width={40} height={50} rx={20} fill="#6D4C2A" />
        {/* rachaduras */}
        <path d="M300 250 L286 300 L312 330 L290 380 L316 440" stroke="#7A5A30" strokeWidth={4} fill="none" strokeLinejoin="round" />
        <path d="M480 250 L496 296 L470 340 L492 400" stroke="#7A5A30" strokeWidth={4} fill="none" strokeLinejoin="round" />
      </g>
      {/* poeira e entulho */}
      <circle cx={380} cy={420} r={40} fill="#E7D9C3" opacity={0.85} />
      <circle cx={430} cy={400} r={48} fill="#F0E6D3" opacity={0.9} />
      <circle cx={340} cy={440} r={34} fill="#DCCBB0" opacity={0.9} />
      <circle cx={470} cy={440} r={32} fill="#DCCBB0" opacity={0.9} />
      {[[330, 440, 18, 20], [380, 446, 26, 18], [440, 450, 22, 20], [486, 442, 16, 22], [300, 452, 20, 16], [520, 450, 18, 16]].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx={3} fill="#C99A62" transform={`rotate(${i * 17 - 30} ${x} ${y})`} />
      ))}

      <rect x={0} y={440} width={W} height={H - 440} fill="#D8B77C" />
      <path d="M0 470 Q400 440 800 474 V600 H0Z" fill="#CBA765" />

      {/* sacerdotes tocando as trombetas */}
      <Person x={150} y={560} s={1.05} robe="#FFFFFF" sash="#C0392B" cloth="#3F51B5" hair={null} beard="#4E342E" arms={ARMS.rightUp} hold={<Trumpet x={0} y={0} s={0.9} />} />
      <Person x={340} y={570} s={1.15} robe="#FFFFFF" sash="#C0392B" cloth="#3F51B5" hair={null} beard="#6D4C41" arms={ARMS.rightUp} hold={<Trumpet x={0} y={0} s={0.9} />} />
      <Person x={560} y={564} s={1.1} robe="#FFFFFF" sash="#C0392B" cloth="#3F51B5" hair={null} beard="#212121" arms={ARMS.rightUp} hold={<Trumpet x={0} y={0} s={0.9} />} />
      <Person x={720} y={570} s={1.2} robe="#8E24AA" sash="#FFD93D" hair="#4E342E" beard="#4E342E" arms={ARMS.up} flip />
      <Sparkle x={420} y={330} r={14} fill="#FFFFFF" opacity={0.8} />
    </g>
  );
}

/* 9 ─ Rute e Noemi */
export function Rute() {
  const rand = rng(33);
  const stalks = Array.from({ length: 34 }, (_, i) => ({
    x: 14 + (i % 17) * 48 + rand() * 14,
    y: 470 + Math.floor(i / 17) * 70 + rand() * 18,
    s: 1.1 + (i >= 17 ? 0.35 : 0) + rand() * 0.2,
  }));
  return (
    <g>
      <Sky id="g-rute" from="#FFC77D" to="#FFF1D3" />
      <Sun x={400} y={300} r={70} color="#FFB300" />
      <Cloud x={150} y={110} s={1} fill="#FFE9C7" />
      <Cloud x={620} y={150} s={0.8} fill="#FFE9C7" opacity={0.9} />
      <Hill y={350} color="#D9A84E" amp={22} phase={14} />
      <Hill y={420} color="#E6B94F" amp={18} phase={-6} />
      <rect x={0} y={440} width={W} height={160} fill="#E9BE4E" />
      {stalks.slice(0, 17).map((st, i) => (
        <Wheat key={`a${i}`} x={st.x} y={st.y} s={st.s} />
      ))}
      <Person x={290} y={548} s={1.2} robe="#26A69A" sash="#FFF3C4" cloth="#E57373" hair={null} arms={ARMS.reach} />
      <Person x={520} y={548} s={1.1} robe="#8D6E9C" sash="#FFD93D" cloth="#ECEFF1" hair={null} arms={ARMS.reach} flip />
      <Basket x={170} y={566} s={1.2} />
      {stalks.slice(17).map((st, i) => (
        <Wheat key={`b${i}`} x={st.x} y={st.y + 12} s={st.s} />
      ))}
      <Flower x={640} y={590} color="#FF6B8B" />
    </g>
  );
}

/* 10 ─ Daniel na Cova dos Leões */
export function Daniel() {
  return (
    <g>
      <Sky id="g-daniel" from="#2A2133" to="#4B3A47" />
      {/* parede de pedra */}
      {[[40, 100, 90, 60], [160, 40, 80, 50], [600, 90, 100, 60], [700, 30, 90, 50], [20, 260, 70, 50], [720, 250, 70, 50], [120, 330, 80, 46], [620, 330, 90, 46]].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx={14} fill="#5B4A55" opacity={0.7} />
      ))}
      {/* abertura no teto com luz */}
      <ellipse cx={400} cy={20} rx={110} ry={46} fill="#BFE6FF" />
      <Rays x={400} y={10} n={7} len={560} color="#FFF3B0" opacity={0.36} spread={70} />
      {/* chão */}
      <path d="M0 450 Q400 410 800 450 V600 H0Z" fill="#B58B54" />
      <path d="M0 500 Q400 470 800 506 V600 H0Z" fill="#A47A45" />

      <Lion x={150} y={540} s={1.25} />
      <Lion x={660} y={540} s={1.2} flip />

      <Person x={400} y={572} s={1.35} robe="#5C6BC0" sash="#FFD93D" hair="#4E342E" beard="#4E342E" arms={ARMS.praying} />
      <Sparkle x={340} y={360} r={12} fill="#FFF3B0" opacity={0.9} />
      <Sparkle x={470} y={330} r={9} fill="#FFF3B0" opacity={0.9} />
      <Sparkle x={420} y={250} r={11} fill="#FFF3B0" opacity={0.9} />
      <Torch x={60} y={420} s={1.2} />
      <Torch x={740} y={420} s={1.2} />
    </g>
  );
}

/* 11 ─ Ester, a Rainha Corajosa */
export function Ester() {
  const column = (x: number) => (
    <g>
      <rect x={x - 28} y={90} width={56} height={400} fill="#F4EDFF" />
      <rect x={x + 8} y={90} width={20} height={400} fill="#000" opacity={0.06} />
      <rect x={x - 38} y={70} width={76} height={26} rx={6} fill="#F1C94A" />
      <rect x={x - 38} y={484} width={76} height={26} rx={6} fill="#F1C94A" />
    </g>
  );
  const tiles: ReactNode[] = [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 12; c++) {
      const y0 = 480 + r * 24;
      tiles.push(
        <rect key={`${r}-${c}`} x={c * 70 - (r % 2 ? 35 : 0)} y={y0} width={70} height={24} fill={(r + c) % 2 ? '#F3E6C6' : '#D8B96F'} />
      );
    }
  }
  return (
    <g>
      <Sky id="g-ester" from="#CDB4F5" to="#F1E6FF" />
      {/* janela em arco com a cidade à noite */}
      <path d="M300 340 V160 Q300 90 400 90 Q500 90 500 160 V340Z" fill="#1F2A5E" />
      <Moon x={440} y={170} r={22} />
      <Star x={340} y={150} r={7} fill="#FFFFFF" />
      <Star x={360} y={230} r={5} fill="#FFFFFF" />
      <path d="M300 340 V300 H330 V280 H360 V310 H400 V270 H440 V300 H470 V290 H500 V340Z" fill="#141B45" />
      <path d="M300 340 V160 Q300 90 400 90 Q500 90 500 160 V340" fill="none" stroke="#F1C94A" strokeWidth={10} />
      {column(140)}
      {column(660)}
      {tiles}
      {/* cortinas */}
      <path d="M0 0 H800 V54 Q760 90 700 54 Q640 90 580 54 Q520 90 460 54 Q400 90 340 54 Q280 90 220 54 Q160 90 100 54 Q50 90 0 54Z" fill="#C2185B" />
      <path d="M0 54 Q50 90 100 54 Q160 90 220 54" fill="none" stroke="#F1C94A" strokeWidth={5} />
      <path d="M0 0 H80 Q96 200 40 360 H0Z" fill="#A5124B" opacity={0.95} />
      <path d="M800 0 H720 Q704 200 760 360 H800Z" fill="#A5124B" opacity={0.95} />

      {/* trono */}
      <g>
        <path d="M520 470 V300 Q520 250 580 250 Q640 250 640 300 V470Z" fill="#F1C94A" />
        <path d="M534 470 V306 Q534 266 580 266 Q626 266 626 306 V470Z" fill="#B71C1C" />
        <circle cx={580} cy={240} r={12} fill="#E53935" />
      </g>
      <Person x={580} y={556} s={1.1} robe="#C0392B" sash="#F1C94A" crown hair="#212121" beard="#212121" arms={ARMS.reach} flip
        hold={<g><rect x={-3} y={-100} width={6} height={110} fill="#F1C94A" /><circle cx={0} cy={-104} r={10} fill="#E53935" /></g>} />
      <Person x={290} y={560} s={1.25} robe="#8E44AD" sash="#F1C94A" crown hair="#1B1B1B" hairStyle="long" arms={ARMS.hold} />
      <Sparkle x={250} y={380} r={10} fill="#FFF3B0" />
      <Sparkle x={330} y={330} r={8} fill="#FFF3B0" />
    </g>
  );
}

