import { memo } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle01Icon, Copy01Icon } from "@hugeicons/core-free-icons";
import { HugeIconType } from "@/types/huge-icon-type";

// ─── Detail Row ───────────────────────────────────────────────────────────────

interface DetailRowProps {
  label: string;
  value?: string | null;
  icon?: HugeIconType;
  mono?: boolean;
  copyable?: boolean;
  copyKey?: string;
  onCopy?: (text: string, key: string) => void;
  copied?: boolean;
  children?: React.ReactNode;
}

export const DetailRow = memo(function DetailRow({
  label,
  value,
  icon,
  mono = false,
  copyable = false,
  copyKey,
  onCopy,
  copied = false,
  children,
}: DetailRowProps) {
  return (
    <div
      className="group flex flex-co gap-0.5 py-2.5
        border-b border-border last:border-0
        hover:bg-muted -mx-5 px-5 transition-colors duration-100"
    >
      {/* Label row */}
      <div className="flex items-center gap-1.5">
        {icon && (
          <HugeiconsIcon icon={icon} size={11} className="text-muted-foreground shrink-0" />
        )}
        <span className="text-[11px] text-muted-foreground font-medium uppercase tracking-wide">
          {label}:   {"  "}{" "}
        </span>
      </div>

      {/* Value row */}
      <div className="flex items-center gap-2 pl-0">
        {children ? (
          children
        ) : (
          <span
            className={`text-sm leading-snug ${
              value
                ? "text-foreground font-medium text-xs"
                : "text-foreground/40 italic font-normal"
            } ${mono ? "font-mono text-xs tracking-wider" : ""}`}
          >
            {value ?? "—"}
          </span>
        )}

        {copyable && value && onCopy && copyKey && (
          <button
            aria-label={`Copy ${label}`}
            onClick={() => onCopy(value, copyKey)}
            className="opacity-0 group-hover:opacity-100 transition-opacity
              p-1 border border-border bg-card
              text-foreground hover:text-foreground hover:bg-muted"
          >
            <HugeiconsIcon
              icon={copied ? CheckmarkCircle01Icon : Copy01Icon}
              size={11}
              className={copied ? "text-primary" : ""}
            />
          </button>
        )}
      </div>
    </div>
  );
});