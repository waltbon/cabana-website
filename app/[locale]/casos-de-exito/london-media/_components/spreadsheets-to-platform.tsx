import { LayoutDashboard, Megaphone, MessageCircle, Sparkles, Users } from "lucide-react";

/** Loose spreadsheets: position, rotation and filled cells as [column, row]. */
const sheets = [
  { x: 24, y: 66, rotate: 9, cells: [[0, 1], [1, 1], [2, 2], [0, 3]] },
  { x: 176, y: 20, rotate: -6, cells: [[0, 1], [2, 1], [0, 2], [1, 2]] },
  { x: 46, y: 166, rotate: -5, cells: [[0, 1], [1, 1], [1, 2], [2, 3]] },
];

const sidebar = [
  { Icon: LayoutDashboard, y: 268 },
  { Icon: Megaphone, y: 304, active: true },
  { Icon: Users, y: 340 },
  { Icon: Sparkles, y: 376 },
];

const bars = [
  { height: 52, className: "fill-cabana-light" },
  { height: 78, className: "fill-cabana-blue" },
  { height: 64, className: "fill-cabana-light" },
  { height: 100, className: "fill-cabana-blue" },
  { height: 86, className: "fill-cabana-light" },
  { height: 126, className: "fill-cabana-green" },
];

/** Decorative: spreadsheets that become one platform, with its assistant. */
export function SpreadsheetsToPlatform() {
  return (
    <svg viewBox="0 0 544 486" className="h-auto w-full" fill="none" aria-hidden>
      {sheets.map(({ x, y, rotate, cells }) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rotate} 89 63)`}>
          <rect
            width="178"
            height="126"
            rx="8"
            strokeWidth="2"
            className="fill-slate-800 stroke-slate-300"
          />
          <path d="M1 9a8 8 0 0 1 8-8h160a8 8 0 0 1 8 8v17H1Z" className="fill-slate-600" />
          <path
            d="M1 26H177M1 60H177M1 93H177M59 1V125M118 1V125"
            className="stroke-slate-500"
          />
          {cells.map(([col, row]) => (
            <rect
              key={`${col}-${row}`}
              x={13 + col * 59}
              y={7 + row * 33}
              width={col === row ? 34 : 26}
              height="6"
              rx="3"
              className="fill-slate-400"
            />
          ))}
        </g>
      ))}
      <path
        d="M362 102C420 104 454 132 460 184"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="9 8"
        className="stroke-cabana-green"
      />
      <path
        d="M448 176L460 190L471 175"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-cabana-green"
      />
      <rect x="190" y="218" width="350" height="246" rx="12" className="fill-white" />
      <path d="M190 230a12 12 0 0 1 12-12H528a12 12 0 0 1 12 12V248H190Z" className="fill-cabana-light" />
      <path d="M190 248H246V464H202a12 12 0 0 1-12-12Z" className="fill-cabana-dark" />
      {[208, 222, 236].map((cx) => (
        <circle key={cx} cx={cx} cy="233" r="4" className="fill-cabana-dark" />
      ))}
      {sidebar.map(({ Icon, y, active }) => (
        <Icon
          key={y}
          x={208}
          y={y}
          width={20}
          height={20}
          className={active ? "text-cabana-green" : "text-slate-300"}
        />
      ))}
      <rect x="266" y="268" width="110" height="10" rx="5" className="fill-cabana-dark" />
      <rect x="266" y="286" width="70" height="7" rx="3.5" className="fill-cabana-light" />
      {bars.map(({ height, className }, i) => (
        <rect
          key={height}
          x={266 + i * 42}
          y={444 - height}
          width="30"
          height={height}
          rx="4"
          className={className}
        />
      ))}
      <rect
        x="114"
        y="414"
        width="214"
        height="68"
        rx="14"
        strokeWidth="4"
        className="fill-cabana-green stroke-cabana-dark"
      />
      <MessageCircle x={132} y={434} width={28} height={28} className="text-cabana-dark" />
      <rect x="172" y="436" width="128" height="8" rx="4" className="fill-cabana-dark" />
      <rect x="172" y="452" width="84" height="8" rx="4" className="fill-cabana-dark" />
    </svg>
  );
}
