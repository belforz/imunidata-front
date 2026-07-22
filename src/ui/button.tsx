import { Icons } from "./icons";
export function Button({
  label,
  colorClass,
  icon,
  onClick,
  style,
  disabled,
  ariaLabel,
  controlsId,
  expanded,
}: {
  label: string;
  colorClass?: string;
  icon?: React.ElementType;
  onClick?: () => void;
  style?: string;
  disabled?: boolean;
  ariaLabel?: string;
  controlsId?: string;
  expanded?: boolean;
}) {
  return (
    <button
      type="button"
      className={`flex items-center gap-2 px-4 py-2 rounded ${colorClass} text-white text-sm font-medium hover:opacity-90 transition-opacity ${style} disabled:opacity-50 disabled:cursor-not-allowed`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel || label}
      aria-disabled={disabled || undefined}
      aria-controls={controlsId}
      aria-expanded={expanded}
    >
      {icon && <Icons LucideIcon={icon} size="16px" color="currentColor" decorative />}
      {label}
    </button>
  );
}