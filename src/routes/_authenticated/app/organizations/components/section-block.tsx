import { HugeIconType } from "@/types/huge-icon-type";
import { HugeiconsIcon } from "@hugeicons/react";

// ─── Section Block ────────────────────────────────────────────────────────────
interface SectionBlockProps {
  icon: HugeIconType;
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function SectionBlock({ icon, title, description, children }: SectionBlockProps) {
  return (
    <div className="border border-border overflow-hidden">
      {/* Section header bar */}
      <div className="flex items-center gap-2.5 px-5 py-2.5 border-b border-border">
        <div className="flex items-center justify-center w-5 h-5 border border-border bg-card">
          <HugeiconsIcon icon={icon} size={11} className="text-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-[10px] font-bold text-foreground uppercase tracking-widest">
            {title}
          </span>
          {description && (
            <p className="text-[10px] text-foreground mt-0.5 leading-none">{description}</p>
          )}
        </div>
      </div>

      {/* Rows */}
      <div className="px-5 py-1">{children}</div>
    </div>
  );
}
