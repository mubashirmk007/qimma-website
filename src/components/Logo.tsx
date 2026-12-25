export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="14" fill="#073b39" />
      <path d="M17 47 V17 H24 L40 37 V17 H47 V47 H40 L24 27 V47 Z" fill="#f4f6f5" />
      <rect x="40" y="17" width="7" height="7" fill="#f2a900" />
    </svg>
  );
}
