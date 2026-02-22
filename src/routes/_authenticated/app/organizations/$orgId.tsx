import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { useEffect, memo, useCallback, useState } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  AlertCircleIcon,
  Building01Icon,
  Globe02Icon,
  Location01Icon,
  Refresh03Icon,
  Settings01Icon,
  TaxesIcon,
  CheckmarkCircle01Icon,
  Cancel01Icon,
  Calendar01Icon,
  Clock01Icon,
  DollarCircleIcon,
  Invoice01Icon,
  Copy01Icon,
  ArrowLeft01Icon,
  LinkSquare01Icon,
  Home01Icon,
} from "@hugeicons/core-free-icons";
import { OrganizationDetails } from "@/types/organization";
import { useGetOrganizationDetails } from "@/hooks/api/use-organization";
import { MainHeader } from "@/components/common/layout/main-header";
import { MainBody } from "@/components/common/layout/main-body";

// ─── Route ────────────────────────────────────────────────────────────────────

export const Route = createFileRoute("/_authenticated/app/organizations/$orgId")({
  component: RouteComponent,
});

// ─── Local Types ──────────────────────────────────────────────────────────────

interface AddressFields {
  primary?: string;
  secondary?: string;
}

interface TaxSettingsFields {
  enabled?: boolean;
  vatNumber?: string;
  vatRegistrationDate?: string;
  taxRegistrationLabel?: string;
}

// ─── Safe Field Accessors ─────────────────────────────────────────────────────

function getAddress(raw: OrganizationDetails["address"]): AddressFields {
  if (!raw || typeof raw !== "object") return {};
  return raw as unknown as AddressFields;
}

function getTaxSettings(raw: OrganizationDetails["tax_settings"]): TaxSettingsFields {
  if (!raw || typeof raw !== "object") return {};
  return raw as unknown as TaxSettingsFields;
}

function asString(val: unknown): string | undefined {
  return typeof val === "string" && val.length > 0 ? val : undefined;
}

// ─── Copy Hook ────────────────────────────────────────────────────────────────

function useCopy() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copy = useCallback((text: string, key: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    });
  }, []);
  return { copiedKey, copy };
}

// ─── Stat Pill ────────────────────────────────────────────────────────────────
// Sharp-edged chip using --muted / --border / --foreground tokens.

function StatPill({
  icon,
  label,
  value,
}: {
  icon: React.ComponentType;
  label: string;
  value?: string | null;
}) {
  if (!value) return null;
  return (
    <div className="flex items-center gap-1.5 border border-border bg-muted px-2.5 py-1.5">
      <HugeiconsIcon icon={icon} size={11} className="text-foreground shrink-0" />
      <span className="text-[10px] text-foreground font-medium select-none">{label}</span>
      <span className="text-[11px] text-foreground font-semibold">{value}</span>
    </div>
  );
}

// ─── Detail Row ───────────────────────────────────────────────────────────────
// Full-width horizontal row: label left, value right.
// Uses --border, --muted, --foreground, --muted-foreground tokens.

