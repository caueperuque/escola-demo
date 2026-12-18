/**
 * Ilustrações desenhadas a partir dos materiais Montessori (torre rosa, barras numéricas,
 * contas douradas). Ficam no lugar das fotos até a escola mandar as dela.
 * Todas são decorativas: aria-hidden, sem texto que precise ser lido.
 */

type Cube = { size: number; cx: number; bottom: number; depth: number };

const DEPTH = 0.3;

/** Empilha os dez cubos: cada um assenta no centro da face de cima do anterior. */
const buildTower = (unit: number, cx: number, floor: number, count = 10): Cube[] => {
  const cubes: Cube[] = [];
  for (let n = count; n >= 1; n -= 1) {
    const size = n * unit;
    const depth = size * DEPTH;
    const prev = cubes.at(-1);
    if (!prev) {
      cubes.push({ size, cx, bottom: floor, depth });
      continue;
    }
    cubes.push({
      size,
      depth,
      cx: prev.cx + (prev.depth - depth) / 2,
      bottom: prev.bottom - prev.size - (prev.depth - depth) / 2,
    });
  }
  return cubes;
};

const CubeShape = ({ size, cx, bottom, depth, delay }: Cube & { delay?: number }) => {
  const left = cx - size / 2;
  const right = cx + size / 2;
  const top = bottom - size;
  return (
    <g className={delay === undefined ? undefined : "stack-cube"} style={delay === undefined ? undefined : { animationDelay: `${delay}ms` }}>
      <polygon
        points={`${left},${top} ${left + depth},${top - depth} ${right + depth},${top - depth} ${right},${top}`}
        fill="var(--pink-light)"
      />
      <polygon
        points={`${right},${top} ${right + depth},${top - depth} ${right + depth},${bottom - depth} ${right},${bottom}`}
        fill="var(--pink-deep)"
      />
      <rect x={left} y={top} width={size} height={size} fill="var(--pink)" />
    </g>
  );
};

/** Barra numérica de n unidades, alternando vermelho e azul. */
const Rod = ({ n, x, y, unit, height }: { n: number; x: number; y: number; unit: number; height: number }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <rect
        key={i}
        x={x + i * unit}
        y={y}
        width={unit}
        height={height}
        fill={i % 2 === 0 ? "var(--rod-red)" : "var(--rod-blue)"}
      />
    ))}
    <rect x={x} y={y} width={n * unit} height={2} fill="#fff" opacity={0.25} />
  </g>
);

export const HeroScene = () => {
  const tower = buildTower(8.6, 112, 470);
  return (
    <svg viewBox="0 -16 440 536" className="h-full w-full" aria-hidden="true" focusable="false">
      {/* Tapete de trabalho */}
      <rect x="18" y="440" width="410" height="66" rx="10" fill="var(--wood)" opacity="0.35" />
      {tower.map((cube, i) => (
        <CubeShape key={cube.size} {...cube} delay={120 + i * 90} />
      ))}
      {/* Escada das barras numéricas, da mais longa para a mais curta */}
      {Array.from({ length: 10 }, (_, i) => {
        const n = 10 - i;
        return <Rod key={n} n={n} x={196} y={458 - i * 15} unit={22.4} height={11} />;
      })}
      {/* Barras de contas douradas, deitadas no tapete à frente das barras numéricas */}
      {[0, 1, 2].map((bar) => (
        <g key={bar}>
          {Array.from({ length: 10 }, (_, i) => (
            <circle key={i} cx={207 + bar * 72 + i * 6.6} cy={489} r={3.2} fill="var(--bead)" />
          ))}
        </g>
      ))}
    </svg>
  );
};

export const LogoMark = ({ className }: { className?: string }) => {
  const cubes = buildTower(6, 17, 62, 4);
  return (
    <svg viewBox="0 -2 40 66" className={className} aria-hidden="true" focusable="false">
      {cubes.map((cube) => (
        <CubeShape key={cube.size} {...cube} />
      ))}
    </svg>
  );
};

