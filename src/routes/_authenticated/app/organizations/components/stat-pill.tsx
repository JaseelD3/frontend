import { HugeIconType } from "@/types/huge-icon-type";
import { HugeiconsIcon } from "@hugeicons/react";

// ─── Stat Pill ────────────────────────────────────────────────────────────────

interface StatPillProps {
  icon:HugeIconType;
  label: string;
  value?: string | null;
}

export function StatPill({ icon, label, value }: StatPillProps) {
  if (!value) return null;
  return (
    <div className="flex items-center gap-1.5 border border-border bg-muted px-2.5 py-1.5">
      <HugeiconsIcon icon={icon} size={11} className="text-foreground shrink-0" />
      <span className="text-[10px] text-foreground font-medium select-none pt-0.5">{label}:</span>
      <span className="text-[11px] text-foreground font-semibold">{value}</span>
    </div>
  );
}
