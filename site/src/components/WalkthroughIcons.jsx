const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
  focusable: "false",
};

export function PlayIcon({ size = 18, className }) {
  return (
    <svg {...base} width={size} height={size} className={className}>
      <path d="M8 5.8v12.4a.8.8 0 0 0 1.24.66l9.3-6.2a.8.8 0 0 0 0-1.32l-9.3-6.2A.8.8 0 0 0 8 5.8Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function CloseIcon({ size = 18, className }) {
  return (
    <svg {...base} width={size} height={size} className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function ClockIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <circle cx="12" cy="12" r="8.25" />
      <path d="M12 7.75V12l3 1.75" />
    </svg>
  );
}

export function TerminalIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <rect x="3.25" y="4.5" width="17.5" height="15" rx="2.25" />
      <path d="m7.5 10 2.5 2.25L7.5 14.5M13 14.75h3.5" />
    </svg>
  );
}

export function ScreenPlayIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <rect x="3" y="4.5" width="18" height="12.5" rx="2" />
      <path d="M10.4 8.2v5.1l4.4-2.55-4.4-2.55ZM8.5 20.5h7" />
    </svg>
  );
}

export function CodeIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M8.5 8 4.75 12l3.75 4M15.5 8l3.75 4-3.75 4M13.5 5.5l-3 13" />
    </svg>
  );
}

export function GridIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
    </svg>
  );
}

export function ShieldIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M12 3.5 5.25 6v5.4c0 4.1 2.9 7.3 6.75 9.1 3.85-1.8 6.75-5 6.75-9.1V6L12 3.5Z" />
      <path d="m9.25 12 2 2 3.5-3.75" />
    </svg>
  );
}

export function CalendarIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <rect x="4" y="5.5" width="16" height="14.5" rx="2" />
      <path d="M4 9.5h16M8.5 3.5v4M15.5 3.5v4" />
      <path d="M8 13h2.5M13.5 13H16M8 16.5h2.5" />
    </svg>
  );
}

export function SparklesIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M12 4.5 13.4 9l4.5 1.4-4.5 1.4L12 16.3l-1.4-4.5L6.1 10.4 10.6 9 12 4.5Z" />
      <path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
    </svg>
  );
}

export function LayersIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="m12 4 8 4-8 4-8-4 8-4Z" />
      <path d="m4 12 8 4 8-4M4 16l8 4 8-4" />
    </svg>
  );
}

export function BranchIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <circle cx="7" cy="6" r="2" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="9" r="2" />
      <path d="M7 8v8M17 11c0 3.5-4 3-6.5 4.5" />
    </svg>
  );
}

export function MapPinIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M12 21s-6.5-5.4-6.5-10.2a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21Z" />
      <circle cx="12" cy="10.6" r="2.3" />
    </svg>
  );
}
