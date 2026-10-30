"use client";

import { motion } from "framer-motion";
import { colors } from "@/constants/colors";

const DURATION = 18;

/**
 * Крива дорога — максимально плавні cubic (симетричні control points).
 */
const ROAD_PATH =
  "M 80 300 C 40 250, 55 200, 110 185 C 170 168, 190 210, 240 175 C 285 145, 275 95, 315 88 C 350 82, 358 120, 340 165 C 318 220, 295 250, 265 285 C 240 312, 195 330, 145 328 C 105 326, 95 320, 80 300";

const pins = [
  { top: "50%", left: "28%", label: "Старт" },
  { top: "40%", left: "52%", label: "Теорія" },
  { top: "22%", left: "76%", label: "Практика" },
  { top: "78%", left: "45%", label: "Іспит" },
] as const;

type BuildingSpec = {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  roof: string;
  style: "flat" | "pitch" | "tower";
  windows: number;
};

const buildings: BuildingSpec[] = [
  { x: 16, y: 36, w: 54, h: 72, fill: colors.background, roof: colors.mapBuilding, style: "pitch", windows: 6 },
  { x: 78, y: 24, w: 46, h: 84, fill: "#F2F2F0", roof: colors.brand, style: "flat", windows: 8 },
  { x: 134, y: 44, w: 60, h: 64, fill: "#FAFAF8", roof: "#D6D6D2", style: "pitch", windows: 6 },
  { x: 210, y: 18, w: 42, h: 90, fill: "#EEEEEC", roof: "#C8C8C4", style: "tower", windows: 9 },
  { x: 264, y: 32, w: 58, h: 76, fill: colors.background, roof: colors.border, style: "flat", windows: 8 },
  { x: 332, y: 40, w: 50, h: 68, fill: "#F4F4F2", roof: colors.brand, style: "pitch", windows: 6 },
  { x: 22, y: 128, w: 62, h: 60, fill: "#F6F6F4", roof: "#DADAD6", style: "flat", windows: 6 },
  { x: 98, y: 118, w: 50, h: 70, fill: colors.background, roof: "#E0E0DC", style: "tower", windows: 8 },
  { x: 168, y: 136, w: 72, h: 52, fill: "#EDEDEB", roof: "#C8C8C4", style: "pitch", windows: 6 },
  { x: 262, y: 122, w: 54, h: 66, fill: "#FAFAF8", roof: colors.brand, style: "flat", windows: 8 },
  { x: 330, y: 130, w: 52, h: 58, fill: "#F0F0EE", roof: "#D6D6D2", style: "pitch", windows: 4 },
  { x: 28, y: 218, w: 56, h: 56, fill: colors.background, roof: colors.mapBuilding, style: "flat", windows: 6 },
  { x: 100, y: 208, w: 66, h: 66, fill: colors.secondary, roof: colors.brand, style: "pitch", windows: 8 },
  { x: 186, y: 226, w: 48, h: 48, fill: "#FAFAF8", roof: "#CFCFCB", style: "flat", windows: 4 },
  { x: 252, y: 202, w: 60, h: 72, fill: "#EEEEEC", roof: "#D0D0CC", style: "tower", windows: 9 },
  { x: 328, y: 216, w: 54, h: 58, fill: colors.background, roof: colors.border, style: "pitch", windows: 6 },
  { x: 38, y: 298, w: 72, h: 50, fill: "#F5F5F3", roof: "#DADAD6", style: "flat", windows: 6 },
  { x: 128, y: 292, w: 52, h: 56, fill: colors.background, roof: colors.brand, style: "pitch", windows: 4 },
  { x: 200, y: 304, w: 64, h: 44, fill: "#F0F0EE", roof: "#C8C8C4", style: "flat", windows: 6 },
  { x: 284, y: 296, w: 50, h: 52, fill: "#FAFAF8", roof: colors.mapBuilding, style: "tower", windows: 6 },
  { x: 346, y: 308, w: 42, h: 40, fill: "#EEEEEC", roof: colors.brand, style: "pitch", windows: 4 },
];

function Building({ b }: { b: BuildingSpec }) {
  const cols = b.w > 55 ? 3 : 2;
  const rows = Math.ceil(b.windows / cols);
  const ww = Math.min(10, (b.w - 16) / cols - 3);
  const wh = 8;

  return (
    <g>
      <rect
        x={b.x}
        y={b.y}
        width={b.w}
        height={b.h}
        rx={b.style === "tower" ? 3 : 6}
        fill={b.fill}
        stroke="#E0E0DC"
        strokeWidth="1"
      />

      {b.style === "pitch" ? (
        <path
          d={`M${b.x - 2} ${b.y + 2} L${b.x + b.w / 2} ${b.y - 14} L${b.x + b.w + 2} ${b.y + 2} Z`}
          fill={b.roof}
          stroke="#D4D4D0"
          strokeWidth="0.75"
        />
      ) : b.style === "tower" ? (
        <>
          <rect
            x={b.x + 6}
            y={b.y - 16}
            width={b.w - 12}
            height={18}
            rx="2"
            fill={b.roof}
          />
          <rect
            x={b.x + b.w / 2 - 3}
            y={b.y - 26}
            width={6}
            height={12}
            rx="1"
            fill="#C4C4C0"
          />
        </>
      ) : (
        <rect x={b.x} y={b.y - 6} width={b.w} height={8} rx="2" fill={b.roof} />
      )}

      <rect
        x={b.x + b.w / 2 - 6}
        y={b.y + b.h - 18}
        width={12}
        height={18}
        rx="2"
        fill="#D2D2CE"
      />

      {Array.from({ length: rows * cols }).map((_, i) => {
        if (i >= b.windows) return null;
        const col = i % cols;
        const row = Math.floor(i / cols);
        const lit = (i + Math.round(b.x)) % 5 === 0;
        return (
          <rect
            key={i}
            x={b.x + 8 + col * (ww + 4)}
            y={b.y + 10 + row * (wh + 5)}
            width={ww}
            height={wh}
            rx="1.5"
            fill={lit ? colors.brand : colors.mapBuilding}
            opacity={lit ? 0.9 : 1}
          />
        );
      })}
    </g>
  );
}

