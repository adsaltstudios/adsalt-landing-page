import type { ReactNode } from "react";

/**
 * A little parade down Main Street: our salt shaker crew and a robot helper,
 * walking in place while the shops drift by. Movement lives in studio.css
 * (.walk-*, .street) and stops for people who prefer reduced motion.
 */
const INK = "var(--ink)";
const BRAND = "var(--brand)";
const CLAY = "var(--clay)";
const SKY = "var(--blush)";
const DENIM = "#a4b9c7";
const WHITE = "#ffffff";

const BODY = "M-52-196H52Q80-196 84-168L97-36Q100 0 64 0H-64Q-100 0-97-36L-84-168Q-80-196-52-196Z";
const LID = "M-74-216C-66-262-36-292 0-292S66-262 74-216Q78-203 62-208 0-231-62-208-78-203-74-216Z";

const Legs = ({ x = 36 }: { x?: number }) => (
  <>
    <path className="walk-leg" d={`M${-x}-6v58h22`} />
    <path className="walk-leg is-back" d={`M${x}-6v58h22`} />
  </>
);

interface WalkerProps {
  x: number;
  y: number;
  scale: number;
  delay: number;
  children: ReactNode;
}

const Walker = ({ x, y, scale, delay, children }: WalkerProps) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} style={{ "--delay": `${delay}s` } as React.CSSProperties}>
    {children}
  </g>
);

interface ShakerProps extends Omit<WalkerProps, "children"> {
  body: string;
  lid?: string;
  face?: string;
  cheeks?: string;
  excited?: boolean;
  /** Things it carries, drawn behind and in front of the body. */
  behind?: ReactNode;
  front?: ReactNode;
}

const Shaker = ({ body, lid = WHITE, face = WHITE, cheeks = CLAY, excited, behind, front, ...place }: ShakerProps) => (
  <Walker {...place}>
    <Legs />
    <g className="walk-body">
      {behind}
      <path d={BODY} fill={body} />
      <g className="walk-lid">
        <path d={LID} fill={lid} />
        <g fill={INK} stroke="none">
          <circle cx="-26" cy="-256" r="5" />
          <circle cy="-266" r="5" />
          <circle cx="26" cy="-256" r="5" />
        </g>
      </g>
      <g transform="translate(14 0)">
        <g className="walk-eyes" fill={face} stroke="none">
          <circle cx="-34" cy="-118" r="9" />
          <circle cx="34" cy="-118" r="9" />
        </g>
        {excited ? (
          <path d="M-16-94q16-8 32 0-2 30-16 30t-16-30Z" fill={face} stroke="none" />
        ) : (
          <path d="M-20-94q20 22 40 0" stroke={face} />
        )}
        <circle cx="-60" cy="-92" r="11" fill={cheeks} stroke="none" />
        <circle cx="60" cy="-92" r="11" fill={cheeks} stroke="none" />
      </g>
      {front}
    </g>
  </Walker>
);

const Robot = (place: Omit<WalkerProps, "children">) => (
  <Walker {...place}>
    <Legs x={32} />
    <g className="walk-body">
      <path d="M0-262v-46" />
      <circle cy="-320" r="15" fill={CLAY} className="walk-blink" />
      <rect x="-78" y="-112" width="156" height="112" rx="26" fill={SKY} />
      <rect x="-104" y="-262" width="208" height="140" rx="38" fill={WHITE} />
      <rect x="-70" y="-232" width="160" height="78" rx="28" fill={INK} />
      <g className="walk-eyes" fill={SKY} stroke="none">
        <circle cx="-22" cy="-194" r="13" />
        <circle cx="42" cy="-194" r="13" />
      </g>
      {/* the paperwork it is taking off your hands */}
      <g fill={WHITE}>
        <rect x="8" y="-128" width="130" height="20" rx="5" transform="rotate(-3 73 -118)" />
        <rect x="14" y="-108" width="130" height="20" rx="5" fill={CLAY} />
        <rect x="6" y="-88" width="130" height="20" rx="5" transform="rotate(2 71 -78)" />
        <rect x="12" y="-68" width="130" height="20" rx="5" fill={DENIM} />
      </g>
      <path d="M-76-80q-14 46 40 48h176" />
    </g>
  </Walker>
);

