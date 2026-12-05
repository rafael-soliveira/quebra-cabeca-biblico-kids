import {
  ARMS, Bush, Camel, Cloud, Dove, Elephant, Fish, Flower, Giraffe, Grass, Hill, Lion, Moon, Palm, Person,
  Sea, Sheep, Sky, Sparkle, Star, Sun, Tent, Tree, Wheat, rng, W,
} from './kit';

/* 1 ─ A Criação do Mundo */
export function Criacao() {
  const flowers: [number, number, string][] = [
    [60, 560, '#FF6B8B'], [140, 575, '#FFD93D'], [250, 565, '#FFFFFF'], [350, 580, '#FF8A3D'],
    [470, 570, '#FF6B8B'], [560, 582, '#B388FF'], [650, 566, '#FFD93D'], [740, 578, '#FF6B8B'],
  ];
  return (
    <g>
      <Sky id="g-criacao" from="#6EC1F2" to="#DDF4FF" />
      <Sun x={640} y={110} r={46} />
      <Moon x={150} y={110} r={30} />
      <Sparkle x={220} y={70} r={9} />
      <Sparkle x={96} y={178} r={7} />
      <Star x={300} y={140} r={8} fill="#FFFFFF" />
      <Cloud x={380} y={90} s={1.1} />
      <Cloud x={500} y={190} s={0.8} opacity={0.9} />
      <Cloud x={90} y={250} s={0.7} opacity={0.85} />
      <Hill y={360} color="#9BD98C" amp={30} phase={20} />
      <Hill y={420} color="#6CC56A" amp={26} phase={-10} />
      <Palm x={720} y={440} s={1.1} />
      <Tree x={90} y={450} s={1.15} />
      <Tree x={230} y={430} s={0.7} leaf="#43A047" leaf2="#5CB85F" />
      <Giraffe x={580} y={500} s={1.05} flip />
      <Elephant x={340} y={520} s={1.1} />
      <Hill y={520} color="#4FB35A" amp={22} phase={14} />
      <Lion x={160} y={560} s={0.7} />
      {flowers.map(([x, y, c], i) => (
        <Flower key={i} x={x} y={y} s={1.1} color={c} />
      ))}
      <Grass x={440} y={590} s={1.2} />
      <Grass x={20} y={594} s={1.2} />
    </g>
  );
}

/* 2 ─ Noé e a Arca */
export function Noe() {
  const bands = ['#FF5C5C', '#FF9F43', '#FFD93D', '#5ED87A', '#4DA3FF', '#9B6BFF'];
  return (
    <g>
      <Sky id="g-noe" from="#8ED0F7" to="#EAF8FF" />
      {bands.map((c, i) => (
        <path
          key={c}
          d={`M${60 + i * 16} 400 A${340 - i * 16} ${340 - i * 16} 0 0 1 ${740 - i * 16} 400`}
          stroke={c}
          strokeWidth={17}
          fill="none"
          opacity={0.9}
        />
      ))}
      <Sun x={120} y={96} r={38} />
      <Cloud x={220} y={190} s={1} />
      <Cloud x={620} y={120} s={0.9} />
      <Cloud x={700} y={230} s={0.7} opacity={0.9} />
      <Sea y={420} colors={['#5BB5EE']} amp={10} />

      {/* arca */}
      <g>
        <ellipse cx={400} cy={462} rx={250} ry={16} fill="#1B6AA8" opacity={0.35} />
        <path d="M150 340 L650 340 Q620 462 520 474 L280 474 Q180 462 150 340Z" fill="#9A6A3F" />
        <path d="M150 340 L650 340 L644 372 L156 372Z" fill="#B98150" />
        <path d="M168 400 Q400 420 632 400 M184 436 Q400 456 616 436" stroke="#7A4F2A" strokeWidth={3} fill="none" />
        <path d="M400 340 L650 340 Q620 462 520 474 L400 474Z" fill="#000" opacity={0.08} />
        {/* cabine */}
        <rect x={270} y={236} width={260} height={106} fill="#C99A63" />
        <path d="M250 240 L400 156 L550 240Z" fill="#B5473A" />
        <path d="M400 156 L550 240 L400 240Z" fill="#000" opacity={0.1} />
        <rect x={376} y={268} width={48} height={74} rx={24} fill="#5C3A1E" />
        <rect x={296} y={262} width={44} height={34} rx={6} fill="#FFF3C4" stroke="#8D6234" strokeWidth={4} />
        <rect x={460} y={262} width={44} height={34} rx={6} fill="#FFF3C4" stroke="#8D6234" strokeWidth={4} />
      </g>
      <Giraffe x={206} y={344} s={0.66} />
      <Lion x={600} y={346} s={0.55} flip />
      <Person x={400} y={352} s={0.5} robe="#7E57C2" sash="#FFD93D" hair="#CFCFCF" beard="#E0E0E0" arms={ARMS.rightUp} />
      <Dove x={650} y={170} s={0.9} />

      <Sea y={470} colors={['#3E9BE0', '#2877BD']} amp={12} />
      <Fish x={90} y={540} s={0.7} />
      <Fish x={720} y={560} s={0.6} flip body="#5ED87A" fin="#2E9E4F" />
    </g>
  );
}

