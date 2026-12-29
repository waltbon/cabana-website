import {
  ChartColumn,
  Check,
  Database,
  FileSpreadsheet,
  Plus,
  Sparkles,
  Truck,
  Users,
  Warehouse,
  Wrench,
} from "lucide-react";

const marks = { keep: Check, adjust: Wrench, add: Plus };

const parts = [
  { x: 0, y: 6, Icon: Database, mark: "keep" },
  { x: 0, y: 107, Icon: FileSpreadsheet, mark: "adjust" },
  { x: 0, y: 208, Icon: Truck, mark: "keep" },
  { x: 132, y: 107, Icon: Warehouse, mark: "add" },
  { x: 264, y: 6, Icon: ChartColumn, mark: "keep" },
  { x: 264, y: 107, Icon: Sparkles, mark: "add" },
  { x: 264, y: 208, Icon: Users, mark: "adjust" },
] as const;

/** Decorative blueprint: parts to keep (check), adjust (wrench) and add (plus, dashed). */
export function ArchitectureSketch() {
  return (
    <svg viewBox="0 0 368 298" className="h-auto w-full" fill="none" aria-hidden>
      <path
        d="M96 151H132M96 50Q114 50 114 68V133Q114 151 132 151M96 252Q114 252 114 234V169Q114 151 132 151M228 151H264M228 151Q246 151 246 133V68Q246 50 264 50M228 151Q246 151 246 169V234Q246 252 264 252"
        className="stroke-slate-400"
        strokeWidth="2"
      />
      {parts.map(({ x, y, Icon, mark }) => {
        const Mark = marks[mark];
        const isNew = mark === "add";
        return (
          <g key={`${x}-${y}`}>
            <rect
              x={x + 1}
              y={y + 1}
              width="94"
              height="86"
              rx="10"
              strokeWidth="2"
              strokeDasharray={isNew ? "6 5" : undefined}
              className={isNew ? "stroke-cabana-green" : "stroke-slate-300"}
            />
            <Icon
              x={x + 32}
              y={y + 28}
              width={32}
              height={32}
              className={isNew ? "text-cabana-green" : "text-white"}
            />
            <circle
              cx={x + 88}
              cy={y + 8}
              r="14"
              className={mark === "keep" ? "fill-white" : "fill-cabana-green"}
            />
            <Mark x={x + 80} y={y} width={16} height={16} className="text-cabana-dark" />
          </g>
        );
      })}
    </svg>
  );
}
