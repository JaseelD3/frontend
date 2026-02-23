import { memo } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Globe02Icon,
  Building01Icon,
  DollarCircleIcon,
  Clock01Icon,
  CheckmarkCircle01Icon,
  Cancel01Icon,
  Copy01Icon,
  LinkSquare01Icon,
} from "@hugeicons/core-free-icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { OrganizationDetails } from "@/types/organization";
import { StatPill } from "./stat-pill";
import { useCopy } from "@/hooks/use-copy";

// ─── Org Header Card ──────────────────────────────────────────────────────────

interface OrgHeaderProps {
  org: OrganizationDetails;
}

export const OrgHeader = memo(function OrgHeader({ org }: OrgHeaderProps) {
  const isActive = org.status === "ACTIVE";
  const { copiedKey, copy } = useCopy();

  return (
    <Card className="rounded-none border-border overflow-hidden">
      <CardContent className="p-6">
        {/* Identity row */}
        <div className="flex items-start gap-4">
          {/* Avatar — sharp square */}
          <Avatar className="h-14 w-14 rounded-none border border-border shrink-0">
            <AvatarImage
              src={org.logo_url ?? undefined}
              alt={org.name}
              className="object-contain p-1.5"
            />
            <AvatarFallback className="rounded-none text-base font-bold text-foreground bg-muted">
              {org.name?.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          {/* Name + meta */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h2 className="text-base font-bold text-foreground leading-tight tracking-tight">
                {org.name}
              </h2>

              {/* Status badge */}
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5
                  border uppercase tracking-wide ${
                  isActive
                    ? "bg-primary/8 text-primary border-primary/20"
                    : "bg-muted text-foreground border-border"
                }`}
              >
                <HugeiconsIcon
                  icon={isActive ? CheckmarkCircle01Icon : Cancel01Icon}
                  size={9}
                />
                {org.status}
              </span>
            </div>

            {/* Org ID with copy */}
            <div className="group flex items-center gap-1.5 mb-1.5">
              <code className="text-[11px] font-mono text-foreground/70 tracking-wider select-all">
                {org.id}
              </code>
              <button
                aria-label="Copy organization ID"
                onClick={() => copy(org.id, "org-id")}
                className="opacity-0 group-hover:opacity-100 transition-opacity
                  text-foreground hover:text-foreground p-0.5
                  border border-transparent hover:border-border hover:bg-muted"
              >
                <HugeiconsIcon
                  icon={copiedKey === "org-id" ? CheckmarkCircle01Icon : Copy01Icon}
                  size={10}
                  className={copiedKey === "org-id" ? "text-primary" : ""}
                />
              </button>
            </div>

            {/* Website link */}
            {org.website_url && (
              <a
                href={org.website_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${org.name} website`}
                className="inline-flex items-center gap-1 text-xs text-primary/80
                  hover:text-primary transition-colors underline underline-offset-2"
              >
                <HugeiconsIcon icon={LinkSquare01Icon} size={11} />
                {org.website_url}
              </a>
            )}
          </div>
        </div>

        {/* Stat pills row */}
        <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-border">
          <StatPill icon={Globe02Icon} label="Country" value={org.country} />
          <StatPill icon={Building01Icon} label="Industry" value={org.industry} />
          <StatPill icon={DollarCircleIcon} label="Currency" value={org.currency} />
          <StatPill icon={Clock01Icon} label="Timezone" value={org.timezone} />
          {org.language && (
            <StatPill icon={Globe02Icon} label="Language" value={org.language} />
          )}
        </div>
      </CardContent>
    </Card>
  );
});