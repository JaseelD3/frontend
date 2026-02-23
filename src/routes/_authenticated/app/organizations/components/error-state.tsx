import { HugeiconsIcon } from "@hugeicons/react";
import { AlertCircleIcon, ArrowLeft01Icon, Refresh03Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";

// ─── Error State ──────────────────────────────────────────────────────────────

interface ErrorStateProps {
  onRetry: () => void;
}

export function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <div className="flex items-center justify-center flex-1 py-20">
      <div className="flex flex-col items-center gap-5 max-w-xs w-full text-center border border-border bg-card p-10">
        <div className="w-12 h-12 border border-destructive/20 bg-destructive/8 flex items-center justify-center">
          <HugeiconsIcon icon={AlertCircleIcon} size={22} className="text-destructive" />
        </div>
        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-foreground">Failed to load</p>
          <p className="text-xs text-foreground leading-relaxed">
            Could not fetch this organization's details. Please try again or go back.
          </p>
        </div>
        <div className="flex gap-2 w-full">
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.history.back()}
            className="flex-1 h-8 text-xs gap-1.5 rounded-none"
            aria-label="Go back"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={11} /> Back
          </Button>
          <Button
            size="sm"
            onClick={onRetry}
            className="flex-1 h-8 text-xs gap-1.5 rounded-none"
            aria-label="Retry"
          >
            <HugeiconsIcon icon={Refresh03Icon} size={11} /> Retry
          </Button>
        </div>
      </div>
    </div>
  );
}