/** Ícones dos pilares do método. */
export const PillarIcon = ({ kind }: { kind: "shelf" | "rug" | "cubes" | "beads" }) => (
  <svg viewBox="0 0 56 56" className="size-14" aria-hidden="true" focusable="false">
    {kind === "shelf" && (
      <g>
        <rect x="6" y="14" width="44" height="34" rx="3" fill="var(--wood)" />
        <rect x="10" y="18" width="36" height="12" fill="var(--wash)" />
        <rect x="10" y="33" width="36" height="11" fill="var(--wash)" />
        <rect x="13" y="22" width="8" height="8" fill="var(--pink)" />
        <rect x="25" y="25" width="5" height="5" fill="var(--pink)" />
        <circle cx="38" cy="26" r="4" fill="var(--bead)" />
        <rect x="13" y="38" width="20" height="6" fill="var(--rod-red)" />
        <rect x="21" y="38" width="6" height="6" fill="var(--rod-blue)" />
      </g>
    )}
    {kind === "rug" && (
      <g>
        <rect x="5" y="22" width="46" height="26" rx="4" fill="var(--leaf)" opacity="0.35" />
        <rect x="14" y="27" width="28" height="16" rx="3" fill="var(--wood)" />
        <rect x="18" y="31" width="8" height="8" fill="var(--pink)" />
        <circle cx="34" cy="35" r="4" fill="var(--bead)" />
        <path d="M28 8 L28 18 M23 13 L33 13" stroke="var(--rod-blue)" strokeWidth="3" strokeLinecap="round" />
      </g>
    )}
    {kind === "cubes" && (
      <g>
        <rect x="4" y="26" width="20" height="20" fill="var(--pink)" />
        <rect x="27" y="32" width="14" height="14" fill="var(--pink)" />
        <rect x="44" y="38" width="8" height="8" fill="var(--pink)" />
        <rect x="4" y="26" width="20" height="4" fill="var(--pink-light)" />
        <rect x="27" y="32" width="14" height="3" fill="var(--pink-light)" />
        <rect x="2" y="47" width="52" height="3" rx="1.5" fill="var(--wood)" />
      </g>
    )}
    {kind === "beads" && (
      <g>
        {Array.from({ length: 10 }, (_, i) => (
          <circle key={`a${i}`} cx={10 + i * 4} cy="14" r="2.2" fill="var(--bead)" />
        ))}
        {Array.from({ length: 3 }, (_, r) =>
          Array.from({ length: 10 }, (_, i) => (
            <circle key={`b${r}${i}`} cx={10 + i * 4} cy={26 + r * 5} r="2.2" fill="var(--bead)" />
          )),
        )}
        <circle cx="47" cy="44" r="2.2" fill="var(--bead)" />
        <circle cx="41" cy="44" r="2.2" fill="var(--bead)" />
      </g>
    )}
  </svg>
);

export type SceneKind = "pratica" | "leitura" | "horta" | "atelie";

