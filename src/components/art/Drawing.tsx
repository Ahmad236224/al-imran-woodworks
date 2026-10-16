import type { ReactNode } from "react";
import type { DrawingKind } from "./drawing-kinds";

/**
 * Illustrative architectural elevations, drawn as hairlines in `currentColor`.
 * They are generic studies used while approved photography is pending — they do not depict
 * specific Al-Imran products and are labelled as illustrations wherever they appear.
 */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function Ground({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} />
      {range(Math.floor((x2 - x1) / 8)).map((i) => (
        <line key={i} x1={x1 + i * 8 + 4} y1={y + 1} x2={x1 + i * 8} y2={y + 5} className="drawing-faint" />
      ))}
    </g>
  );
}

function DimH({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g className="drawing-faint">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1 - 2} y1={y + 2} x2={x1 + 2} y2={y - 2} />
      <line x1={x2 - 2} y1={y + 2} x2={x2 + 2} y2={y - 2} />
      <line x1={x1} y1={y - 5} x2={x1} y2={y + 3} />
      <line x1={x2} y1={y - 5} x2={x2} y2={y + 3} />
    </g>
  );
}

function DimV({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  return (
    <g className="drawing-faint">
      <line x1={x} y1={y1} x2={x} y2={y2} />
      <line x1={x - 2} y1={y1 + 2} x2={x + 2} y2={y1 - 2} />
      <line x1={x - 2} y1={y2 + 2} x2={x + 2} y2={y2 - 2} />
    </g>
  );
}

/** Rectangle with an inset rectangle — a raised/fielded panel. */
function Panel({ x, y, w, h, inset = 5 }: { x: number; y: number; w: number; h: number; inset?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} />
      <rect x={x + inset} y={y + inset} width={w - inset * 2} height={h - inset * 2} className="drawing-faint" />
    </g>
  );
}

function Chevrons({ x, y, w, h, step }: { x: number; y: number; w: number; h: number; step: number }) {
  const rows = Math.floor(h / step);
  const mid = x + w / 2;
  return (
    <g>
      {range(rows).map((i) => {
        const yy = y + i * step;
        return <polyline key={i} points={`${x},${yy + step * 0.7} ${mid},${yy} ${x + w},${yy + step * 0.7}`} />;
      })}
    </g>
  );
}

function DoubleFrame({ children, ground = true }: { children: ReactNode; ground?: boolean }) {
  return (
    <>
      <rect x={30} y={20} width={180} height={260} />
      <rect x={37} y={27} width={166} height={253} className="drawing-faint" />
      <line x1={120} y1={30} x2={120} y2={280} />
      <rect x={40} y={30} width={79} height={250} />
      <rect x={121} y={30} width={79} height={250} />
      {children}
      {ground && <Ground x1={8} x2={232} y={280} />}
      <DimH x1={30} x2={210} y={292} />
      <DimV x={18} y1={20} y2={280} />
    </>
  );
}

