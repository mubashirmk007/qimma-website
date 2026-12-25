"use client";

import { motion } from "motion/react";

type Shape =
  | { t: "c"; cx: number; cy: number; r: number }
  | { t: "p"; d: string }
  | { t: "l"; x1: number; y1: number; x2: number; y2: number };

const ring = (n: number, r: number, size: number, cx = 60, cy = 60): Shape[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return { t: "c", cx: +(cx + Math.cos(a) * r).toFixed(2), cy: +(cy + Math.sin(a) * r).toFixed(2), r: size };
  });

const hex = (cx: number, cy: number, r: number) =>
  "M" +
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  }).join(" L") +
  " Z";

const shapes: Record<string, Shape[]> = {
  transmitters: [
    { t: "c", cx: 60, cy: 42, r: 28 },
    { t: "p", d: "M44 34 H76 V50 H44 Z" },
    { t: "p", d: "M50 42 H58 M62 42 H70" },
    { t: "p", d: "M52 70 V82 H68 V70" },
    { t: "p", d: hex(60, 94, 12) },
    { t: "p", d: "M88 38 H100 V46 H88" },
  ],
  gauges: [
    { t: "c", cx: 60, cy: 54, r: 42 },
    { t: "c", cx: 60, cy: 54, r: 34 },
    { t: "p", d: "M33 74 L38 70 M28 54 H34 M33 34 L38 38 M60 26 V32 M87 34 L82 38 M92 54 H86 M87 74 L82 70" },
    { t: "p", d: "M60 54 L80 38" },
    { t: "c", cx: 60, cy: 54, r: 4 },
    { t: "p", d: "M54 96 V106 H66 V96" },
  ],
  switches: [
    { t: "p", d: "M30 18 H90 V96 H30 Z" },
    { t: "p", d: "M42 30 H78 V52 H42 Z" },
    { t: "p", d: "M46 66 H56 M64 66 L76 58 M76 66 H74" },
    { t: "c", cx: 60, cy: 66, r: 3 },
    { t: "p", d: "M42 96 V108 M54 96 V108 M66 96 V108 M78 96 V108" },
  ],
  converters: [
    { t: "p", d: "M34 24 H86 V96 H34 Z" },
    { t: "p", d: "M42 48 C 46 38, 50 38, 54 48 S 62 58, 66 48" },
    { t: "p", d: "M54 76 H62 V66 H70 V76 H78" },
    { t: "p", d: "M14 44 H34 M86 72 H106" },
    { t: "p", d: "M98 66 L106 72 L98 78" },
  ],
  hardware: [
    { t: "p", d: "M8 70 H112 M8 78 H112" },
    { t: "p", d: "M14 30 H34 V90 H14 Z M38 30 H58 V90 H38 Z M62 30 H82 V90 H62 Z M86 30 H106 V90 H86 Z" },
    { t: "c", cx: 24, cy: 44, r: 5 },
    { t: "c", cx: 48, cy: 44, r: 5 },
    { t: "c", cx: 72, cy: 44, r: 5 },
    { t: "c", cx: 96, cy: 44, r: 5 },
  ],
  bearings: [
    { t: "c", cx: 60, cy: 60, r: 48 },
    { t: "c", cx: 60, cy: 60, r: 40 },
    { t: "c", cx: 60, cy: 60, r: 22 },
    { t: "c", cx: 60, cy: 60, r: 14 },
    ...ring(9, 31, 6),
  ],
  valves: [
    { t: "p", d: "M10 50 H40 M80 50 H110 M10 74 H40 M80 74 H110" },
    { t: "p", d: "M10 44 V80 M110 44 V80" },
    { t: "c", cx: 60, cy: 62, r: 21 },
    { t: "p", d: "M60 41 V18 M38 18 H82" },
    { t: "c", cx: 60, cy: 62, r: 7 },
  ],
  hydraulics: [
    { t: "p", d: "M26 92 C 46 92, 40 34, 66 34 S 92 60, 96 40" },
    { t: "p", d: "M36 98 C 56 98, 52 44, 70 44 S 88 66, 104 46" },
    { t: "p", d: hex(24, 96, 10) },
    { t: "p", d: hex(102, 38, 10) },
  ],
  flanges: [
    { t: "c", cx: 60, cy: 60, r: 50 },
    { t: "c", cx: 60, cy: 60, r: 22 },
    { t: "c", cx: 60, cy: 60, r: 28 },
    ...ring(8, 39, 5),
  ],
  fasteners: [
    { t: "p", d: "M16 38 H40 V82 H16 Z M16 52 H40 M16 68 H40" },
    { t: "p", d: "M40 50 H104 L108 54 V66 L104 70 H40" },
    { t: "p", d: "M58 50 L64 70 M68 50 L74 70 M78 50 L84 70 M88 50 L94 70 M98 50 L104 70" },
  ],
  seals: [
    { t: "c", cx: 60, cy: 60, r: 46 },
    { t: "c", cx: 60, cy: 60, r: 34 },
    { t: "c", cx: 60, cy: 60, r: 40 },
    { t: "p", d: "M96 20 l10 -6 M100 26 l12 -2" },
  ],
  belts: [
    { t: "c", cx: 36, cy: 60, r: 24 },
    { t: "c", cx: 36, cy: 60, r: 6 },
    { t: "c", cx: 92, cy: 60, r: 14 },
    { t: "c", cx: 92, cy: 60, r: 4 },
    { t: "p", d: "M33 34 L91 45 M33 86 L91 75" },
  ],
  motors: [
    { t: "p", d: "M18 38 H82 V88 H18 Z" },
    { t: "p", d: "M28 38 V88 M40 38 V88 M52 38 V88 M64 38 V88" },
    { t: "p", d: "M82 56 H92 V70 H82 M92 63 H112" },
    { t: "p", d: "M40 38 V26 H62 V38" },
    { t: "p", d: "M12 96 H90 M24 88 V96 M76 88 V96" },
  ],
};

export default function PartIcon({ id, className = "" }: { id: string; className?: string }) {
  const list = shapes[id] ?? shapes.bearings;
  return (
    <motion.svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
    >
      {list.map((s, i) => {
        const variants = {
          hidden: { pathLength: 0, opacity: 0 },
          show: { pathLength: 1, opacity: 1, transition: { duration: 1.1, delay: i * 0.06, ease: "easeInOut" as const } },
        };
        if (s.t === "c") return <motion.circle key={i} cx={s.cx} cy={s.cy} r={s.r} variants={variants} />;
        if (s.t === "l") return <motion.line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} variants={variants} />;
        return <motion.path key={i} d={s.d} variants={variants} />;
      })}
    </motion.svg>
  );
}