/* 3 ─ Adão e Eva no Jardim */
export function Adao() {
  const rand = rng(7);
  return (
    <g>
      <Sky id="g-adao" from="#AEE6FF" to="#EAFBD7" />
      <Sun x={680} y={96} r={40} />
      <Cloud x={190} y={90} s={0.9} />
      <Cloud x={440} y={150} s={0.7} opacity={0.9} />
      <Hill y={360} color="#A5DE8A" amp={28} phase={16} />
      <Hill y={410} color="#76C76B" amp={22} phase={-8} />
      <Tree x={720} y={430} s={0.8} leaf="#3E9E4A" leaf2="#58B25C" />
      <Bush x={620} y={440} s={1.1} color="#3E9E4A" />

      {/* árvore da vida, com maçãs e serpente */}
      <Tree x={170} y={500} s={1.75} fruit="#E53935" leaf="#3F9F4A" leaf2="#5BBE62" />
      <path
        d="M236 330 Q268 316 262 352 Q256 384 226 372 Q206 364 222 346 Q236 336 246 350"
        stroke="#6BBF3F"
        strokeWidth={9}
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={246} cy={348} r={9} fill="#6BBF3F" />
      <circle cx={248} cy={346} r={2} fill="#222" />

      <Hill y={500} color="#5DB85F" amp={20} phase={10} />
      {/* riacho */}
      <path d="M520 600 Q560 548 640 540 T800 520 V600Z" fill="#6EC6F2" />
      <path d="M560 590 Q600 560 660 556" stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" />

      <Person x={400} y={540} s={1.15} robe="#C49A6C" sash="#8D6E63" hair="#6D4C2F" arms={ARMS.hold} />
      <Person x={520} y={545} s={1.1} robe="#E07A5F" sash="#F2CC8F" hair="#3E2723" hairStyle="long" arms={ARMS.reach} />

      {Array.from({ length: 10 }, (_, i) => (
        <Flower
          key={i}
          x={30 + i * 82 + rand() * 20}
          y={575 + rand() * 18}
          s={1 + rand() * 0.3}
          color={['#FF6B8B', '#FFD93D', '#FFFFFF', '#B388FF', '#FF8A3D'][i % 5]}
        />
      ))}
      <Sparkle x={330} y={300} r={9} fill="#FFFFFF" opacity={0.9} />
      <Sparkle x={620} y={290} r={7} fill="#FFFFFF" opacity={0.9} />
    </g>
  );
}

