export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="14" fill="#073b39" />
      <path d="M10 48 L28 18 L38 34 L44 26 L54 48 Z" fill="#f4f6f5" />
      <path d="M28 18 L33 26.3 L28 30 L23 26.3 Z" fill="#f2a900" />
    </svg>
  );
}
