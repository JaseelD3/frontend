import { memo } from "react";
import { Location01Icon } from "@hugeicons/core-free-icons";
import { OrganizationDetails } from "@/types/organization";
import { SectionBlock } from "./section-block";
import { DetailRow } from "./detail-row";
import { getAddress, asString } from "@/lib/org-utils";

// ─── Address Tab ──────────────────────────────────────────────────────────────

interface AddressTabProps {
  org: OrganizationDetails;
}

export const AddressTab = memo(function AddressTab({ org }: AddressTabProps) {
  const address = getAddress(org.address);
  const billing = getAddress(org.billing_address);

  return (
    <div className="space-y-3">
      <SectionBlock
        icon={Location01Icon}
        title="Primary Address"
        description="Main registered location"
      >
        <DetailRow label="Address Line 1" value={asString(address.primary)} />
        <DetailRow label="Address Line 2" value={asString(address.secondary)} />
      </SectionBlock>

      <SectionBlock
        icon={Location01Icon}
        title="Billing Address"
        description="Used for invoices & correspondence"
      >
        <DetailRow label="Address Line 1" value={asString(billing.primary)} />
        <DetailRow label="Address Line 2" value={asString(billing.secondary)} />
      </SectionBlock>
    </div>
  );
});
