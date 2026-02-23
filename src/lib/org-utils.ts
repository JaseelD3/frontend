import { OrganizationDetails } from "@/types/organization";
import { AddressFields, TaxSettingsFields } from "@/types/organization";

// ─── Safe Field Accessors ─────────────────────────────────────────────────────

export function getAddress(raw: OrganizationDetails["address"]): AddressFields {
  if (!raw || typeof raw !== "object") return {};
  return raw as unknown as AddressFields;
}

export function getTaxSettings(raw: OrganizationDetails["tax_settings"]): TaxSettingsFields {
  if (!raw || typeof raw !== "object") return {};
  return raw as unknown as TaxSettingsFields;
}

export function asString(val: unknown): string | undefined {
  return typeof val === "string" && val.length > 0 ? val : undefined;
}
