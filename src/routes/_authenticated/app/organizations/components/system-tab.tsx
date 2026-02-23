import { memo } from "react";
import {
  Settings01Icon,
  DollarCircleIcon,
  Calendar01Icon,
  Clock01Icon,
} from "@hugeicons/core-free-icons";
import { OrganizationDetails } from "@/types/organization";
import { SectionBlock } from "./section-block";
import { DetailRow } from "./detail-row";

// ─── System Tab ───────────────────────────────────────────────────────────────

interface SystemTabProps {
  org: OrganizationDetails;
}

export const SystemTab = memo(function SystemTab({ org }: SystemTabProps) {
  return (
    <SectionBlock
      icon={Settings01Icon}
      title="System Configuration"
      description="Internal settings and audit timestamps"
    >
      <DetailRow label="Currency" value={org.currency} icon={DollarCircleIcon} />
      <DetailRow label="Fiscal Year" value={org.fiscal_year} icon={Calendar01Icon} />
      <DetailRow label="Timezone" value={org.timezone} icon={Clock01Icon} />
      <DetailRow label="State / Region" value={org.state} />
      <DetailRow
        label="Created At"
        icon={Calendar01Icon}
        value={
          org.created_at
            ? new Date(org.created_at).toLocaleString(undefined, {
                dateStyle: "medium",
                timeStyle: "short",
              })
            : undefined
        }
      />
      <DetailRow
        label="Last Updated"
        icon={Clock01Icon}
        value={
          org.updated_at
            ? new Date(org.updated_at).toLocaleString(undefined, {
                dateStyle: "medium",
                timeStyle: "short",
              })
            : undefined
        }
      />
    </SectionBlock>
  );
});
