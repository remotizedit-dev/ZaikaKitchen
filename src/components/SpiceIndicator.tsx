interface SpiceIndicatorProps {
  level: 1 | 2 | 3 | 4;
}

const SPICE_LABELS: Record<1 | 2 | 3 | 4, string> = {
  1: 'Mild',
  2: 'Medium',
  3: 'Hot',
  4: 'Very Hot',
};

export function SpiceIndicator({ level }: SpiceIndicatorProps) {
  const label = SPICE_LABELS[level];

  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs text-[#C2C9BE]"
      aria-label={`Spice level: ${label}`}
      title={label}
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: level }).map((_, index) => (
          <svg
            key={index}
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 text-[#D6B254]"
            fill="currentColor"
          >
            <path d="M12.2 2.2c.2.5.1 1-.2 1.4.8.6 1.2 1.7 1 2.9-.5 3.1-3.1 6.3-6.9 7.3-.9.2-1.9.1-2.6-.3-.3-.2-.4-.6-.1-.9.3-.3.7-.3 1.1-.2 1.8.4 4.2-1.2 5.4-3.6.7-1.4.8-2.8.3-3.8-.5.2-1.1.1-1.5-.3-.3-.3-.4-.8-.2-1.2.4-.7 1.2-1.1 2-1.1.5-.6 1.2-1 1.7-.2Z" />
          </svg>
        ))}
      </span>
      <span>{label}</span>
    </span>
  );
}