const Shop = ({ x, w, h, wall, stripe, door = WHITE }: { x: number; w: number; h: number; wall: string; stripe: string; door?: string }) => {
  const flaps = Math.round(w / 46);
  const flap = w / flaps;
  return (
    <g transform={`translate(${x} 560)`}>
      <rect y={-h} width={w} height={h} rx="8" fill={wall} />
      {[0.14, 0.42, 0.7].map((at) => (
        <rect key={at} x={w * at} y={-h + 28} width={w * 0.16} height={h - 250 > 40 ? 58 : 0} rx="6" fill={WHITE} />
      ))}
      <rect x={w * 0.08} y="-122" width={w * 0.52} height="84" rx="8" fill={WHITE} />
      <rect x={w * 0.68} y="-132" width={w * 0.24} height="132" rx="8" fill={door} />
      {Array.from({ length: flaps }, (_, i) => (
        <path key={i} d={`M${i * flap}-190h${flap}v34a${flap / 2} ${flap / 2} 0 0 1-${flap} 0Z`} fill={i % 2 ? WHITE : stripe} />
      ))}
    </g>
  );
};

const Tree = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 560)`}>
    <path d="M0 0v-110" />
    <path d="M0-250c44 0 62 40 52 76 14 44-16 74-52 74s-66-30-52-74c-10-36 8-76 52-76Z" fill="#c2d9ea" />
  </g>
);

const BLOCK = 1440;
const Block = () => (
  <>
    <Shop x={20} w={250} h={300} wall="#eaf4fd" stripe="#a4b9c7" />
    <Tree x={330} />
    <Shop x={390} w={300} h={248} wall="#c9e0f3" stripe="#e6cdbf" />
    <Shop x={700} w={220} h={330} wall="#f3f8fc" stripe="#a9c3d5" />
    <Tree x={985} />
    <Shop x={1050} w={320} h={280} wall="#eaf4fd" stripe="#e6cdbf" />
  </>
);

export const HeroScene = () => (
  <svg
    className="hero-art"
    viewBox="0 0 1440 640"
    preserveAspectRatio="xMidYMax slice"
    fill="none"
    stroke={INK}
    strokeWidth="7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <g className="street" stroke="#8fb0c6" strokeWidth="4">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${i * BLOCK} 0)`}>
          <Block />
        </g>
      ))}
    </g>
    <path d="M-20 560h1480v100H-20Z" fill="#b9d4e8" stroke="none" />
    <path d="M-20 560h1480" stroke="#8fb0c6" strokeWidth="4" />

    <Shaker x={215} y={536} scale={0.86} delay={-0.2} body="#7d9ba6" lid={CLAY} behind={<path d="M-90-110q-44 26-36 74M90-110q48 8 62-46" />} />
    <Shaker
      x={468}
      y={546}
      scale={1.02}
      delay={-0.45}
      body={CLAY}
      face={INK}
      cheeks={WHITE}
      behind={
        <g className="walk-sign">
          <path d="M112-60V-430" strokeWidth="12" />
          <rect x="6" y="-470" width="214" height="112" rx="14" fill={WHITE} transform="rotate(-4 112 -414)" />
          <text x="112" y="-386" textAnchor="middle" transform="rotate(-4 112 -414)" className="hero-sign" fill={BRAND} stroke="none">
            OPEN
          </text>
        </g>
      }
      front={<path d="M88-104q36 24 24 48M-90-110q-44 30-30 70" />}
    />
    <Robot x={738} y={546} scale={1.04} delay={-0.1} />
    <Shaker x={1022} y={546} scale={1.12} delay={-0.6} body={BRAND} excited behind={<path d="M-90-110q-40 30-28 72M88-120q56-12 62-92" />} />
    <Shaker x={1262} y={536} scale={0.82} delay={-0.3} body={WHITE} lid={BRAND} face={INK} behind={<path d="M-90-110q-44 26-36 74M90-110q44 26 36 74" />} />
  </svg>
);