/** Ambientes da escola, para a seção Espaço. */
export const SpaceScene = ({ kind }: { kind: SceneKind }) => (
  <svg viewBox="0 0 320 220" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="320" height="220" fill="var(--wash)" />
    <rect y="170" width="320" height="50" fill="var(--wood)" opacity="0.3" />
    {kind === "pratica" && (
      <g>
        {/* Mesa baixa com jarra, copos e bandeja */}
        <rect x="60" y="120" width="170" height="12" rx="3" fill="var(--wood-deep)" />
        <rect x="72" y="132" width="8" height="40" fill="var(--wood-deep)" />
        <rect x="210" y="132" width="8" height="40" fill="var(--wood-deep)" />
        <rect x="90" y="108" width="80" height="12" rx="2" fill="var(--wood)" />
        <path d="M110 70 h26 l-4 38 h-18 z" fill="var(--rod-blue)" opacity="0.85" />
        <path d="M136 78 q12 4 0 18" stroke="var(--rod-blue)" strokeWidth="4" fill="none" opacity="0.85" />
        <rect x="148" y="92" width="14" height="16" rx="2" fill="#fff" opacity="0.9" />
        <rect x="186" y="96" width="14" height="24" rx="2" fill="var(--leaf)" />
        <circle cx="193" cy="86" r="11" fill="var(--leaf)" />
        {/* Prateleira na parede */}
        <rect x="240" y="60" width="60" height="6" fill="var(--wood-deep)" />
        <rect x="246" y="44" width="12" height="16" fill="var(--pink)" />
        <circle cx="276" cy="52" r="7" fill="var(--bead)" />
      </g>
    )}
    {kind === "leitura" && (
      <g>
        <rect x="40" y="70" width="130" height="102" rx="4" fill="var(--wood)" />
        <rect x="48" y="80" width="114" height="38" fill="var(--wash)" />
        <rect x="48" y="126" width="114" height="38" fill="var(--wash)" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect
            key={i}
            x={54 + i * 15}
            y={86 + (i % 3) * 3}
            width="11"
            height={32 - (i % 3) * 3}
            fill={["var(--rod-red)", "var(--rod-blue)", "var(--bead)", "var(--leaf)", "var(--pink-deep)"][i % 5]}
          />
        ))}
        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x={56 + i * 34}
            y={134}
            width="28"
            height="30"
            rx="2"
            fill={["var(--pink)", "var(--rod-blue)", "var(--bead)"][i]}
            opacity="0.9"
          />
        ))}
        <ellipse cx="235" cy="165" rx="52" ry="16" fill="var(--pink)" />
        <ellipse cx="235" cy="158" rx="40" ry="12" fill="var(--pink-light)" />
        <rect x="270" y="110" width="22" height="30" rx="3" fill="var(--wood-deep)" />
        <path d="M281 110 C 270 84, 262 78, 258 72 M281 110 C 290 86, 298 80, 304 74 M281 110 L281 66" stroke="var(--leaf)" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
    )}
    {kind === "horta" && (
      <g>
        <circle cx="262" cy="52" r="22" fill="var(--bead)" opacity="0.85" />
        <rect x="30" y="132" width="120" height="40" rx="4" fill="var(--wood-deep)" />
        <rect x="170" y="132" width="120" height="40" rx="4" fill="var(--wood-deep)" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <path d={`M${48 + i * 22} 132 q-8 -20 0 -30 q8 10 0 30`} fill="var(--leaf)" />
            <path d={`M${188 + i * 22} 132 q-10 -14 -2 -26 q12 8 2 26`} fill="var(--leaf)" />
            {i % 2 === 0 && <circle cx={188 + i * 22} cy={118} r="5" fill="var(--rod-red)" />}
          </g>
        ))}
        <path d="M120 186 h36 l-4 -24 h-28 z" fill="var(--rod-blue)" />
        <path d="M156 168 l18 -10" stroke="var(--rod-blue)" strokeWidth="5" strokeLinecap="round" />
      </g>
    )}
    {kind === "atelie" && (
      <g>
        <path d="M110 176 L150 50 L190 176" stroke="var(--wood-deep)" strokeWidth="7" fill="none" strokeLinecap="round" />
        <rect x="112" y="62" width="76" height="76" rx="2" fill="#fff" />
        <circle cx="136" cy="90" r="14" fill="var(--bead)" />
        <path d="M118 132 q22 -30 40 -8 q12 -16 26 4 v4 h-66 z" fill="var(--leaf)" />
        <rect x="112" y="138" width="76" height="6" fill="var(--wood)" />
        {["var(--rod-red)", "var(--rod-blue)", "var(--bead)", "var(--pink-deep)"].map((c, i) => (
          <g key={c}>
            <rect x={218 + i * 20} y="150" width="16" height="22" rx="3" fill="#fff" opacity="0.95" />
            <rect x={218 + i * 20} y="150" width="16" height="9" rx="3" fill={c} />
          </g>
        ))}
        <rect x="40" y="120" width="44" height="52" rx="3" fill="var(--wood)" />
        <path d="M50 120 v-26 M62 120 v-34 M74 120 v-22" stroke="var(--rod-red)" strokeWidth="4" strokeLinecap="round" />
      </g>
    )}
  </svg>
);
