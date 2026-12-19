// Small technical diagrams for the work cards. Decorative, one stroke weight,
// the accent only where the project's own idea sits.
type Kind = "graph" | "form" | "map";

export function ProjectMark({ kind, className }: { kind: Kind; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1,
    vectorEffect: "non-scaling-stroke" as const,
  };

  return (
    <svg viewBox="0 0 120 72" aria-hidden="true" className={className}>
      {kind === "graph" && (
        <>
          <g {...common} opacity="0.9">
            <path d="M18 52 L44 22 L70 42 L98 16" />
            <path d="M44 22 L70 42" />
            <path d="M18 52 L70 42" opacity="0.35" />
            <path d="M44 22 L98 16" opacity="0.35" />
          </g>
          <g fill="currentColor">
            <circle cx="18" cy="52" r="2.4" />
            <circle cx="44" cy="22" r="2.4" />
            <circle cx="70" cy="42" r="2.4" />
          </g>
          <circle cx="98" cy="16" r="5.5" fill="none" stroke="var(--primary)" strokeWidth="1" />
          <circle cx="98" cy="16" r="2" fill="var(--primary)" />
        </>
      )}
      {kind === "form" && (
        <>
          <g {...common}>
            <rect x="12" y="14" width="62" height="10" rx="1" />
            <rect x="12" y="30" width="48" height="10" rx="1" opacity="0.7" />
            <rect x="12" y="46" width="38" height="10" rx="1" opacity="0.45" />
          </g>
          <circle cx="94" cy="36" r="13" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <path d="M87 36 l5 5.5 l9 -11" fill="none" stroke="var(--primary)" strokeWidth="1.5" />
        </>
      )}
      {kind === "map" && (
        <>
          <g {...common} opacity="0.3">
            <path d="M8 18 H112 M8 36 H112 M8 54 H112" />
            <path d="M22 8 V64 M52 8 V64 M82 8 V64 M106 8 V64" />
          </g>
          <g {...common}>
            <path d="M8 46 C 30 42, 38 22, 62 26 S 96 14, 112 20" />
            <path d="M8 58 C 34 54, 44 36, 70 38 S 100 28, 112 32" opacity="0.5" />
          </g>
          <circle cx="62" cy="26" r="3" fill="var(--primary)" />
          <circle cx="62" cy="26" r="7" fill="none" stroke="var(--primary)" strokeWidth="1" opacity="0.5" />
        </>
      )}
    </svg>
  );
}
