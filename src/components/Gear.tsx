function gearPath(teeth = 14, outer = 56, inner = 46, cx = 60, cy = 60) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const p = [
      [inner, a],
      [outer, a + step * 0.18],
      [outer, a + step * 0.5],
      [inner, a + step * 0.68],
    ];
    for (const [r, ang] of p) pts.push(`${(cx + Math.cos(ang) * r).toFixed(2)} ${(cy + Math.sin(ang) * r).toFixed(2)}`);
  }
  return `M${pts.join(" L")} Z`;
}

export default function Gear({ className = "", teeth = 14 }: { className?: string; teeth?: number }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path d={gearPath(teeth)} />
      <circle cx="60" cy="60" r="18" />
      <circle cx="60" cy="60" r="34" strokeDasharray="3 5" />
    </svg>
  );
}