const DRAWINGS: Record<DrawingKind, { viewBox: string; body: ReactNode }> = {
  "door-double-geometric": {
    viewBox: "0 0 240 300",
    body: (
      <DoubleFrame>
        <rect x={47} y={38} width={65} height={234} className="drawing-faint" />
        <rect x={128} y={38} width={65} height={234} className="drawing-faint" />
        <Chevrons x={47} y={44} w={65} h={224} step={20} />
        <Chevrons x={128} y={44} w={65} h={224} step={20} />
        <rect x={113} y={118} width={3} height={78} />
        <rect x={124} y={118} width={3} height={78} />
      </DoubleFrame>
    ),
  },
  "door-double-grooved": {
    viewBox: "0 0 240 300",
    body: (
      <DoubleFrame>
        {range(12).map((i) => (
          <g key={i}>
            <line x1={46} y1={48 + i * 19} x2={113} y2={48 + i * 19} className={i % 3 === 0 ? undefined : "drawing-faint"} />
            <line x1={127} y1={48 + i * 19} x2={194} y2={48 + i * 19} className={i % 3 === 0 ? undefined : "drawing-faint"} />
          </g>
        ))}
        <rect x={108} y={70} width={3} height={170} />
        <rect x={129} y={70} width={3} height={170} />
      </DoubleFrame>
    ),
  },
  "door-carved": {
    viewBox: "0 0 160 300",
    body: (
      <>
        <path d="M22 280 V82 A58 58 0 0 1 138 82 V280" />
        <path d="M30 280 V84 A50 50 0 0 1 130 84 V280" className="drawing-faint" />
        <path d="M42 150 V92 A38 38 0 0 1 118 92 V150 Z" />
        <path d="M48 144 V94 A32 32 0 0 1 112 94 V144 Z" className="drawing-faint" />
        <circle cx={80} cy={112} r={11} />
        {range(8).map((i) => {
          const a = (i * Math.PI) / 4;
          return <circle key={i} cx={80 + Math.cos(a) * 19} cy={112 + Math.sin(a) * 19} r={6} className="drawing-faint" />;
        })}
        <circle cx={80} cy={112} r={3} />
        <Panel x={42} y={162} w={34} h={104} />
        <Panel x={84} y={162} w={34} h={104} />
        <path d="M50 178 Q59 190 50 202 Q59 214 50 226 Q59 238 50 250" className="drawing-faint" />
        <path d="M110 178 Q101 190 110 202 Q101 214 110 226 Q101 238 110 250" className="drawing-faint" />
        <circle cx={124} cy={172} r={3} />
        <Ground x1={4} x2={156} y={280} />
        <DimH x1={22} x2={138} y={292} />
      </>
    ),
  },
  "door-panel": {
    viewBox: "0 0 140 300",
    body: (
      <>
        <rect x={22} y={20} width={96} height={260} />
        <rect x={28} y={26} width={84} height={254} />
        {[0, 1].map((c) =>
          (
            [
              [36, 56],
              [100, 70],
              [178, 92],
            ] as const
          ).map(([y, h]) => <Panel key={`${c}-${y}`} x={36 + c * 36} y={y} w={32} h={h} />),
        )}
        <circle cx={104} cy={162} r={3.5} />
        <rect x={101} y={168} width={6} height={12} className="drawing-faint" />
        <Ground x1={4} x2={136} y={280} />
        <DimH x1={22} x2={118} y={292} />
      </>
    ),
  },
  "door-flush": {
    viewBox: "0 0 140 300",
    body: (
      <>
        <rect x={22} y={20} width={96} height={260} />
        <rect x={28} y={26} width={84} height={254} />
        <line x1={44} y1={26} x2={44} y2={280} className="drawing-faint" />
        <rect x={98} y={150} width={6} height={22} />
        <line x1={101} y1={156} x2={86} y2={156} />
        <Ground x1={4} x2={136} y={280} />
        <DimH x1={22} x2={118} y={292} />
      </>
    ),
  },
  "door-outline": {
    viewBox: "0 0 140 300",
    body: (
      <>
        <rect x={22} y={20} width={96} height={260} />
        <rect x={28} y={26} width={84} height={254} />
        <rect x={38} y={38} width={64} height={228} strokeDasharray="3 4" className="drawing-faint" />
        <rect x={100} y={148} width={5} height={24} />
        <Ground x1={4} x2={136} y={280} />
        <DimH x1={22} x2={118} y={292} />
        <DimV x={12} y1={20} y2={280} />
      </>
    ),
  },
  "door-cnc": {
    viewBox: "0 0 140 300",
    body: (
      <>
        <rect x={22} y={20} width={96} height={260} />
        <rect x={28} y={26} width={84} height={254} />
        {range(7).map((i) => (
          <path
            key={i}
            d={`M${40 + i * 10} 40 C ${46 + i * 10} 80, ${34 + i * 10} 120, ${40 + i * 10} 160 S ${46 + i * 10} 230, ${40 + i * 10} 264`}
            className={i % 2 ? "drawing-faint" : undefined}
          />
        ))}
        <rect x={104} y={148} width={4} height={26} />
        <Ground x1={4} x2={136} y={280} />
        <DimH x1={22} x2={118} y={292} />
      </>
    ),
  },
  "door-pivot": {
    viewBox: "0 0 240 300",
    body: (
      <>
        <rect x={30} y={14} width={180} height={266} />
        <rect x={36} y={20} width={168} height={260} />
        <line x1={84} y1={8} x2={84} y2={286} strokeDasharray="6 3 1 3" className="drawing-faint" />
        <circle cx={84} cy={20} r={2.5} />
        <circle cx={84} cy={280} r={2.5} />
        <rect x={186} y={70} width={4} height={150} />
        {range(5).map((i) => (
          <line key={i} x1={50} y1={60 + i * 44} x2={170} y2={60 + i * 44} className="drawing-faint" />
        ))}
        <Ground x1={8} x2={232} y={280} />
        <DimH x1={30} x2={210} y={292} />
      </>
    ),
  },
  "door-glass": {
    viewBox: "0 0 140 300",
    body: (
      <>
        <rect x={22} y={20} width={96} height={260} />
        <rect x={28} y={26} width={84} height={254} />
        <rect x={46} y={46} width={12} height={212} />
        {range(14).map((i) => (
          <line key={i} x1={46} y1={60 + i * 14} x2={58} y2={50 + i * 14} className="drawing-faint" />
        ))}
        <rect x={100} y={140} width={4} height={36} />
        <Ground x1={4} x2={136} y={280} />
        <DimH x1={22} x2={118} y={292} />
      </>
    ),
  },
  "door-frame": {
    viewBox: "0 0 220 300",
    body: (
      <>
        <rect x={30} y={20} width={120} height={260} />
        <rect x={36} y={26} width={108} height={254} className="drawing-faint" />
        <rect x={42} y={32} width={96} height={248} />
        <rect x={48} y={38} width={84} height={242} className="drawing-faint" />
        <path d="M172 60 h22 v8 h-4 v6 h-6 v10 h-6 v60 h-6 z" />
        <line x1={168} y1={60} x2={168} y2={150} strokeDasharray="2 3" className="drawing-faint" />
        <Ground x1={8} x2={212} y={280} />
        <DimH x1={30} x2={150} y={292} />
      </>
    ),
  },
  "kitchen-run": {
    viewBox: "0 0 400 260",
    body: (
      <>
        <rect x={20} y={36} width={130} height={70} />
        {[0, 1].map((i) => (
          <rect key={i} x={20 + i * 65} y={36} width={65} height={70} className="drawing-faint" />
        ))}
        <rect x={250} y={36} width={130} height={70} />
        <line x1={315} y1={36} x2={315} y2={106} className="drawing-faint" />
        <line x1={165} y1={70} x2={235} y2={70} />
        <line x1={165} y1={100} x2={235} y2={100} />
        <rect x={20} y={156} width={360} height={7} />
        <rect x={20} y={163} width={360} height={67} />
        {[80, 140, 200, 260, 320].map((x) => (
          <line key={x} x1={x} y1={163} x2={x} y2={230} />
        ))}
        {[0, 1, 2].map((i) => (
          <line key={i} x1={140} y1={185 + i * 15} x2={200} y2={185 + i * 15} className="drawing-faint" />
        ))}
        {[24, 84, 204, 264, 324].map((x) => (
          <line key={x} x1={x + 48} y1={172} x2={x + 48} y2={190} />
        ))}
        <path d="M268 156 v-6 a6 6 0 0 1 12 0" className="drawing-faint" />
        <rect x={20} y={230} width={360} height={6} className="drawing-faint" />
        <Ground x1={6} x2={394} y={236} />
        <DimH x1={20} x2={380} y={248} />
      </>
    ),
  },
  "kitchen-island": {
    viewBox: "0 0 400 260",
    body: (
      <>
        {[130, 200, 270].map((x) => (
          <g key={x}>
            <line x1={x} y1={0} x2={x} y2={56} className="drawing-faint" />
            <path d={`M${x - 14} 76 L${x - 6} 56 L${x + 6} 56 L${x + 14} 76 Z`} />
          </g>
        ))}
        <rect x={60} y={150} width={280} height={8} />
        <rect x={74} y={158} width={252} height={72} />
        {[137, 200, 263].map((x) => (
          <line key={x} x1={x} y1={158} x2={x} y2={230} />
        ))}
        {[0, 1].map((i) => (
          <line key={i} x1={74} y1={182 + i * 24} x2={137} y2={182 + i * 24} className="drawing-faint" />
        ))}
        {[160, 222, 284].map((x) => (
          <line key={x} x1={x} y1={170} x2={x + 18} y2={170} />
        ))}
        <Ground x1={10} x2={390} y={236} />
        <DimH x1={60} x2={340} y={248} />
      </>
    ),
  },
  "kitchen-tall": {
    viewBox: "0 0 400 260",
    body: (
      <>
        <rect x={40} y={14} width={320} height={216} />
        {range(5).map((i) => (
          <rect key={i} x={40 + i * 64} y={14} width={64} height={216} className={i === 2 ? "drawing-faint" : undefined} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={172} y1={50 + i * 46} x2={232} y2={50 + i * 46} />
        ))}
        {[98, 154, 246, 302].map((x) => (
          <line key={x} x1={x} y1={110} x2={x} y2={150} />
        ))}
        <rect x={40} y={230} width={320} height={6} className="drawing-faint" />
        <Ground x1={10} x2={390} y={236} />
        <DimH x1={40} x2={360} y={248} />
      </>
    ),
  },
  "wardrobe-hinged": {
    viewBox: "0 0 360 260",
    body: (
      <>
        <rect x={40} y={14} width={280} height={216} />
        <line x1={40} y1={50} x2={320} y2={50} />
        {[110, 180, 250].map((x) => (
          <line key={x} x1={x} y1={14} x2={x} y2={230} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={46 + i * 70} y={56} width={58} height={168} className="drawing-faint" />
        ))}
        <line x1={104} y1={110} x2={104} y2={170} />
        <line x1={116} y1={110} x2={116} y2={170} />
        <line x1={244} y1={110} x2={244} y2={170} />
        <line x1={256} y1={110} x2={256} y2={170} />
        <Ground x1={10} x2={350} y={236} />
        <DimH x1={40} x2={320} y={248} />
        <DimV x={26} y1={14} y2={230} />
      </>
    ),
  },
  "wardrobe-sliding": {
    viewBox: "0 0 360 260",
    body: (
      <>
        <rect x={30} y={14} width={300} height={216} />
        <rect x={30} y={14} width={300} height={8} className="drawing-faint" />
        <rect x={34} y={24} width={104} height={204} />
        <rect x={128} y={26} width={104} height={202} className="drawing-faint" />
        <rect x={222} y={24} width={104} height={204} />
        {[34, 222].map((x) => (
          <line key={x} x1={x} y1={150} x2={x + 104} y2={150} className="drawing-faint" />
        ))}
        <line x1={44} y1={100} x2={44} y2={150} />
        <line x1={316} y1={100} x2={316} y2={150} />
        <Ground x1={10} x2={350} y={236} />
        <DimH x1={30} x2={330} y={248} />
      </>
    ),
  },
  "walk-in": {
    viewBox: "0 0 360 260",
    body: (
      <>
        <rect x={20} y={14} width={320} height={216} />
        {[100, 180, 260].map((x) => (
          <line key={x} x1={x} y1={14} x2={x} y2={230} />
        ))}
        <line x1={24} y1={44} x2={96} y2={44} />
        {range(6).map((i) => (
          <path key={i} d={`M${32 + i * 11} 44 v4 l-5 8 h10 z`} className="drawing-faint" />
        ))}
        <line x1={24} y1={140} x2={96} y2={140} />
        {range(6).map((i) => (
          <path key={i} d={`M${32 + i * 11} 140 v4 l-5 8 h10 z`} className="drawing-faint" />
        ))}
        {range(6).map((i) => (
          <line key={i} x1={100} y1={44 + i * 30} x2={180} y2={44 + i * 30} />
        ))}
        {range(4).map((i) => (
          <rect key={i} x={186} y={130 + i * 24} width={68} height={20} className="drawing-faint" />
        ))}
        {range(4).map((i) => (
          <line key={i} x1={210} y1={140 + i * 24} x2={230} y2={140 + i * 24} />
        ))}
        <line x1={184} y1={50} x2={256} y2={50} />
        {range(5).map((i) => (
          <path key={i} d={`M${194 + i * 13} 50 v4 l-5 8 h10 z`} className="drawing-faint" />
        ))}
        {range(7).map((i) => (
          <line key={i} x1={260} y1={40 + i * 27} x2={340} y2={40 + i * 27} className={i % 2 ? "drawing-faint" : undefined} />
        ))}
        <Ground x1={6} x2={354} y={236} />
        <DimH x1={20} x2={340} y={248} />
      </>
    ),
  },
  bed: {
    viewBox: "0 0 360 240",
    body: (
      <>
        <rect x={80} y={50} width={200} height={110} />
        {range(9).map((i) => (
          <line key={i} x1={80 + (i + 1) * 20} y1={50} x2={80 + (i + 1) * 20} y2={160} className="drawing-faint" />
        ))}
        <rect x={74} y={160} width={212} height={10} />
        <rect x={80} y={170} width={200} height={34} />
        <path d="M84 160 q 0 -14 14 -14 h 164 q 14 0 14 14" className="drawing-faint" />
        <rect x={26} y={164} width={42} height={40} />
        <line x1={26} y1={178} x2={68} y2={178} className="drawing-faint" />
        <rect x={292} y={164} width={42} height={40} />
        <line x1={292} y1={178} x2={334} y2={178} className="drawing-faint" />
        <path d="M38 164 v-26 M32 138 h12 l-3 -14 h-6 z" />
        <path d="M322 164 v-26 M316 138 h12 l-3 -14 h-6 z" />
        <Ground x1={8} x2={352} y={210} />
        <DimH x1={80} x2={280} y={224} />
      </>
    ),
  },
  "dressing-table": {
    viewBox: "0 0 300 260",
    body: (
      <>
        <path d="M100 120 V60 A50 50 0 0 1 200 60 V120 Z" />
        <path d="M108 114 V62 A42 42 0 0 1 192 62 V114 Z" className="drawing-faint" />
        <rect x={50} y={140} width={200} height={8} />
        <rect x={56} y={148} width={60} height={40} />
        <rect x={184} y={148} width={60} height={40} />
        <line x1={56} y1={168} x2={116} y2={168} className="drawing-faint" />
        <line x1={184} y1={168} x2={244} y2={168} className="drawing-faint" />
        <line x1={60} y1={188} x2={62} y2={236} />
        <line x1={112} y1={188} x2={110} y2={236} />
        <line x1={188} y1={188} x2={190} y2={236} />
        <line x1={240} y1={188} x2={238} y2={236} />
        <rect x={128} y={196} width={44} height={8} className="drawing-faint" />
        <line x1={132} y1={204} x2={132} y2={236} className="drawing-faint" />
        <line x1={168} y1={204} x2={168} y2={236} className="drawing-faint" />
        <Ground x1={10} x2={290} y={236} />
        <DimH x1={50} x2={250} y={248} />
      </>
    ),
  },
  "media-wall": {
    viewBox: "0 0 400 260",
    body: (
      <>
        <rect x={20} y={14} width={360} height={216} className="drawing-faint" />
        {range(16).map((i) => (
          <line key={i} x1={26 + i * 6} y1={14} x2={26 + i * 6} y2={230} className={i % 4 ? "drawing-faint" : undefined} />
        ))}
        <rect x={140} y={60} width={180} height={102} />
        <rect x={146} y={66} width={168} height={90} className="drawing-faint" />
        <rect x={120} y={186} width={240} height={36} />
        {[180, 240, 300].map((x) => (
          <line key={x} x1={x} y1={186} x2={x} y2={222} />
        ))}
        {[0, 1, 2].map((i) => (
          <line key={i} x1={336} y1={60 + i * 34} x2={376} y2={60 + i * 34} />
        ))}
        <Ground x1={6} x2={394} y={230} />
        <DimH x1={20} x2={380} y={244} />
      </>
    ),
  },
  shelving: {
    viewBox: "0 0 320 260",
    body: (
      <>
        <rect x={40} y={14} width={240} height={216} />
        {[100, 160, 220].map((x) => (
          <line key={x} x1={x} y1={14} x2={x} y2={230} />
        ))}
        {[56, 98, 140, 182].map((y) => (
          <line key={y} x1={40} y1={y} x2={280} y2={y} />
        ))}
        {range(7).map((i) => (
          <rect key={i} x={46 + i * 6} y={28 + (i % 3) * 2} width={5} height={28 - (i % 3) * 2} className="drawing-faint" />
        ))}
        {range(5).map((i) => (
          <rect key={i} x={168 + i * 7} y={110 + (i % 2) * 4} width={6} height={30 - (i % 2) * 4} className="drawing-faint" />
        ))}
        <circle cx={130} cy={128} r={10} className="drawing-faint" />
        <path d="M232 98 q 14 -30 28 0" className="drawing-faint" />
        <rect x={106} y={196} width={48} height={34} className="drawing-faint" />
        <rect x={226} y={196} width={48} height={34} className="drawing-faint" />
        <Ground x1={10} x2={310} y={236} />
        <DimH x1={40} x2={280} y={248} />
      </>
    ),
  },
  "dining-table": {
    viewBox: "0 0 400 240",
    body: (
      <>
        <rect x={60} y={110} width={280} height={10} />
        <line x1={60} y1={124} x2={340} y2={124} className="drawing-faint" />
        <path d="M90 120 L98 206 M310 120 L302 206" />
        <path d="M100 120 L104 206 M300 120 L296 206" className="drawing-faint" />
        <rect x={110} y={160} width={180} height={6} className="drawing-faint" />
        <Ground x1={10} x2={390} y={206} />
        <DimH x1={60} x2={340} y={220} />
      </>
    ),
  },
  sofa: {
    viewBox: "0 0 400 240",
    body: (
      <>
        <path d="M70 92 Q70 82 80 82 L320 82 Q330 82 330 92 L330 140 L70 140 Z" />
        <rect x={52} y={110} width={30} height={62} rx={4} />
        <rect x={318} y={110} width={30} height={62} rx={4} />
        <rect x={82} y={140} width={236} height={32} />
        <line x1={200} y1={140} x2={200} y2={172} className="drawing-faint" />
        <line x1={200} y1={86} x2={200} y2={140} className="drawing-faint" />
        <line x1={58} y1={172} x2={342} y2={172} />
        <path d="M66 172 L62 206 M334 172 L338 206" />
        <Ground x1={10} x2={390} y={206} />
        <DimH x1={52} x2={348} y={220} />
      </>
    ),
  },
  "sofa-carved": {
    viewBox: "0 0 400 240",
    body: (
      <>
        <path d="M70 120 L70 92 Q110 92 130 74 Q165 50 200 50 Q235 50 270 74 Q290 92 330 92 L330 120" />
        <path d="M86 116 L86 100 Q120 100 140 84 Q170 64 200 64 Q230 64 260 84 Q280 100 314 100 L314 116" className="drawing-faint" />
        {range(7).map((i) => (
          <circle key={i} cx={128 + i * 24} cy={96 - Math.round(Math.sin((i / 6) * Math.PI) * 18)} r={5} className="drawing-faint" />
        ))}
        <circle cx={200} cy={78} r={9} />
        <path d="M54 172 L54 126 Q54 112 68 114 L76 116 L76 150" />
        <path d="M346 172 L346 126 Q346 112 332 114 L324 116 L324 150" />
        <rect x={76} y={120} width={248} height={30} className="drawing-faint" />
        <rect x={70} y={150} width={260} height={22} />
        <path d="M60 172 Q58 192 66 206 M340 172 Q342 192 334 206" />
        <Ground x1={10} x2={390} y={206} />
        <DimH x1={54} x2={346} y={220} />
      </>
    ),
  },
  dewan: {
    viewBox: "0 0 400 240",
    body: (
      <>
        <rect x={50} y={150} width={300} height={16} />
        <rect x={56} y={132} width={288} height={18} rx={3} className="drawing-faint" />
        <path d="M50 150 L50 104 Q50 96 58 96 L66 96 L66 132" />
        <path d="M350 150 L350 104 Q350 96 342 96 L334 96 L334 132" />
        {[84, 120, 156].map((x) => (
          <rect key={x} x={x} y={106} width={30} height={26} rx={6} className="drawing-faint" />
        ))}
        {range(14).map((i) => (
          <line key={i} x1={60 + i * 21} y1={170} x2={60 + i * 21} y2={190} className="drawing-faint" />
        ))}
        <path d="M58 166 L58 206 M342 166 L342 206" />
        <Ground x1={10} x2={390} y={206} />
        <DimH x1={50} x2={350} y={220} />
      </>
    ),
  },
  desk: {
    viewBox: "0 0 400 240",
    body: (
      <>
        <rect x={70} y={104} width={260} height={10} />
        <rect x={232} y={114} width={92} height={56} />
        {[132, 151].map((y) => (
          <line key={y} x1={232} y1={y} x2={324} y2={y} />
        ))}
        {[123, 142, 161].map((y) => (
          <line key={y} x1={268} y1={y} x2={288} y2={y} className="drawing-faint" />
        ))}
        <path d="M78 114 L80 206 M90 114 L90 206" />
        <path d="M232 170 L234 206 M324 170 L322 206" />
        <rect x={120} y={64} width={46} height={40} className="drawing-faint" />
        <path d="M200 104 L206 70 L222 70" className="drawing-faint" />
        <Ground x1={10} x2={390} y={206} />
        <DimH x1={70} x2={330} y={220} />
      </>
    ),
  },
  sideboard: {
    viewBox: "0 0 400 240",
    body: (
      <>
        <rect x={50} y={92} width={300} height={8} />
        <rect x={56} y={100} width={288} height={80} />
        {[128, 200, 272].map((x) => (
          <line key={x} x1={x} y1={100} x2={x} y2={180} />
        ))}
        {range(32).map((i) => (
          <line key={i} x1={62 + i * 9} y1={106} x2={62 + i * 9} y2={174} className="drawing-faint" />
        ))}
        <line x1={70} y1={180} x2={74} y2={206} />
        <line x1={330} y1={180} x2={326} y2={206} />
        <Ground x1={10} x2={390} y={206} />
        <DimH x1={50} x2={350} y={220} />
      </>
    ),
  },
  partition: {
    viewBox: "0 0 260 280",
    body: (
      <>
        <rect x={40} y={14} width={180} height={236} />
        <rect x={50} y={24} width={160} height={216} className="drawing-faint" />
        {range(9).map((i) => (
          <line key={`a${i}`} x1={50 + i * 20} y1={24} x2={50} y2={24 + i * 20} />
        ))}
        {range(9).map((i) => (
          <line key={`b${i}`} x1={210} y1={24 + i * 27} x2={50 + Math.max(0, 160 - i * 27)} y2={240} className="drawing-faint" />
        ))}
        {range(8).map((i) => (
          <line key={`c${i}`} x1={50 + i * 20} y1={240} x2={210} y2={240 - (160 - i * 20) * 1.35} />
        ))}
        <Ground x1={10} x2={250} y={250} />
        <DimH x1={40} x2={220} y={264} />
      </>
    ),
  },
  "wall-cladding": {
    viewBox: "0 0 400 260",
    body: (
      <>
        <rect x={20} y={14} width={360} height={216} />
        {range(29).map((i) => (
          <line key={i} x1={32 + i * 12} y1={14} x2={32 + i * 12} y2={170} className={i % 2 ? "drawing-faint" : undefined} />
        ))}
        <line x1={20} y1={170} x2={380} y2={170} />
        <line x1={20} y1={176} x2={380} y2={176} />
        {range(6).map((i) => (
          <rect key={i} x={26 + i * 59} y={182} width={53} height={38} className="drawing-faint" />
        ))}
        <rect x={20} y={222} width={360} height={8} />
        <Ground x1={6} x2={394} y={230} />
        <DimH x1={20} x2={380} y={244} />
      </>
    ),
  },
  staircase: {
    viewBox: "0 -56 320 316",
    body: (
      <>
        <path d={`M30 230 ${range(10).map((i) => `V${230 - (i + 1) * 20} H${30 + (i + 1) * 26}`).join(" ")}`} />
        <line x1={30} y1={236} x2={290} y2={30} className="drawing-faint" />
        <line x1={44} y1={160} x2={300} y2={-42} />
        {range(10).map((i) => (
          <line key={i} x1={44 + i * 26} y1={210 - i * 20} x2={44 + i * 26} y2={160 - i * 20.3} className="drawing-faint" />
        ))}
        <rect x={34} y={140} width={10} height={90} />
        <Ground x1={6} x2={314} y={230} />
        <DimH x1={30} x2={290} y={246} />
      </>
    ),
  },
  ceiling: {
    viewBox: "0 0 400 260",
    body: (
      <>
        <rect x={20} y={20} width={360} height={200} />
        {range(4).map((r) =>
          range(7).map((c) => (
            <g key={`${r}-${c}`}>
              <rect x={28 + c * 50} y={28 + r * 47} width={44} height={41} />
              <rect x={34 + c * 50} y={34 + r * 47} width={32} height={29} className="drawing-faint" />
            </g>
          )),
        )}
        <circle cx={200} cy={120} r={4} />
        <DimH x1={20} x2={380} y={238} />
      </>
    ),
  },
};

export function drawingViewBox(kind: DrawingKind): string {
  return DRAWINGS[kind].viewBox;
}

export function Drawing({ kind, className }: { kind: DrawingKind; className?: string }) {
  const d = DRAWINGS[kind];
  return (
    <svg
      viewBox={d.viewBox}
      className={["drawing", className].filter(Boolean).join(" ")}
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      {d.body}
    </svg>
  );
}