function CarGlyph() {
  return (
    <g>
      <ellipse cx="0" cy="10" rx="22" ry="4" fill={colors.ink} opacity=".12" />
      <rect x="-26" y="-10" width="52" height="20" rx="8" fill={colors.brand} />
      <rect x="8" y="-7" width="14" height="14" rx="3" fill={colors.foreground} opacity=".45" />
      <rect x="-18" y="-7" width="12" height="14" rx="3" fill={colors.foreground} opacity=".28" />
      <rect x="20" y="-5" width="5" height="4" rx="1" fill={colors.accent} />
      <rect x="20" y="1" width="5" height="4" rx="1" fill={colors.accent} />
      <rect x="-24" y="-5" width="4" height="4" rx="1" fill={colors.foreground} />
      <rect x="-24" y="1" width="4" height="4" rx="1" fill={colors.foreground} />
      <rect x="-4" y="-12" width="6" height="3" rx="1" fill={colors.brandDeep} />
      <rect x="-4" y="9" width="6" height="3" rx="1" fill={colors.brandDeep} />
    </g>
  );
}

function Pin({
  top,
  left,
  label,
  delay,
}: {
  top: string;
  left: string;
  label: string;
  delay: number;
}) {
  return (
    <motion.div
      className="absolute z-10 -translate-x-1/2 -translate-y-full"
      style={{ top, left }}
      animate={{ y: [0, -3, 0] }}
      transition={{
        duration: 2.8,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="flex flex-col items-center">
        <div className="rounded-full bg-brand px-2 py-0.5 text-[9px] font-extrabold tracking-wide text-brand-foreground uppercase shadow-sm">
          {label}
        </div>
        <div className="mt-0.5 flex size-6 items-center justify-center rounded-full bg-brand shadow-sm ring-2 ring-white">
          <span className="size-1.5 rounded-full bg-ink" />
        </div>
        <div className="h-0 w-0 border-x-[6px] border-t-[8px] border-x-transparent border-t-brand" />
      </div>
    </motion.div>
  );
}

export function HeroScene() {
  return (
    <div
      className="relative h-full min-h-[300px] w-full overflow-hidden bg-transparent sm:min-h-[360px] lg:min-h-full"
      aria-label="Маршрут навчання ROMDOMDOM містом"
    >
      <svg
        className="absolute inset-0 size-full"
        viewBox="0 0 400 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <filter id="bShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.07" />
          </filter>
          <radialGradient id="buildingsFade" cx="50%" cy="48%" r="59%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="33%" stopColor="white" stopOpacity="1" />
            <stop offset="62%" stopColor="white" stopOpacity="0.38" />
            <stop offset="84%" stopColor="white" stopOpacity="0.09" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask
            id="buildingsMask"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="400"
            height="400"
          >
            <rect width="400" height="400" fill="url(#buildingsFade)" />
          </mask>
        </defs>

        <g filter="url(#bShadow)" mask="url(#buildingsMask)">
          {buildings.map((b, i) => (
            <Building key={i} b={b} />
          ))}
        </g>

        {/* непрозора підкладка — дорога суцільно поверх будинків */}
        <path
          d={ROAD_PATH}
          fill="none"
          stroke={colors.background}
          strokeWidth="34"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={ROAD_PATH}
          fill="none"
          stroke={colors.mapRoad}
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={ROAD_PATH}
          fill="none"
          stroke={colors.mapRoadInner}
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          id="hero-road"
          d={ROAD_PATH}
          fill="none"
          stroke={colors.brand}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="10 14"
        />

        <g>
          <animateMotion
            dur={`${DURATION}s`}
            repeatCount="indefinite"
            rotate="auto"
            calcMode="linear"
            keyPoints="0;1"
            keyTimes="0;1"
          >
            <mpath href="#hero-road" />
          </animateMotion>
          <CarGlyph />
        </g>
      </svg>

      {pins.map((pin, i) => (
        <Pin
          key={pin.label}
          top={pin.top}
          left={pin.left}
          label={pin.label}
          delay={i * 0.3}
        />
      ))}
    </div>
  );
}