/* 4 ─ Abraão e as Estrelas */
export function Abraao() {
  const rand = rng(21);
  const stars = Array.from({ length: 46 }, () => ({ x: rand() * W, y: 10 + rand() * 330, r: 2 + rand() * 4.5 }));
  return (
    <g>
      <Sky id="g-abraao" from="#0A1544" to="#3F55A8" />
      {stars.map((s, i) => (
        <Star key={i} x={s.x} y={s.y} r={s.r + 2} fill={i % 5 === 0 ? '#FFE066' : '#FFFFFF'} rot={i * 17} />
      ))}
      <Sparkle x={560} y={90} r={14} fill="#FFF3A8" />
      <Sparkle x={160} y={190} r={12} fill="#FFF3A8" />
      <Moon x={690} y={90} r={34} />
      {/* dunas */}
      <path d="M0 430 Q200 380 420 430 T800 410 V600 H0Z" fill="#6C5BA8" />
      <path d="M0 480 Q240 430 480 490 T800 470 V600 H0Z" fill="#C9A66B" />
      <path d="M0 540 Q300 500 560 548 T800 530 V600 H0Z" fill="#B98F54" />
      <Tent x={130} y={520} s={1.2} />
      {/* fogueira */}
      <ellipse cx={268} cy={532} rx={34} ry={8} fill="#000" opacity={0.25} />
      <path d="M268 470 Q292 500 284 520 Q276 530 268 530 Q260 530 252 520 Q244 500 268 470Z" fill="#FF7043" />
      <path d="M268 492 Q280 508 276 520 Q272 526 268 526 Q264 526 260 520 Q256 508 268 492Z" fill="#FFCA28" />
      <circle cx={268} cy={468} r={46} fill="#FFB74D" opacity={0.14} />
      <Camel x={660} y={540} s={0.95} flip />
      <Person x={430} y={548} s={1.2} robe="#F1E8D3" sash="#8E5BC8" cloth="#FFFFFF" hair={null} beard="#ECECEC" arms={ARMS.rightUp} />
    </g>
  );
}

/* 5 ─ José e a Túnica Colorida */
export function Jose() {
  const colors = ['#FF5C5C', '#FF9F43', '#FFD93D', '#5ED87A', '#4DA3FF', '#9B6BFF'];
  const bandColors = colors.concat(colors[0]);
  return (
    <g>
      <Sky id="g-jose" from="#FFE29A" to="#FFF7DC" />
      <defs>
        <linearGradient id="g-jose-coat" x1="0" y1="0" x2="1" y2="0">
          {bandColors.slice(0, 6).flatMap((c, i) => [
            <stop key={`a${i}`} offset={i / 6} stopColor={c} />,
            <stop key={`b${i}`} offset={(i + 1) / 6} stopColor={c} />,
          ])}
        </linearGradient>
      </defs>

      {/* o sonho: sol, lua e onze estrelas */}
      <Sun x={400} y={80} r={36} />
      <Moon x={130} y={74} r={26} />
      {Array.from({ length: 11 }, (_, i) => {
        const a = Math.PI * (0.1 + 0.8 * (i / 10));
        return <Star key={i} x={400 - Math.cos(a) * 330} y={190 - Math.sin(a) * 110 + 40} r={11} fill="#FFC93C" rot={i * 20} />;
      })}

      <Hill y={400} color="#C9D86B" amp={26} phase={14} />
      <Hill y={456} color="#8CCB5E" amp={22} phase={-8} />
      <Sheep x={120} y={520} s={1} />
      <Sheep x={700} y={510} s={0.85} flip />
      <Wheat x={40} y={470} s={1.2} />
      <Wheat x={70} y={480} s={1.1} />
      <Wheat x={760} y={475} s={1.2} />
      <Wheat x={730} y={485} s={1.1} />

      <Person
        x={400}
        y={560}
        s={1.75}
        robe="url(#g-jose-coat)"
        sleeve="#FF9F43"
        sash="#FFFFFF"
        hair="#4E342E"
        arms={ARMS.up}
      />
      <Flower x={230} y={570} color="#FF6B8B" />
      <Flower x={580} y={572} color="#B388FF" />
      <Grass x={320} y={592} />
      <Grass x={500} y={594} />
    </g>
  );
}
