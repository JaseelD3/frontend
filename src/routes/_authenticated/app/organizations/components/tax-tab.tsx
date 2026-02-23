import { memo } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  TaxesIcon,
  CheckmarkCircle01Icon,
  Cancel01Icon,
  Calendar01Icon,
  Invoice01Icon,
} from "@hugeicons/core-free-icons";
import { OrganizationDetails } from "@/types/organization";
import { SectionBlock } from "./section-block";
import { DetailRow } from "./detail-row";
import { getTaxSettings, asString } from "@/lib/org-utils";
import { useCopy } from "@/hooks/use-copy";

// ─── Tax Tab ──────────────────────────────────────────────────────────────────

interface TaxTabProps {
  org: OrganizationDetails;
}

export const TaxTab = memo(function TaxTab({ org }: TaxTabProps) {
  const tax = getTaxSettings(org.tax_settings);
  const { copiedKey, copy } = useCopy();

  return (
    <SectionBlock
      icon={TaxesIcon}
      title="Tax Configuration"
      description="VAT and registration details"
    >
      {/* Tax Enabled — badge */}
      {/* <DetailRow label="Tax Enabled" value={null}>
        <span
          className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5
            border uppercase tracking-wide ${
            tax.enabled
              ? "bg-primary/8 text-primary border-primary/20"
              : "bg-muted text-foreground border-border"
          }`}
        >
          <HugeiconsIcon
            icon={tax.enabled ? CheckmarkCircle01Icon : Cancel01Icon}
            size={9}
          />
          {tax.enabled == null ? "—" : tax.enabled ? "Enabled" : "Disabled"}
        </span>
      </DetailRow> */}

      <DetailRow
        label="VAT Number"
        value={asString(tax.vatNumber)}
        mono
        copyable
        copyKey="vat"
        onCopy={copy}
        copied={copiedKey === "vat"}
      />
      <DetailRow
        label="VAT Registration Date"
        icon={Calendar01Icon}
        value={
          tax.vatRegistrationDate
            ? new Date(tax.vatRegistrationDate).toLocaleDateString(undefined, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })
            : undefined
        }
      />
      <DetailRow
        label="Tax Registration Label"
        icon={Invoice01Icon}
        value={asString(tax.taxRegistrationLabel)}
      />
    </SectionBlock>
  );
});