const DetailRow = memo(function DetailRow({
  label,
  value,
  icon,
  mono = false,
  copyable = false,
  copyKey,
  onCopy,
  copied = false,
  children,
}: {
  label: string;
  value?: string | null;
  icon?: React.ComponentType;
  mono?: boolean;
  copyable?: boolean;
  copyKey?: string;
  onCopy?: (text: string, key: string) => void;
  copied?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div
      className="group flex items-center justify-between py-2.5
        border-b border-border last:border-0
        hover:bg-muted -mx-5 px-5 transition-colors duration-100"
    >
      {/* Left: label */}
      <div className="flex items-center gap-2 shrink-0 w-44">
        {icon && (
          <HugeiconsIcon icon={icon} size={12} className="text-foreground shrink-0" />
        )}
        <span className="text-xs text-foreground font-medium">{label}</span>
      </div>

      {/* Right: value + optional copy */}
      <div className="flex items-center gap-2 flex-1 justify-end min-w-0">
        {children ? (
          children
        ) : (
          <span
            className={`text-sm text-right leading-snug ${
              value
                ? "text-foreground font-medium"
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

// ─── Section Block ────────────────────────────────────────────────────────────
// Sharp container with flat header using --muted / --border / --card tokens.

function SectionBlock({
  icon,
  title,
  description,
  children,
}: {
  icon: React.ComponentType;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-border overflow-hidden">
      {/* Section header bar */}
      <div className="flex items-center gap-2.5 px-5 py-2.5 border-b border-border ">
        <div className="flex items-center justify-center w-5 h-5 border border-border bg-card">
          <HugeiconsIcon icon={icon} size={11} className="text-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-[10px] font-bold text-foreground  uppercase tracking-widest">
            {title}
          </span>
          {description && (
            <p className="text-[10px] text-foreground mt-0.5 leading-none">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Rows */}
      <div className="px-5 py-1">{children}</div>
    </div>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function OrgDetailsSkeleton() {
  return (
    <div className="flex flex-col gap-3 animate-pulse">
      {/* Header skeleton */}
      <div className="border border-border bg-card p-6">
        <div className="flex items-center gap-4">
          <Skeleton className="h-14 w-14 rounded-none shrink-0" />
          <div className="space-y-2.5 flex-1">
            <Skeleton className="h-4 w-48 rounded-none" />
            <Skeleton className="h-3 w-32 rounded-none" />
            <Skeleton className="h-3 w-28 rounded-none" />
          </div>
        </div>
        <div className="flex gap-2 mt-5 pt-4 border-t border-border">
          {[72, 88, 80, 76].map((w, i) => (
            <Skeleton key={i} className="h-7 rounded-none" style={{ width: w }} />
          ))}
        </div>
      </div>

      {/* Tabs panel skeleton */}
      <div className="border border-border bg-card">
        {/* Tab bar */}
        <div className="flex border-b border-border bg-muted px-4 pt-0">
          {[72, 56, 72].map((w, i) => (
            <Skeleton key={i} className="h-9 mr-1 mt-0 rounded-none" style={{ width: w }} />
          ))}
        </div>
        {/* Rows */}
        <div className="p-5 space-y-0">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-2.5 border-b border-border last:border-0"
            >
              <Skeleton className="h-3 w-28 rounded-none" />
              <Skeleton className="h-3 w-36 rounded-none" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Error State ──────────────────────────────────────────────────────────────

function ErrorState({ onRetry }: { onRetry: () => void }) {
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

// ─── Org Header Card ──────────────────────────────────────────────────────────
// Left accent bar uses --primary token. All surfaces use --card / --border / --muted tokens.

const OrgHeader = memo(function OrgHeader({ org }: { org: OrganizationDetails }) {
  const isActive = org.status === "ACTIVE";
  const { copiedKey, copy } = useCopy();

  return (
    <div className="border border-border bg-card overflow-hidden flex">
      {/* Left accent bar — primary color when active, muted when inactive */}
      <div className={`w-1 shrink-0 ${isActive ? "bg-primary" : "bg-muted-foreground/30"}`} />

      <div className="flex-1 p-6">
        {/* Identity row */}
        <div className="flex items-start gap-4">
          {/* Avatar — sharp square */}
          <div className="relative shrink-0">
            <Avatar className="h-14 w-14 rounded-none border border-border">
              <AvatarImage
                src={org.logo_url ?? undefined}
                alt={org.name}
                className="object-contain p-1.5"
              />
              <AvatarFallback className="rounded-none text-base font-bold text-foreground bg-muted">
                {org.name?.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            {/* Status indicator dot */}
            <span
              className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 border-2 border-card ${
                isActive ? "bg-primary" : "bg-muted-foreground/50"
              }`}
              aria-label={isActive ? "Active" : "Inactive"}
            />
          </div>

          {/* Name + meta */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h2 className="text-base font-bold text-foreground leading-tight tracking-tight">
                {org.name}
              </h2>

              {/* Status badge — sharp, uses semantic tokens */}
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

        {/* Stat pills row — uses --muted / --border tokens via StatPill */}
        <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-border">
          <StatPill icon={Globe02Icon} label="Country" value={org.country} />
          <StatPill icon={Building01Icon} label="Industry" value={org.industry} />
          <StatPill icon={DollarCircleIcon} label="Currency" value={org.currency} />
          <StatPill icon={Clock01Icon} label="Timezone" value={org.timezone} />
          {org.language && (
            <StatPill icon={Globe02Icon} label="Language" value={org.language} />
          )}
        </div>
      </div>
    </div>
  );
});

// ─── Address Tab ──────────────────────────────────────────────────────────────

const AddressTab = memo(function AddressTab({ org }: { org: OrganizationDetails }) {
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

// ─── Tax Tab ──────────────────────────────────────────────────────────────────

const TaxTab = memo(function TaxTab({ org }: { org: OrganizationDetails }) {
  const tax = getTaxSettings(org.tax_settings);
  const { copiedKey, copy } = useCopy();

  return (
    <SectionBlock
      icon={TaxesIcon}
      title="Tax Configuration"
      description="VAT and registration details"
    >
      {/* Tax Enabled — badge uses primary / muted tokens */}
      <DetailRow label="Tax Enabled" value={null}>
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
      </DetailRow>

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

// ─── System Tab ───────────────────────────────────────────────────────────────

const SystemTab = memo(function SystemTab({ org }: { org: OrganizationDetails }) {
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

// ─── Route Component ──────────────────────────────────────────────────────────

function RouteComponent() {
  const { orgId } = Route.useParams();
  const { organization, isLoading, isError, error, refetch } =
    useGetOrganizationDetails(orgId);

  useEffect(() => {
    if (isError && error) {
      toast.error("Failed to load organization", {
        description:
          error instanceof Error ? error.message : "An unexpected error occurred.",
      });
    }
  }, [isError, error]);

  return (
    /* bg-background → uses --background token (white in light, dark in dark mode) */
    <div className="flex flex-col h-screen overflow-hidden">
      <MainHeader navigation="Organizations" currentPage={organization?.name ?? orgId} />

      <MainBody fluid className="flex-1 min-h-0 flex flex-col">
        {/* Page canvas — bg-muted gives the subtle off-white tray behind cards */}
        <div className="flex flex-col flex-1 min-h-0 overflow-hidden bg-background px-4 py-4 gap-3">

          {/* ── Breadcrumb bar ── */}
          <div className="flex items-center gap-2 shrink-0">
            {/* <button
              onClick={() => window.history.back()}
              aria-label="Go back"
              className="flex items-center justify-center w-7 h-7
                border border-border bg-card
                text-foreground hover:text-foreground hover:bg-muted
                transition-colors"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={13} />
            </button> */}

            {/* Breadcrumb — uses foreground / muted-foreground tokens */}
            {/* <div className="flex items-center gap-1.5 text-xs text-foreground">
              <HugeiconsIcon icon={Home01Icon} size={11} />
              <span>/</span>
              <span className="hover:text-foreground cursor-pointer transition-colors">
                Organizations
              </span>
              <span>/</span>
              <span className="text-foreground font-semibold truncate max-w-48">
                {organization?.name ?? orgId}
              </span>
            </div> */}
          </div>

          {/* ── Main content ── */}
          {!orgId ? (
            <div className="flex items-center justify-center flex-1 text-foreground text-sm">
              No organization ID provided.
            </div>
          ) : isLoading ? (
            <OrgDetailsSkeleton />
          ) : isError ? (
            <ErrorState onRetry={() => refetch()} />
          ) : organization ? (
            <ScrollArea className="flex-1 min-h-0">
              <div className="flex flex-col gap-3 pb-8 max-w-7xl mx-auto ">

                {/* Hero header card */}
                <OrgHeader org={organization} />

                {/* Tabs detail panel */}
                <div className="border border-border overflow-hidden">
                  <Tabs defaultValue="address">
                    {/*
                      Tab bar:
                      • bg-muted tray, border-b border-border hairline
                      • Active tab: bg-card surface pop + foreground text
                        + 2px bottom border using --foreground token (adapts to dark mode)
                      • Inactive: muted-foreground text, hover snaps to foreground
                      • rounded-none everywhere — sharp edges throughout
                    */}
                    <div className="border-b border-border bg-muted px-4">
                      <TabsList
                        className="bg-transparent gap-0 p-0 h-auto rounded-none"
                        aria-label="Organization detail sections"
                      >
                        {[
                          { value: "address", icon: Location01Icon, label: "Address" },
                          { value: "tax", icon: TaxesIcon, label: "Tax" },
                          { value: "system", icon: Settings01Icon, label: "System" },
                        ].map(({ value, icon, label }) => (
                          <TabsTrigger
                            key={value}
                            value={value}
                            aria-label={label}
                            className="
                              relative gap-1.5 px-4 py-2.5 rounded-none text-xs font-medium
                              text-foreground bg-transparent shadow-none
                              hover:text-foreground hover:bg-card
                              data-[state=active]:text-foreground
                              data-[state=active]:bg-card
                              data-[state=active]:shadow-none
                              transition-colors duration-100
                              after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5
                              after:bg-transparent
                              data-[state=active]:after:bg-primary
                            "
                          >
                            <HugeiconsIcon icon={icon} size={12} />
                            {label}
                          </TabsTrigger>
                        ))}
                      </TabsList>
                    </div>

                    {/* Tab content */}
                    <div className="p-5">
                      <TabsContent value="address" className="mt-0 focus-visible:outline-none">
                        <AddressTab org={organization} />
                      </TabsContent>
                      <TabsContent value="tax" className="mt-0 focus-visible:outline-none">
                        <TaxTab org={organization} />
                      </TabsContent>
                      <TabsContent value="system" className="mt-0 focus-visible:outline-none">
                        <SystemTab org={organization} />
                      </TabsContent>
                    </div>
                  </Tabs>
                </div>

              </div>
            </ScrollArea>
          ) : null}
        </div>
      </MainBody>
    </div>
  );
}