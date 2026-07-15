type IconProps = Readonly<{ className?: string }>;

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function ArrowDown({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 4v15m0 0-6-6m6 6 6-6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function ThemeMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3.3" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 2.2v2.2M12 19.6v2.2M21.8 12h-2.2M4.4 12H2.2M18.93 5.07l-1.56 1.56M6.63 17.37l-1.56 1.56M18.93 18.93l-1.56-1.56M6.63 6.63 5.07 5.07"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function MotionMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 8c2.2-3.2 4.4-3.2 6.6 0s4.4 3.2 6.6 0 4.4-3.2 6.6 0" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 16c2.2-3.2 4.4-3.2 6.6 0s4.4 3.2 6.6 0 4.4-3.2 6.6 0" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function MenuMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 7h18M3 17h18" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function CheckMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m4 10.5 3.4 3.4L16 5.7" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}
