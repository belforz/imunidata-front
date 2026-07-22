export function Icons({
  LucideIcon,
  size,
  color,
  scaleX,
  scaleY,
  decorative = true,
  ariaLabel,
}: {
  LucideIcon: React.ElementType;
  size?: string;
  color?: string;
  scaleX?: number;
  scaleY?: number;
  decorative?: boolean;
  ariaLabel?: string;
}) {
  return (
    <>
        <span
          className="flex items-center justify-center"
          style={{ width: size || "24px", height: size || "24px", color: color || "currentColor", transform: `scale(${scaleX || 1}, ${scaleY || 1})` }}
          aria-hidden={decorative ? "true" : undefined}
          role={decorative ? undefined : "img"}
          aria-label={decorative ? undefined : ariaLabel}
        >
          <LucideIcon />
        </span>
    </>
  );
}
